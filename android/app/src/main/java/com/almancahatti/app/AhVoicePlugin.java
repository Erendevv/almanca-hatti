package com.almancahatti.app;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/**
 * Text-to-speech that chooses the most natural voice on the phone instead of the engine's default.
 * Many phones default to a low-quality or vendor engine, which is what sounds robotic.
 * We bind to Google's speech engine when it is installed (Android falls back to the default engine otherwise)
 * and rank its voices: very-high / high quality first, network ("online") voices when the phone is online,
 * voices whose data is not downloaded are skipped.
 */
@CapacitorPlugin(name = "AhVoice")
public class AhVoicePlugin extends Plugin {

    private static final String GOOGLE = "com.google.android.tts";
    private TextToSpeech tts;
    private volatile boolean ready = false;
    private volatile boolean failed = false;
    private final List<Runnable> waiting = new ArrayList<>();
    private int seq = 0;

    @Override
    public void load() {
        init(GOOGLE);
    }

    private void init(String engine) {
        ready = false;
        failed = false;
        tts = new TextToSpeech(getContext(), status -> {
            ready = status == TextToSpeech.SUCCESS;
            failed = !ready;
            if (ready) {
                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String id) { notifyListeners("start", new JSObject().put("id", id)); }
                    @Override public void onDone(String id) { notifyListeners("done", new JSObject().put("id", id)); }
                    @Override public void onError(String id) { notifyListeners("done", new JSObject().put("id", id).put("error", true)); }
                });
            }
            List<Runnable> w;
            synchronized (waiting) { w = new ArrayList<>(waiting); waiting.clear(); }
            for (Runnable r : w) r.run();
        }, engine);
    }

    private void whenReady(PluginCall call, Runnable r) {
        synchronized (waiting) {
            if (!ready && !failed) { waiting.add(r); return; }
        }
        if (ready) r.run(); else call.reject("tts-unavailable");
    }

    private static boolean matches(Voice v, Locale want) {
        Locale l = v.getLocale();
        return l != null && l.getLanguage().equalsIgnoreCase(want.getLanguage());
    }

    private static boolean installed(Voice v) {
        Set<String> f = v.getFeatures();
        return f == null || !f.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED);
    }

    private static int score(Voice v, Locale want, boolean online) {
        int s = v.getQuality();                                  // 100 very low … 500 very high
        if (v.isNetworkConnectionRequired()) s += online ? 60 : -1000;
        if (!installed(v) && !v.isNetworkConnectionRequired()) s -= 2000;
        Locale l = v.getLocale();
        if (l != null && want.getCountry().length() > 0 && want.getCountry().equalsIgnoreCase(l.getCountry())) s += 30;
        String n = v.getName().toLowerCase(Locale.ROOT);
        if (n.contains("legacy") || n.contains("compact") || n.contains("pico")) s -= 200;
        return s;
    }

    private Voice best(Locale want, boolean online) {
        Set<Voice> all = null;
        try { all = tts.getVoices(); } catch (Exception ignored) { }
        if (all == null) return null;
        Voice top = null;
        int topScore = Integer.MIN_VALUE;
        for (Voice v : all) {
            if (!matches(v, want)) continue;
            int s = score(v, want, online);
            if (s > topScore) { topScore = s; top = v; }
        }
        return top;
    }

    private Voice byName(String name) {
        if (name == null || name.isEmpty()) return null;
        try {
            for (Voice v : tts.getVoices()) if (v.getName().equals(name)) return v;
        } catch (Exception ignored) { }
        return null;
    }

    @PluginMethod
    public void voices(PluginCall call) {
        whenReady(call, () -> {
            Locale want = Locale.forLanguageTag(call.getString("lang", "de-DE"));
            boolean online = call.getBoolean("online", true);
            JSArray list = new JSArray();
            Voice top = best(want, online);
            try {
                for (Voice v : tts.getVoices()) {
                    if (!matches(v, want)) continue;
                    JSObject o = new JSObject();
                    o.put("name", v.getName());
                    o.put("locale", v.getLocale().toLanguageTag());
                    o.put("quality", v.getQuality());
                    o.put("network", v.isNetworkConnectionRequired());
                    o.put("installed", installed(v));
                    o.put("score", score(v, want, online));
                    list.put(o);
                }
            } catch (Exception ignored) { }
            JSObject r = new JSObject();
            r.put("voices", list);
            r.put("best", top == null ? "" : top.getName());
            r.put("engine", tts.getDefaultEngine() == null ? "" : currentEngine());
            r.put("google", isGoogle());
            int avail = tts.isLanguageAvailable(want);
            r.put("languageReady", avail >= TextToSpeech.LANG_AVAILABLE);
            call.resolve(r);
        });
    }

    private String currentEngine() {
        try {
            for (TextToSpeech.EngineInfo e : tts.getEngines()) if (e.name.equals(GOOGLE)) return GOOGLE;
        } catch (Exception ignored) { }
        return tts.getDefaultEngine();
    }

    private boolean isGoogle() {
        try {
            for (TextToSpeech.EngineInfo e : tts.getEngines()) if (e.name.equals(GOOGLE)) return true;
        } catch (Exception ignored) { }
        return false;
    }

    @PluginMethod
    public void speak(PluginCall call) {
        whenReady(call, () -> {
            String text = call.getString("text", "");
            Locale want = Locale.forLanguageTag(call.getString("lang", "de-DE"));
            boolean online = call.getBoolean("online", true);
            float rate = call.getFloat("rate", 1f);
            float pitch = call.getFloat("pitch", 1f);
            Voice v = byName(call.getString("voice", ""));
            if (v != null && !matches(v, want)) v = null;
            if (v == null || (v.isNetworkConnectionRequired() && !online)) v = best(want, online);
            tts.stop();
            if (v != null) tts.setVoice(v); else tts.setLanguage(want);
            tts.setSpeechRate(rate);
            tts.setPitch(pitch);
            String id = "u" + (++seq);
            Bundle p = new Bundle();
            p.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, 1f);
            int res = tts.speak(text, TextToSpeech.QUEUE_FLUSH, p, id);
            if (res != TextToSpeech.SUCCESS) { call.reject("speak-failed"); return; }
            JSObject r = new JSObject();
            r.put("id", id);
            r.put("voice", v == null ? "" : v.getName());
            call.resolve(r);
        });
    }

    @PluginMethod
    public void stop(PluginCall call) {
        try { if (tts != null) tts.stop(); } catch (Exception ignored) { }
        call.resolve();
    }

    /** Opens the screen where the user downloads high-quality voice data for a language. */
    @PluginMethod
    public void installData(PluginCall call) {
        Intent i = new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA);
        i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        if (isGoogle()) i.setPackage(GOOGLE);
        try { getContext().startActivity(i); call.resolve(); }
        catch (ActivityNotFoundException e) { openSettingsOr(call); }
    }

    @PluginMethod
    public void openSettings(PluginCall call) { openSettingsOr(call); }

    private void openSettingsOr(PluginCall call) {
        Intent i = new Intent("com.android.settings.TTS_SETTINGS");
        i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try { getContext().startActivity(i); call.resolve(); }
        catch (ActivityNotFoundException e) { call.reject("no-settings"); }
    }

    /** Play Store page of Google's speech engine, for phones that only have a vendor engine. */
    @PluginMethod
    public void getGoogleEngine(PluginCall call) {
        Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + GOOGLE));
        i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try { getContext().startActivity(i); }
        catch (ActivityNotFoundException e) {
            Intent w = new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=" + GOOGLE));
            w.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(w);
        }
        call.resolve();
    }

    @Override
    protected void handleOnDestroy() {
        try { if (tts != null) { tts.stop(); tts.shutdown(); } } catch (Exception ignored) { }
    }
}
