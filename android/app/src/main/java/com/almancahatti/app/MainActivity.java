package com.almancahatti.app;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(AhSpeechPlugin.class);
        registerPlugin(AhVoicePlugin.class);
        super.onCreate(savedInstanceState);
    }
}
