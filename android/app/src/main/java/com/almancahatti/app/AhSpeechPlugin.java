package com.almancahatti.app;

import android.Manifest;
import android.content.Intent;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;

import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

import java.util.ArrayList;

/**
 * In-app speech recognition that keeps ONE SpeechRecognizer alive and reuses it.
 * The community plugin destroys and recreates the recognizer on every start; on many phones the
 * second instance fails at once ("No match" / "busy"), the app retried, and the start sound played twice.
 * Here a failure that arrives before the microphone has opened is retried silently inside the plugin,
 * and every call is answered exactly once.
 */
@CapacitorPlugin(
    name = "AhSpeech",
    permissions = { @Permission(strings = { Manifest.permission.RECORD_AUDIO }, alias = "mic") }
)
public class AhSpeechPlugin extends Plugin {

    private final Handler main = new Handler(Looper.getMainLooper());
    private SpeechRecognizer recognizer;
    private PluginCall current;
    private Intent intent;
    private boolean ready;
    private boolean heardSpeech;
    private int silentRestarts;
    private int session;
    private String lastPartial = "";

    @PluginMethod
    public void available(PluginCall call) {
        JSObject r = new JSObject();
        r.put("available", SpeechRecognizer.isRecognitionAvailable(getContext()));
        call.resolve(r);
    }

    @PluginMethod
    public void permission(PluginCall call) {
        if (getPermissionState("mic") == PermissionState.GRANTED) {
            call.resolve(new JSObject().put("granted", true));
        } else {
            requestPermissionForAlias("mic", call, "micResult");
        }
    }

    @PermissionCallback
    private void micResult(PluginCall call) {
        call.resolve(new JSObject().put("granted", getPermissionState("mic") == PermissionState.GRANTED));
    }

    @PluginMethod
    public void start(PluginCall call) {
        if (getPermissionState("mic") != PermissionState.GRANTED) {
            call.reject("denied", "denied");
            return;
        }
        if (!SpeechRecognizer.isRecognitionAvailable(getContext())) {
            call.reject("unavailable", "unavailable");
            return;
        }
        final String lang = call.getString("language", "de-DE");
        main.post(() -> {
            // answer a previous, still-open call so it can never hang
            finish("", true);
            try {
                if (recognizer == null) {
                    recognizer = SpeechRecognizer.createSpeechRecognizer(getActivity());
                    recognizer.setRecognitionListener(new Listener());
                } else {
                    recognizer.cancel();
                }
                intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
                intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, lang);
                intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 3);
                intent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
                intent.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getActivity().getPackageName());
                current = call;
                session++;
                ready = false;
                heardSpeech = false;
                silentRestarts = 0;
                lastPartial = "";
                recognizer.startListening(intent);
            } catch (Exception e) {
                destroyRecognizer();
                if (current == call) current = null;
                call.reject("start", String.valueOf(e.getMessage()));
            }
        });
    }

    /** Stop listening and return what was heard so far. */
    @PluginMethod
    public void stop(PluginCall call) {
        main.post(() -> {
            if (recognizer != null && current != null) {
                try {
                    recognizer.stopListening();
                } catch (Exception ignored) {}
                final int s = session;
                // if the recognizer doesn't deliver a result soon, release the call anyway
                main.postDelayed(() -> {
                    if (s == session && current != null) {
                        try { recognizer.cancel(); } catch (Exception ignored) {}
                        finish(lastPartial, false);
                    }
                }, 1500);
            }
            call.resolve();
        });
    }

    /** Abort without a result. */
    @PluginMethod
    public void cancel(PluginCall call) {
        main.post(() -> {
            if (recognizer != null) {
                try { recognizer.cancel(); } catch (Exception ignored) {}
            }
            finish("", true);
            call.resolve();
        });
    }

    private void finish(String text, boolean cancelled) {
        PluginCall c = current;
        current = null;
        if (c == null) return;
        JSObject r = new JSObject();
        r.put("text", text == null ? "" : text);
        r.put("cancelled", cancelled);
        c.resolve(r);
    }

    private void destroyRecognizer() {
        if (recognizer != null) {
            try { recognizer.destroy(); } catch (Exception ignored) {}
            recognizer = null;
        }
    }

    @Override
    protected void handleOnDestroy() {
        main.post(this::destroyRecognizer);
        super.handleOnDestroy();
    }

    private static String first(Bundle b) {
        if (b == null) return "";
        ArrayList<String> m = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        return (m != null && !m.isEmpty() && m.get(0) != null) ? m.get(0) : "";
    }

    private class Listener implements RecognitionListener {
        @Override public void onReadyForSpeech(Bundle params) {
            ready = true;
            notifyListeners("state", new JSObject().put("state", "listening"));
        }
        @Override public void onBeginningOfSpeech() { heardSpeech = true; }
        @Override public void onRmsChanged(float rmsdB) {}
        @Override public void onBufferReceived(byte[] buffer) {}
        @Override public void onEndOfSpeech() {
            notifyListeners("state", new JSObject().put("state", "processing"));
        }

        @Override public void onError(int error) {
            if (current == null) return; // late callback from an old session
            // Failure before the mic even opened (stale/busy recognizer): retry silently, no second start sound.
            boolean retryable = error == SpeechRecognizer.ERROR_CLIENT
                || error == SpeechRecognizer.ERROR_RECOGNIZER_BUSY
                || error == SpeechRecognizer.ERROR_NO_MATCH
                || error == SpeechRecognizer.ERROR_AUDIO;
            if (!ready && !heardSpeech && retryable && silentRestarts < 3) {
                silentRestarts++;
                final int s = session;
                if (error == SpeechRecognizer.ERROR_RECOGNIZER_BUSY || error == SpeechRecognizer.ERROR_CLIENT) {
                    destroyRecognizer();
                }
                main.postDelayed(() -> {
                    if (s != session || current == null) return;
                    try {
                        if (recognizer == null) {
                            recognizer = SpeechRecognizer.createSpeechRecognizer(getActivity());
                            recognizer.setRecognitionListener(new Listener());
                        } else {
                            recognizer.cancel();
                        }
                        recognizer.startListening(intent);
                    } catch (Exception e) {
                        PluginCall c = current;
                        current = null;
                        if (c != null) c.reject("start", String.valueOf(e.getMessage()));
                    }
                }, 300L * silentRestarts);
                return;
            }
            if (error == SpeechRecognizer.ERROR_NO_MATCH || error == SpeechRecognizer.ERROR_SPEECH_TIMEOUT) {
                finish(lastPartial, false);
                return;
            }
            PluginCall c = current;
            current = null;
            String code;
            switch (error) {
                case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS: code = "denied"; break;
                case SpeechRecognizer.ERROR_NETWORK:
                case SpeechRecognizer.ERROR_NETWORK_TIMEOUT:
                case SpeechRecognizer.ERROR_SERVER: code = "network"; break;
                case SpeechRecognizer.ERROR_AUDIO: code = "audio-capture"; break;
                default: code = "native-" + error;
            }
            if (error == SpeechRecognizer.ERROR_CLIENT || error == SpeechRecognizer.ERROR_RECOGNIZER_BUSY) destroyRecognizer();
            c.reject(code, code);
        }

        @Override public void onResults(Bundle results) {
            String t = first(results);
            finish(t.isEmpty() ? lastPartial : t, false);
        }

        @Override public void onPartialResults(Bundle partial) {
            String t = first(partial);
            if (!t.isEmpty() && !t.equals(lastPartial)) {
                lastPartial = t;
                notifyListeners("partial", new JSObject().put("text", t));
            }
        }

        @Override public void onEvent(int eventType, Bundle params) {}
    }
}
