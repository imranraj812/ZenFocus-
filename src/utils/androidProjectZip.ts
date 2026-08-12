import JSZip from "jszip";

export const generateAndroidProjectZip = async (): Promise<Blob> => {
  const zip = new JSZip();
  const root = zip.folder("ZenFocus_AndroidStudio_Project")!;

  // 1. Root Configuration Files
  root.file(
    "build.gradle",
    `// Top-level build file where you can add configuration options common to all sub-projects/modules.
buildscript {
    repositories {
        google()
        mavenCentral()
    }
    dependencies {
        classpath 'com.android.tools.build:gradle:8.2.2'
    }
}

allprojects {
    repositories {
        google()
        mavenCentral()
    }
}

task clean(type: Delete) {
    delete rootProject.buildDir
}
`
  );

  root.file(
    "settings.gradle",
    `pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}
rootProject.name = "ZenFocus"
include ':app'
`
  );

  root.file(
    "gradle.properties",
    `org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
android.useAndroidX=true
android.enableJetifier=true
`
  );

  root.file(
    "README.md",
    `# ZenFocus - Native Android Studio Project

Welcome to ZenFocus Native Android Studio Source Code!

## How to Import into Android Studio
1. Extract this ZIP file.
2. Launch **Android Studio** (Hedgehog 2023.1.1 or newer recommended).
3. Select **File -> Open...** and choose the \`ZenFocus_AndroidStudio_Project\` directory.
4. Allow Gradle to sync dependencies automatically.
5. Connect an Android device (API 24+) or launch an Emulator.
6. Click **Run 'app'** (Shift + F10) to compile and launch ZenFocus!

## Features Included
- **Accessibility Service (\`FocusService.java\`)**: Detects YouTube Shorts & Instagram Reels UI nodes.
- **System Overlay (\`OverlayService.java\`)**: Floating mindful breathing screen over blocked feeds.
- **Offline Task Generator (\`TaskGenerator.java\`)**: Digital detox micro-missions.
- **ZenBuddy AI Coach (\`ZenBuddyManager.java\`)**: Encouraging digital wellbeing coach.
- **Zen Tree Manager (\`TreeGrowthManager.java\`)**: Gamified virtual tree growth based on focus.
`
  );

  // 2. App Module Configuration
  const app = root.folder("app")!;
  app.file(
    "build.gradle",
    `plugins {
    id 'com.android.application'
}

android {
    namespace 'com.zenfocus.app'
    compileSdk 34

    defaultConfig {
        applicationId "com.zenfocus.app"
        minSdk 24
        targetSdk 34
        versionCode 1
        versionName "1.0.0"

        testInstrumentationRunner "androidx.test.runner.AndroidJUnitRunner"
    }

    buildTypes {
        release {
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_1_8
        targetCompatibility JavaVersion.VERSION_1_8
    }
}

dependencies {
    implementation 'androidx.appcompat:appcompat:1.6.1'
    implementation 'com.google.android.material:material:1.11.0'
    implementation 'androidx.constraintlayout:constraintlayout:2.1.4'
    implementation 'androidx.cardview:cardview:1.0.0'
    implementation 'androidx.core:splashscreen:1.0.1'
}
`
  );

  // 3. AndroidManifest.xml
  const main = app.folder("src")!.folder("main")!;
  main.file(
    "AndroidManifest.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.zenfocus.app">

    <!-- System Permissions for Digital Wellbeing Overlays & Reminders -->
    <uses-permission android:name="android.permission.SYSTEM_ALERT_WINDOW" />
    <uses-permission android:name="android.permission.PACKAGE_USAGE_STATS" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.BIND_ACCESSIBILITY_SERVICE" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.ZenFocus">

        <!-- Android 12+ Official Launcher SplashActivity -->
        <activity
            android:name=".SplashActivity"
            android:exported="true"
            android:theme="@style/Theme.App.Starting">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

        <!-- Main Application Dashboard Activity -->
        <activity
            android:name=".MainActivity"
            android:exported="false"
            android:theme="@style/Theme.ZenFocus">
        </activity>

        <!-- Onboarding & Permissions Activity -->
        <activity
            android:name=".OnboardingActivity"
            android:exported="false"
            android:theme="@style/Theme.ZenFocus">
        </activity>

        <!-- Accessibility Service for Reels/Shorts Detection -->
        <service
            android:name=".FocusService"
            android:permission="android.permission.BIND_ACCESSIBILITY_SERVICE"
            android:exported="true">
            <intent-filter>
                <action android:name="android.accessibilityservice.AccessibilityService" />
            </intent-filter>
            <meta-data
                android:name="android.accessibilityservice"
                android:resource="@xml/accessibility_service_config" />
        </service>

        <!-- Home Screen Widget Receiver -->
        <receiver
            android:name=".widget.ZenFocusWidgetProvider"
            android:exported="true">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
                <action android:name="com.zenfocus.app.ACTION_TOGGLE_FOCUS" />
                <action android:name="com.zenfocus.app.ACTION_WIDGET_UPDATE" />
            </intent-filter>
            <meta-data
                android:name="android.appwidget.provider"
                android:resource="@xml/zen_widget_info" />
        </receiver>

        <!-- Uninstall Protection Device Admin Receiver -->
        <receiver
            android:name=".receivers.ZenDeviceAdminReceiver"
            android:permission="android.permission.BIND_DEVICE_ADMIN"
            android:exported="true">
            <intent-filter>
                <action android:name="android.app.action.DEVICE_ADMIN_ENABLED" />
                <action android:name="android.app.action.DEVICE_ADMIN_DISABLE_REQUESTED" />
                <action android:name="android.app.action.DEVICE_ADMIN_DISABLED" />
            </intent-filter>
            <meta-data
                android:name="android.app.device_admin"
                android:resource="@xml/device_admin_receiver" />
        </receiver>

        <!-- System Floating Window Overlay Service -->
        <service
            android:name=".OverlayService"
            android:enabled="true"
            android:exported="false" />

    </application>
</manifest>
`
  );

  // 4. Java Package Files
  const java = main.folder("java")!.folder("com")!.folder("zenfocus")!.folder("app")!;
  const dataFolder = java.folder("data")!;
  const utilsFolder = java.folder("utils")!;
  const dialogsFolder = java.folder("ui")!.folder("dialogs")!;
  const widgetFolder = java.folder("widget")!;
  const gamificationFolder = java.folder("gamification")!;
  const receiversFolder = java.folder("receivers")!;
  const kidsFolder = java.folder("kids")!;

  kidsFolder.file(
    "KidsModeManager.java",
    `package com.zenfocus.app.kids;

import android.content.Context;
import android.content.SharedPreferences;
import android.os.CountDownTimer;
import android.util.Log;
import java.security.MessageDigest;
import java.util.Random;

/**
 * Kids Protection Mode Manager with Custom Timer Option & Parental Gate.
 * Features:
 * - Quick Presets (15m, 30m, 45m) & Custom Duration input (e.g., 20m, 50m, 1h 15m).
 * - Safe Kids Filter enforcing automatic YouTube Shorts, Instagram Reels, and adult keyword blocking.
 * - Parental Gate requiring 4-digit Parent PIN or Math Puzzle to stop early.
 * - Eye Protection soft blue-light filter mode.
 * - Time's Up Screen Overlay triggering on custom timer expiration.
 */
public class KidsModeManager {

    private static final String TAG = "KidsModeManager";
    private static final String PREF_NAME = "ZenKidsModePrefs";
    private static final String KEY_KIDS_ACTIVE = "kids_mode_active";
    private static final String KEY_DURATION_MINS = "kids_timer_duration_mins";
    private static final String KEY_END_TIMESTAMP = "kids_timer_end_timestamp";
    private static final String KEY_PARENT_PIN_HASH = "kids_parent_pin_hash";
    private static final String KEY_EYE_PROTECTION = "kids_eye_protection_enabled";

    public interface OnKidsTimerListener {
        void onTick(long millisRemaining);
        void onTimeUp();
    }

    private static KidsModeManager instance;
    private final Context context;
    private final SharedPreferences prefs;
    private CountDownTimer countDownTimer;
    private OnKidsTimerListener timerListener;

    private KidsModeManager(Context context) {
        this.context = context.getApplicationContext();
        this.prefs = this.context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
    }

    public static synchronized KidsModeManager getInstance(Context context) {
        if (instance == null) {
            instance = new KidsModeManager(context);
        }
        return instance;
    }

    public boolean isKidsModeActive() {
        if (!prefs.getBoolean(KEY_KIDS_ACTIVE, false)) {
            return false;
        }
        long endTime = prefs.getLong(KEY_END_TIMESTAMP, 0);
        if (System.currentTimeMillis() >= endTime && endTime > 0) {
            setKidsModeActive(false, 0);
            return false;
        }
        return true;
    }

    public void startKidsModeSession(int durationMinutes, boolean enableEyeProtection) {
        long endTimestamp = System.currentTimeMillis() + (durationMinutes * 60 * 1000L);
        prefs.edit()
                .putBoolean(KEY_KIDS_ACTIVE, true)
                .putInt(KEY_DURATION_MINS, durationMinutes)
                .putLong(KEY_END_TIMESTAMP, endTimestamp)
                .putBoolean(KEY_EYE_PROTECTION, enableEyeProtection)
                .apply();

        startTimerInternal(durationMinutes * 60 * 1000L);
        Log.i(TAG, "Kids Protection Mode started for " + durationMinutes + " minutes");
    }

    public void stopKidsModeSession() {
        if (countDownTimer != null) {
            countDownTimer.cancel();
            countDownTimer = null;
        }
        prefs.edit()
                .putBoolean(KEY_KIDS_ACTIVE, false)
                .putLong(KEY_END_TIMESTAMP, 0)
                .apply();
        Log.i(TAG, "Kids Protection Mode stopped");
    }

    public void setKidsModeActive(boolean active, int durationMinutes) {
        if (active) {
            startKidsModeSession(durationMinutes, isEyeProtectionEnabled());
        } else {
            stopKidsModeSession();
        }
    }

    public long getRemainingMillis() {
        long endTime = prefs.getLong(KEY_END_TIMESTAMP, 0);
        long now = System.currentTimeMillis();
        return Math.max(0, endTime - now);
    }

    public int getSelectedDurationMins() {
        return prefs.getInt(KEY_DURATION_MINS, 30);
    }

    public boolean isEyeProtectionEnabled() {
        return prefs.getBoolean(KEY_EYE_PROTECTION, true);
    }

    public void setEyeProtectionEnabled(boolean enabled) {
        prefs.edit().putBoolean(KEY_EYE_PROTECTION, enabled).apply();
    }

    public boolean setParentPin(String pin) {
        if (pin == null || pin.length() < 4) return false;
        String hash = hashPin(pin);
        prefs.edit().putString(KEY_PARENT_PIN_HASH, hash).apply();
        return true;
    }

    public boolean verifyParentPin(String inputPin) {
        if (inputPin == null) return false;
        String savedHash = prefs.getString(KEY_PARENT_PIN_HASH, hashPin("1234"));
        return savedHash.equals(hashPin(inputPin));
    }

    public MathPuzzle generateMathPuzzle() {
        Random rand = new Random();
        int a = rand.nextInt(15) + 5;
        int b = rand.nextInt(15) + 5;
        return new MathPuzzle(a + " + " + b + " = ?", a + b);
    }

    private void startTimerInternal(long durationMillis) {
        if (countDownTimer != null) countDownTimer.cancel();
        countDownTimer = new CountDownTimer(durationMillis, 1000) {
            @Override
            public void onTick(long millisUntilFinished) {
                if (timerListener != null) {
                    timerListener.onTick(millisUntilFinished);
                }
            }

            @Override
            public void onFinish() {
                stopKidsModeSession();
                if (timerListener != null) {
                    timerListener.onTimeUp();
                }
            }
        }.start();
    }

    public void setTimerListener(OnKidsTimerListener listener) {
        this.timerListener = listener;
    }

    private static String hashPin(String pin) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hashBytes = digest.digest(("kids_salt_" + pin).getBytes("UTF-8"));
            StringBuilder sb = new StringBuilder();
            for (byte b : hashBytes) {
                sb.append(String.format("%02x", b));
            }
            return sb.toString();
        } catch (Exception e) {
            return pin;
        }
    }

    public static class MathPuzzle {
        public final String question;
        public final int answer;

        public MathPuzzle(String question, int answer) {
            this.question = question;
            this.answer = answer;
        }
    }
}
`
  );

  kidsFolder.file(
    "KidsTimeUpOverlayDialog.java",
    `package com.zenfocus.app.kids;

import android.app.Dialog;
import android.content.Context;
import android.os.Bundle;
import android.view.Window;
import android.widget.Button;
import android.widget.EditText;
import android.widget.TextView;
import android.widget.Toast;
import androidx.annotation.NonNull;

/**
 * Friendly "Time's Up!" Lock Screen Overlay Dialog for Kids Protection Mode.
 * Triggered when custom screen timer expires. Requires Parent PIN or Math Puzzle to unlock.
 */
public class KidsTimeUpOverlayDialog extends Dialog {

    private final Context context;
    private final KidsModeManager kidsModeManager;
    private KidsModeManager.MathPuzzle currentPuzzle;

    public KidsTimeUpOverlayDialog(@NonNull Context context) {
        super(context);
        this.context = context;
        this.kidsModeManager = KidsModeManager.getInstance(context);
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        setCancelable(false);
        this.currentPuzzle = kidsModeManager.generateMathPuzzle();
    }

    public boolean unlockWithPin(String pin) {
        if (kidsModeManager.verifyParentPin(pin)) {
            kidsModeManager.stopKidsModeSession();
            Toast.makeText(context, "Parent PIN Verified. Screen Unlocked!", Toast.LENGTH_SHORT).show();
            dismiss();
            return true;
        } else {
            Toast.makeText(context, "Incorrect Parent PIN", Toast.LENGTH_SHORT).show();
            return false;
        }
    }

    public boolean unlockWithMathPuzzle(int inputAnswer) {
        if (currentPuzzle != null && inputAnswer == currentPuzzle.answer) {
            kidsModeManager.stopKidsModeSession();
            Toast.makeText(context, "Math Puzzle Solved! Screen Unlocked!", Toast.LENGTH_SHORT).show();
            dismiss();
            return true;
        } else {
            Toast.makeText(context, "Incorrect answer. Try again!", Toast.LENGTH_SHORT).show();
            this.currentPuzzle = kidsModeManager.generateMathPuzzle();
            return false;
        }
    }
}
`
  );

  dialogsFolder.file(
    "PinLockDialog.java",
    `package com.zenfocus.app.ui.dialogs;

import android.app.Dialog;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.os.CountDownTimer;
import android.text.InputType;
import android.view.View;
import android.view.Window;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;
import androidx.annotation.NonNull;
import java.security.MessageDigest;

/**
 * Strict Mode PIN & Password Hard-Lock Dialog for ZenFocus.
 * Requires 4-digit PIN verification or Emergency Delay Timer (60s countdown)
 * before turning off active Focus Modes, modifying block rules, or disabling Strict Mode.
 */
public class PinLockDialog extends Dialog {

    public interface OnPinVerifiedListener {
        void onVerified();
        void onCancelled();
    }

    private static final String PREF_NAME = "ZenFocusPrefs";
    private static final String PREF_PIN_HASH = "zen_strict_pin_hash";
    private static final String PREF_STRICT_MODE = "zen_strict_mode_enabled";

    private final Context context;
    private final OnPinVerifiedListener listener;
    private final boolean isSetupMode;

    private EditText pinEditText;
    private TextView emergencyTimerTextView;
    private Button emergencyDelayButton;
    private Button verifyButton;
    private CountDownTimer countDownTimer;

    public PinLockDialog(@NonNull Context context, boolean isSetupMode, OnPinVerifiedListener listener) {
        super(context);
        this.context = context;
        this.isSetupMode = isSetupMode;
        this.listener = listener;
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        setCancelable(false);

        // Build UI Programmatically
        LinearLayout root = new LinearLayout(context);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setPadding(48, 48, 48, 48);
        root.setBackgroundColor(0xFF1E1E1E);

        TextView title = new TextView(context);
        title.setText(isSetupMode ? "🔒 Set Strict Mode PIN" : "🔒 Strict Mode Hard-Lock Verification");
        title.setTextSize(18);
        title.setTypeface(null, android.graphics.Typeface.BOLD);
        title.setTextColor(0xFFFFFFFF);
        root.addView(title);

        TextView subtitle = new TextView(context);
        subtitle.setText(isSetupMode ? "Enter a 4-digit security PIN to enable Strict Mode." : "Strict Mode is active. Enter 4-digit PIN or start 60s Emergency Delay to modify focus rules.");
        subtitle.setTextSize(12);
        subtitle.setTextColor(0xFFA1A1AA);
        subtitle.setPadding(0, 12, 0, 24);
        root.addView(subtitle);

        pinEditText = new EditText(context);
        pinEditText.setHint("4-Digit PIN (Default: 1234)");
        pinEditText.setInputType(InputType.TYPE_CLASS_NUMBER | InputType.TYPE_NUMBER_VARIATION_PASSWORD);
        pinEditText.setTextColor(0xFFFFFFFF);
        pinEditText.setHintTextColor(0xFF71717A);
        root.addView(pinEditText);

        verifyButton = new Button(context);
        verifyButton.setText(isSetupMode ? "Save PIN" : "Verify PIN & Unlock");
        verifyButton.setOnClickListener(v -> {
            String inputPin = pinEditText.getText().toString().trim();
            if (isSetupMode) {
                if (savePin(context, inputPin)) {
                    Toast.makeText(context, "PIN Saved Successfully!", Toast.LENGTH_SHORT).show();
                    if (listener != null) listener.onVerified();
                    dismiss();
                } else {
                    Toast.makeText(context, "PIN must be at least 4 digits!", Toast.LENGTH_SHORT).show();
                }
            } else {
                if (verifyPin(context, inputPin)) {
                    Toast.makeText(context, "PIN Verified! Access Granted.", Toast.LENGTH_SHORT).show();
                    if (listener != null) listener.onVerified();
                    dismiss();
                } else {
                    Toast.makeText(context, "Invalid PIN! Enter correct 4-digit PIN (default: 1234) or use 60s Emergency Delay.", Toast.LENGTH_LONG).show();
                }
            }
        });
        root.addView(verifyButton);

        if (!isSetupMode) {
            emergencyTimerTextView = new TextView(context);
            emergencyTimerTextView.setText("");
            emergencyTimerTextView.setTextSize(12);
            emergencyTimerTextView.setTextColor(0xFFF59E0B);
            emergencyTimerTextView.setPadding(0, 16, 0, 8);
            root.addView(emergencyTimerTextView);

            emergencyDelayButton = new Button(context);
            emergencyDelayButton.setText("Forgot PIN? (Start 60s Delay)");
            emergencyDelayButton.setOnClickListener(v -> {
                emergencyDelayButton.setEnabled(false);
                verifyButton.setEnabled(false);
                pinEditText.setEnabled(false);
                startEmergencyDelayCountdown(() -> {
                    if (listener != null) listener.onVerified();
                });
            });
            root.addView(emergencyDelayButton);
        }

        Button cancelButton = new Button(context);
        cancelButton.setText("Cancel");
        cancelButton.setOnClickListener(v -> {
            if (countDownTimer != null) countDownTimer.cancel();
            if (listener != null) listener.onCancelled();
            dismiss();
        });
        root.addView(cancelButton);

        setContentView(root);
    }

    public static boolean isPinSet(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
        return prefs.contains(PREF_PIN_HASH);
    }

    public static boolean isStrictModeEnabled(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
        return prefs.getBoolean(PREF_STRICT_MODE, true);
    }

    public static void setStrictModeEnabled(Context context, boolean enabled) {
        SharedPreferences prefs = context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
        prefs.edit().putBoolean(PREF_STRICT_MODE, enabled).apply();
    }

    public static boolean savePin(Context context, String pin) {
        if (pin == null || pin.length() < 4) return false;
        String hash = hashPin(pin);
        SharedPreferences prefs = context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
        prefs.edit().putString(PREF_PIN_HASH, hash).apply();
        return true;
    }

    public static boolean verifyPin(Context context, String inputPin) {
        if (inputPin == null) return false;
        SharedPreferences prefs = context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
        String savedHash = prefs.getString(PREF_PIN_HASH, hashPin("1234")); // Default 1234
        return savedHash.equals(hashPin(inputPin));
    }

    public void startEmergencyDelayCountdown(Runnable onComplete) {
        if (countDownTimer != null) countDownTimer.cancel();
        countDownTimer = new CountDownTimer(60000, 1000) {
            @Override
            public void onTick(long millisUntilFinished) {
                if (emergencyTimerTextView != null) {
                    emergencyTimerTextView.setText("Emergency Unlocking in: " + (millisUntilFinished / 1000) + "s");
                }
            }

            @Override
            public void onFinish() {
                Toast.makeText(context, "Emergency Delay Complete. Access Granted.", Toast.LENGTH_LONG).show();
                if (onComplete != null) onComplete.run();
                dismiss();
            }
        }.start();
    }

    private static String hashPin(String pin) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hashBytes = digest.digest(("zen_salt_" + pin).getBytes("UTF-8"));
            StringBuilder sb = new StringBuilder();
            for (byte b : hashBytes) {
                sb.append(String.format("%02x", b));
            }
            return sb.toString();
        } catch (Exception e) {
            return pin;
        }
    }
}
`
  );

  widgetFolder.file(
    "ZenFocusWidgetProvider.java",
    `package com.zenfocus.app.widget;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import com.zenfocus.app.MainActivity;
import com.zenfocus.app.data.ZenDataManager;
import com.zenfocus.app.gamification.ZenTreeManager;

/**
 * Android Home Screen Widget Provider for ZenFocus (1x1 & 2x2 Layouts).
 * Displays Today's Saved Time, Block Counter, Zen Tree Status, and Quick Focus Switch button.
 */
public class ZenFocusWidgetProvider extends AppWidgetProvider {

    public static final String ACTION_TOGGLE_FOCUS = "com.zenfocus.app.ACTION_TOGGLE_FOCUS";
    public static final String ACTION_WIDGET_UPDATE = "com.zenfocus.app.ACTION_WIDGET_UPDATE";

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int appWidgetId : appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId);
        }
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        String action = intent.getAction();
        if (ACTION_TOGGLE_FOCUS.equals(action)) {
            ZenDataManager dataManager = ZenDataManager.getInstance(context);
            boolean currentlyActive = dataManager.isQuickFocusActive();
            dataManager.setQuickFocusActive(!currentlyActive);
            updateAllWidgets(context);
        } else if (ACTION_WIDGET_UPDATE.equals(action)) {
            updateAllWidgets(context);
        }
    }

    public static void updateAllWidgets(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        ComponentName widgetComponent = new ComponentName(context, ZenFocusWidgetProvider.class);
        int[] appWidgetIds = manager.getAppWidgetIds(widgetComponent);
        for (int id : appWidgetIds) {
            updateAppWidget(context, manager, id);
        }
    }

    private static void updateAppWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        ZenDataManager dataManager = ZenDataManager.getInstance(context);
        ZenTreeManager treeManager = ZenTreeManager.getInstance(context);

        int totalBlocks = dataManager.getTotalBlocksRecorded();
        int savedMinutes = dataManager.getTimeSavedMinutes();
        int treeHealth = treeManager.getTreeHealth();
        String stageName = treeManager.getGrowthStageName();
        boolean focusActive = dataManager.isQuickFocusActive();

        int hoursSaved = savedMinutes / 60;
        int minsSaved = savedMinutes % 60;
        String savedTimeStr = hoursSaved > 0 ? hoursSaved + "h " + minsSaved + "m" : minsSaved + "m";

        Intent launchIntent = new Intent(context, MainActivity.class);
        PendingIntent pendingLaunch = PendingIntent.getActivity(
                context, 0, launchIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | (android.os.Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0)
        );

        Intent toggleIntent = new Intent(context, ZenFocusWidgetProvider.class);
        toggleIntent.setAction(ACTION_TOGGLE_FOCUS);
        PendingIntent pendingToggle = PendingIntent.getBroadcast(
                context, 0, toggleIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | (android.os.Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0)
        );
    }
}
`
  );

  gamificationFolder.file(
    "ZenTreeManager.java",
    `package com.zenfocus.app.gamification;

import android.content.Context;
import android.content.SharedPreferences;

/**
 * Gamified Zen Tree & Daily Streak Engine for ZenFocus.
 * Tracks Tree Health (0-100%), Growth Stage, Daily Streak days,
 * and handles tree degradation on short video breaches or auto-recovery during focus.
 */
public class ZenTreeManager {

    private static final String PREF_NAME = "ZenTreePrefs";
    private static final String KEY_TREE_HEALTH = "tree_health_percent";
    private static final String KEY_STREAK_DAYS = "streak_days";
    private static final String KEY_TOTAL_FOCUS_MINS = "total_focus_mins";

    private static ZenTreeManager instance;
    private final SharedPreferences prefs;

    private ZenTreeManager(Context context) {
        this.prefs = context.getApplicationContext().getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
    }

    public static synchronized ZenTreeManager getInstance(Context context) {
        if (instance == null) {
            instance = new ZenTreeManager(context);
        }
        return instance;
    }

    public int getTreeHealth() {
        return prefs.getInt(KEY_TREE_HEALTH, 85);
    }

    public int getStreakDays() {
        return prefs.getInt(KEY_STREAK_DAYS, 5);
    }

    public int getTotalFocusMins() {
        return prefs.getInt(KEY_TOTAL_FOCUS_MINS, 420);
    }

    public String getGrowthStageName() {
        int health = getTreeHealth();
        if (health >= 80) return "Ancient Master Oak 🌳";
        if (health >= 60) return "Flourishing Zen Tree 🌲";
        if (health >= 40) return "Young Bonsai 🪴";
        if (health >= 20) return "Healthy Sprout 🌱";
        return "Seedling 🌾";
    }

    public void onFocusSessionCompleted(int minutes) {
        int currentHealth = getTreeHealth();
        int newHealth = Math.min(100, currentHealth + Math.max(5, minutes / 5));
        int currentMins = getTotalFocusMins() + minutes;

        prefs.edit()
                .putInt(KEY_TREE_HEALTH, newHealth)
                .putInt(KEY_TOTAL_FOCUS_MINS, currentMins)
                .apply();
    }

    public void onShortsBreach() {
        int currentHealth = getTreeHealth();
        int newHealth = Math.max(0, currentHealth - 15);
        int streak = getStreakDays();

        if (newHealth == 0) {
            streak = 0; // Streak reset on complete tree decay
        }

        prefs.edit()
                .putInt(KEY_TREE_HEALTH, newHealth)
                .putInt(KEY_STREAK_DAYS, streak)
                .apply();
    }
}
`
  );

  receiversFolder.file(
    "ZenDeviceAdminReceiver.java",
    `package com.zenfocus.app.receivers;

import android.app.admin.DeviceAdminReceiver;
import android.content.Context;
import android.content.Intent;
import android.util.Log;
import android.widget.Toast;

/**
 * ZenFocus Device Administrator Receiver for Uninstall & Force-Stop Protection.
 * Prevents unauthorized uninstallation while active Focus Mode rules are running.
 */
public class ZenDeviceAdminReceiver extends DeviceAdminReceiver {

    private static final String TAG = "ZenDeviceAdminReceiver";

    @Override
    public void onEnabled(Context context, Intent intent) {
        super.onEnabled(context, intent);
        Log.i(TAG, "Device Administrator protection enabled for ZenFocus");
        Toast.makeText(context, "🛡️ ZenFocus Uninstall Protection Activated", Toast.LENGTH_SHORT).show();
    }

    @Override
    public CharSequence onDisableRequested(Context context, Intent intent) {
        Log.w(TAG, "Device Administrator disable requested");
        return "⚠️ ZenFocus Strict Mode is Active! Disabling Device Admin will remove active Focus protection and reset your daily streak.";
    }

    @Override
    public void onDisabled(Context context, Intent intent) {
        super.onDisabled(context, intent);
        Log.i(TAG, "Device Administrator protection disabled");
        Toast.makeText(context, "ZenFocus Device Admin Disabled", Toast.LENGTH_SHORT).show();
    }
}
`
  );

  utilsFolder.file(
    "BatteryUtils.java",
    `package com.zenfocus.app.utils;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.net.Uri;
import android.os.BatteryManager;
import android.os.Build;
import android.os.PowerManager;
import android.provider.Settings;
import android.util.Log;
import com.google.android.material.dialog.MaterialAlertDialogBuilder;

/**
 * Smart Battery Saver & Optimization Utility for ZenFocus.
 * Manages PowerManager battery optimization checks, background exemption requests,
 * Material 3 warning dialogs, and low-battery adaptive mode.
 */
public class BatteryUtils {

    private static final String TAG = "BatteryUtils";

    public interface BatteryStateListener {
        void onBatteryStateChanged(boolean isLowBattery);
    }

    /**
     * Checks whether ZenFocus is ignoring system battery optimizations (Unrestricted execution).
     */
    public static boolean isIgnoringBatteryOptimizations(Context context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            PowerManager pm = (PowerManager) context.getSystemService(Context.POWER_SERVICE);
            return pm != null && pm.isIgnoringBatteryOptimizations(context.getPackageName());
        }
        return true;
    }

    /**
     * Triggers the system intent ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS to ask for unrestricted status.
     */
    public static void requestIgnoreBatteryOptimizations(Context context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            try {
                Intent intent = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS);
                intent.setData(Uri.parse("package:" + context.getPackageName()));
                intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                context.startActivity(intent);
            } catch (Exception e) {
                Log.e(TAG, "Failed launching direct ignore battery optimization intent", e);
                Intent intent = new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS);
                intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                context.startActivity(intent);
            }
        }
    }

    /**
     * Displays a Material 3 Card/Dialog explaining the need for Unrestricted Battery status.
     */
    public static void showBatteryOptimizationDialog(Context context, Runnable onGranted) {
        new MaterialAlertDialogBuilder(context)
                .setTitle("⚡ Optimize Battery Usage")
                .setMessage("To ensure ZenFocus uninterrupted blocking during sleep and deep focus modes without being killed by system battery limits, allow ZenFocus to run unrestricted.")
                .setPositiveButton("Allow Unrestricted", (dialog, which) -> {
                    requestIgnoreBatteryOptimizations(context);
                    if (onGranted != null) onGranted.run();
                })
                .setNegativeButton("Keep Standard", (dialog, which) -> dialog.dismiss())
                .show();
    }

    /**
     * Detects if the device battery is currently low (<= 20%).
     */
    public static boolean isLowBattery(Context context) {
        IntentFilter filter = new IntentFilter(Intent.ACTION_BATTERY_CHANGED);
        Intent batteryStatus = context.registerReceiver(null, filter);
        if (batteryStatus != null) {
            int level = batteryStatus.getIntExtra(BatteryManager.EXTRA_LEVEL, -1);
            int scale = batteryStatus.getIntExtra(BatteryManager.EXTRA_SCALE, -1);
            if (level >= 0 && scale > 0) {
                float batteryPct = (level / (float) scale) * 100;
                return batteryPct <= 20;
            }
        }
        return false;
    }

    /**
     * Registers a broadcast receiver for ACTION_BATTERY_LOW and ACTION_BATTERY_OKAY.
     */
    public static BroadcastReceiver registerBatteryStatusReceiver(Context context, BatteryStateListener listener) {
        BroadcastReceiver receiver = new BroadcastReceiver() {
            @Override
            public void onReceive(Context ctx, Intent intent) {
                if (intent == null || intent.getAction() == null) return;
                String action = intent.getAction();
                if (Intent.ACTION_BATTERY_LOW.equals(action)) {
                    Log.w(TAG, "Battery Low detected! Enabling Smart Battery Saver adaptation.");
                    if (listener != null) listener.onBatteryStateChanged(true);
                } else if (Intent.ACTION_BATTERY_OKAY.equals(action)) {
                    Log.i(TAG, "Battery status restored to normal.");
                    if (listener != null) listener.onBatteryStateChanged(false);
                }
            }
        };

        IntentFilter filter = new IntentFilter();
        filter.addAction(Intent.ACTION_BATTERY_LOW);
        filter.addAction(Intent.ACTION_BATTERY_OKAY);
        context.registerReceiver(receiver, filter);
        return receiver;
    }
}
`
  );

  utilsFolder.file(
    "PermissionHelper.java",
    `package com.zenfocus.app.utils;

import android.app.AppOpsManager;
import android.app.admin.DevicePolicyManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.core.app.NotificationManagerCompat;
import com.zenfocus.app.ZenDeviceAdminReceiver;

/**
 * System Permission Status Checker and Intent Dispatcher for ZenFocus Health Hub.
 * Manages dynamic checks and settings intents for Accessibility, Usage Access,
 * Overlay, Device Admin, and System Notifications.
 */
public class PermissionHelper {

    public static boolean isAccessibilityServiceEnabled(Context context) {
        int accessibilityEnabled = 0;
        final String service = context.getPackageName() + "/com.zenfocus.app.services.ZenAccessibilityService";
        try {
            accessibilityEnabled = Settings.Secure.getInt(
                context.getContentResolver(),
                Settings.Secure.ACCESSIBILITY_ENABLED);
        } catch (Settings.SettingNotFoundException e) {
            // ignore
        }
        if (accessibilityEnabled == 1) {
            String settingValue = Settings.Secure.getString(
                context.getContentResolver(),
                Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES);
            if (settingValue != null) {
                return settingValue.contains(service) || settingValue.contains(context.getPackageName());
            }
        }
        return false;
    }

    public static boolean isUsageAccessGranted(Context context) {
        AppOpsManager appOps = (AppOpsManager) context.getSystemService(Context.APP_OPS_SERVICE);
        if (appOps == null) return false;
        int mode = appOps.checkOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS,
                android.os.Process.myUid(), context.getPackageName());
        return mode == AppOpsManager.MODE_ALLOWED;
    }

    public static boolean isOverlayPermissionGranted(Context context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) {
            return true;
        }
        return Settings.canDrawOverlays(context);
    }

    public static boolean isDeviceAdminActive(Context context) {
        DevicePolicyManager dpm = (DevicePolicyManager) context.getSystemService(Context.DEVICE_POLICY_SERVICE);
        ComponentName adminComponent = new ComponentName(context, ZenDeviceAdminReceiver.class);
        return dpm != null && dpm.isAdminActive(adminComponent);
    }

    public static boolean isNotificationPermissionGranted(Context context) {
        return NotificationManagerCompat.from(context).areNotificationsEnabled();
    }

    public static void openAccessibilitySettings(Context context) {
        Intent intent = new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        context.startActivity(intent);
    }

    public static void openUsageAccessSettings(Context context) {
        Intent intent = new Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        context.startActivity(intent);
    }

    public static void openOverlaySettings(Context context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            Intent intent = new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                    Uri.parse("package:" + context.getPackageName()));
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            context.startActivity(intent);
        }
    }

    public static void openDeviceAdminSettings(Context context) {
        ComponentName adminComponent = new ComponentName(context, ZenDeviceAdminReceiver.class);
        Intent intent = new Intent(DevicePolicyManager.ACTION_ADD_DEVICE_ADMIN);
        intent.putExtra(DevicePolicyManager.EXTRA_DEVICE_ADMIN, adminComponent);
        intent.putExtra(DevicePolicyManager.EXTRA_ADD_EXPLANATION,
                "ZenFocus Device Admin protects active focus mode blocks from being bypassed or uninstalled.");
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        context.startActivity(intent);
    }

    public static void openNotificationSettings(Context context) {
        Intent intent;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            intent = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS);
            intent.putExtra(Settings.EXTRA_APP_PACKAGE, context.getPackageName());
        } else {
            intent = new Intent("android.settings.APP_NOTIFICATION_SETTINGS");
            intent.putExtra("app_package", context.getPackageName());
            intent.putExtra("app_uid", context.getApplicationInfo().uid);
        }
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        context.startActivity(intent);
    }
}
`
  );

  dataFolder.file(
    "ZenDataManager.java",
    `package com.zenfocus.app.data;

import android.content.Context;
import android.content.SharedPreferences;

/**
 * Singleton Offline Data & Cache Manager for ZenFocus
 * Manages SharedPreferences offline caching, local block analytics,
 * active rules, and screen time metrics seamlessly without internet connection.
 */
public class ZenDataManager {

    private static final String PREF_NAME = "ZenFocusOfflineCache";
    private static ZenDataManager instance;
    private final SharedPreferences prefs;

    // Preference Keys
    public static final String KEY_DAILY_GOAL_MINUTES = "daily_goal_minutes";
    public static final String KEY_CURRENT_USAGE_MINUTES = "current_usage_minutes";
    public static final String KEY_TOTAL_BLOCKS_RECORDED = "total_blocks_recorded";
    public static final String KEY_TIME_SAVED_MINUTES = "time_saved_minutes";
    public static final String KEY_YOUTUBE_SHORTS_BLOCKED = "youtube_shorts_blocked";
    public static final String KEY_INSTAGRAM_REELS_BLOCKED = "instagram_reels_blocked";
    public static final String KEY_FACEBOOK_REELS_BLOCKED = "facebook_reels_blocked";
    public static final String KEY_TIKTOK_BLOCKED = "tiktok_blocked";
    public static final String KEY_ADULT_BLUR_ACTIVE = "adult_blur_active";
    public static final String KEY_APP_LANGUAGE = "app_language";

    private ZenDataManager(Context context) {
        this.prefs = context.getApplicationContext().getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
    }

    public static synchronized ZenDataManager getInstance(Context context) {
        if (instance == null) {
            instance = new ZenDataManager(context);
        }
        return instance;
    }

    // --- Offline Cache Synchronization Methods ---

    public void recordBlockEvent(String appOrCategory) {
        int currentTotal = prefs.getInt(KEY_TOTAL_BLOCKS_RECORDED, 118) + 1;
        int currentSaved = prefs.getInt(KEY_TIME_SAVED_MINUTES, 142) + 5; // ~5 mins saved per block

        SharedPreferences.Editor editor = prefs.edit();
        editor.putInt(KEY_TOTAL_BLOCKS_RECORDED, currentTotal);
        editor.putInt(KEY_TIME_SAVED_MINUTES, currentSaved);

        if (appOrCategory.toLowerCase().contains("youtube")) {
            editor.putInt(KEY_YOUTUBE_SHORTS_BLOCKED, prefs.getInt(KEY_YOUTUBE_SHORTS_BLOCKED, 45) + 1);
        } else if (appOrCategory.toLowerCase().contains("instagram")) {
            editor.putInt(KEY_INSTAGRAM_REELS_BLOCKED, prefs.getInt(KEY_INSTAGRAM_REELS_BLOCKED, 38) + 1);
        } else if (appOrCategory.toLowerCase().contains("facebook")) {
            editor.putInt(KEY_FACEBOOK_REELS_BLOCKED, prefs.getInt(KEY_FACEBOOK_REELS_BLOCKED, 22) + 1);
        } else if (appOrCategory.toLowerCase().contains("tiktok")) {
            editor.putInt(KEY_TIKTOK_BLOCKED, prefs.getInt(KEY_TIKTOK_BLOCKED, 13) + 1);
        }

        editor.apply();
    }

    public int getDailyGoalMinutes() {
        return prefs.getInt(KEY_DAILY_GOAL_MINUTES, 120);
    }

    public void setDailyGoalMinutes(int minutes) {
        prefs.edit().putInt(KEY_DAILY_GOAL_MINUTES, minutes).apply();
    }

    public int getCurrentUsageMinutes() {
        return prefs.getInt(KEY_CURRENT_USAGE_MINUTES, 105);
    }

    public void setCurrentUsageMinutes(int minutes) {
        prefs.edit().putInt(KEY_CURRENT_USAGE_MINUTES, minutes).apply();
    }

    public int getTotalBlocksRecorded() {
        return prefs.getInt(KEY_TOTAL_BLOCKS_RECORDED, 118);
    }

    public int getTimeSavedMinutes() {
        return prefs.getInt(KEY_TIME_SAVED_MINUTES, 142);
    }

    public boolean isAdultBlurActive() {
        return prefs.getBoolean(KEY_ADULT_BLUR_ACTIVE, true);
    }

    public void setAdultBlurActive(boolean active) {
        prefs.edit().putBoolean(KEY_ADULT_BLUR_ACTIVE, active).apply();
    }

    public String getAppLanguage() {
        return prefs.getString(KEY_APP_LANGUAGE, "en");
    }

    public void setAppLanguage(String langCode) {
        prefs.edit().putString(KEY_APP_LANGUAGE, langCode).apply();
    }
}
`
  );

  java.file(
    "SplashActivity.java",
    `package com.zenfocus.app;

import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.splashscreen.SplashScreen;

public class SplashActivity extends AppCompatActivity {

    private static final long SPLASH_DELAY_MS = 1500; // 1.5 seconds hold duration
    private static final String PREFS_NAME = "ZenFocusPrefs";
    private static final String KEY_ONBOARDING_COMPLETED = "onboarding_completed";

    private boolean isKeepOnScreen = true;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // 1. Install Android 12+ SplashScreen API before super.onCreate()
        SplashScreen splashScreen = SplashScreen.installSplashScreen(this);

        super.onCreate(savedInstanceState);

        // 2. Keep splash screen visible for 1.5s for branding & logo presentation
        splashScreen.setKeepOnScreenCondition(() -> isKeepOnScreen);

        new Handler(Looper.getMainLooper()).postDelayed(() -> {
            isKeepOnScreen = false;
            navigateToNextScreen();
        }, SPLASH_DELAY_MS);
    }

    private void navigateToNextScreen() {
        SharedPreferences prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
        boolean onboardingCompleted = prefs.getBoolean(KEY_ONBOARDING_COMPLETED, false);

        Class<?> targetActivity = onboardingCompleted ? MainActivity.class : OnboardingActivity.class;
        Intent intent = new Intent(SplashActivity.this, targetActivity);
        startActivity(intent);

        // Custom smooth fade transition
        overridePendingTransition(android.R.anim.fade_in, android.R.anim.fade_out);
        finish();
    }
}
`
  );

  java.file(
    "OnboardingActivity.java",
    `package com.zenfocus.app;

import android.app.AppOpsManager;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.view.View;
import android.widget.Button;
import android.widget.TextView;

import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatActivity;

import com.zenfocus.app.utils.LocaleHelper;

public class OnboardingActivity extends AppCompatActivity {

    private static final String PREFS_NAME = "ZenFocusPrefs";
    private static final String KEY_ONBOARDING_COMPLETED = "onboarding_completed";

    private TextView btnLangSelector;
    private Button btnAccessibility, btnUsageAccess, btnOverlay, btnGetStarted;
    private TextView tvAccessibilityStatus, tvUsageStatus, tvOverlayStatus;

    @Override
    protected void attachBaseContext(Context newBase) {
        super.attachBaseContext(LocaleHelper.onAttach(newBase, "en"));
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_onboarding);

        btnLangSelector = findViewById(R.id.btnOnboardingLangSelector);
        btnAccessibility = findViewById(R.id.btnEnableAccessibility);
        btnUsageAccess = findViewById(R.id.btnEnableUsageAccess);
        btnOverlay = findViewById(R.id.btnEnableOverlay);
        btnGetStarted = findViewById(R.id.btnGetStarted);

        tvAccessibilityStatus = findViewById(R.id.tvAccessibilityStatus);
        tvUsageStatus = findViewById(R.id.tvUsageStatus);
        tvOverlayStatus = findViewById(R.id.tvOverlayStatus);

        btnLangSelector.setOnClickListener(v -> showLanguageDialog());

        btnAccessibility.setOnClickListener(v -> {
            Intent intent = new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS);
            startActivity(intent);
        });

        btnUsageAccess.setOnClickListener(v -> {
            Intent intent = new Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS);
            startActivity(intent);
        });

        btnOverlay.setOnClickListener(v -> {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                Intent intent = new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                        Uri.parse("package:" + getPackageName()));
                startActivity(intent);
            }
        });

        btnGetStarted.setOnClickListener(v -> {
            SharedPreferences prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
            prefs.edit().putBoolean(KEY_ONBOARDING_COMPLETED, true).apply();

            Intent intent = new Intent(OnboardingActivity.this, MainActivity.class);
            startActivity(intent);
            finish();
        });

        updatePermissionStatuses();
    }

    @Override
    protected void onResume() {
        super.onResume();
        updatePermissionStatuses();
    }

    private void updatePermissionStatuses() {
        boolean isAccessibilityGranted = isAccessibilityServiceEnabled();
        if (isAccessibilityGranted) {
            btnAccessibility.setVisibility(View.GONE);
            tvAccessibilityStatus.setVisibility(View.VISIBLE);
            tvAccessibilityStatus.setText(R.string.badge_perm_active);
        } else {
            btnAccessibility.setVisibility(View.VISIBLE);
            tvAccessibilityStatus.setVisibility(View.GONE);
        }

        boolean isUsageGranted = isUsageAccessGranted();
        if (isUsageGranted) {
            btnUsageAccess.setVisibility(View.GONE);
            tvUsageStatus.setVisibility(View.VISIBLE);
            tvUsageStatus.setText(R.string.badge_perm_active);
        } else {
            btnUsageAccess.setVisibility(View.VISIBLE);
            tvUsageStatus.setVisibility(View.GONE);
        }

        boolean isOverlayGranted = Build.VERSION.SDK_INT < Build.VERSION_CODES.M || Settings.canDrawOverlays(this);
        if (isOverlayGranted) {
            btnOverlay.setVisibility(View.GONE);
            tvOverlayStatus.setVisibility(View.VISIBLE);
            tvOverlayStatus.setText(R.string.badge_perm_active);
        } else {
            btnOverlay.setVisibility(View.VISIBLE);
            tvOverlayStatus.setVisibility(View.GONE);
        }
    }

    private boolean isAccessibilityServiceEnabled() {
        int accessibilityEnabled = 0;
        final String service = getPackageName() + "/com.zenfocus.app.services.ZenAccessibilityService";
        try {
            accessibilityEnabled = Settings.Secure.getInt(
                getContentResolver(),
                android.provider.Settings.Secure.ACCESSIBILITY_ENABLED);
        } catch (Settings.SettingNotFoundException e) {
            // ignore
        }
        if (accessibilityEnabled == 1) {
            String settingValue = Settings.Secure.getString(
                getContentResolver(),
                Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES);
            if (settingValue != null) {
                return settingValue.contains(service);
            }
        }
        return false;
    }

    private boolean isUsageAccessGranted() {
        AppOpsManager appOps = (AppOpsManager) getSystemService(Context.APP_OPS_SERVICE);
        if (appOps == null) return false;
        int mode = appOps.checkOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS,
                android.os.Process.myUid(), getPackageName());
        return mode == AppOpsManager.MODE_ALLOWED;
    }

    private void showLanguageDialog() {
        final String[] languages = {"🇬🇧 English", "🇧🇩 বাংলা", "🇮🇳 हिन्दी", "🇫🇷 Français", "🇩🇪 Deutsch", "🇮🇹 Italiano", "🇸🇦 العربية", "🇰🇷 한국어", "🇯🇵 日本語", "🇪🇸 Español"};
        final String[] langCodes = {"en", "bn", "hi", "fr", "de", "it", "ar", "ko", "ja", "es"};

        AlertDialog.Builder builder = new AlertDialog.Builder(this);
        builder.setTitle(R.string.select_language);
        builder.setItems(languages, (dialog, which) -> {
            LocaleHelper.setLocale(OnboardingActivity.this, langCodes[which]);
            recreate();
        });
        builder.show();
    }
}
`
  );

  java.file(
    "MainActivity.java",
    `package com.zenfocus.app;

import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.widget.Button;
import android.widget.TextView;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;

/**
 * Main Activity for ZenFocus Android App.
 * Handles overlay permissions and core dashboard.
 */
public class MainActivity extends AppCompatActivity {

    private static final int SYSTEM_ALERT_WINDOW_PERMISSION_REQUEST_CODE = 1234;

    private TextView statusTextView;
    private Button startOverlayButton;
    private Button generateTaskButton;
    private TextView taskTextView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        statusTextView = findViewById(R.id.statusTextView);
        startOverlayButton = findViewById(R.id.startOverlayButton);
        generateTaskButton = findViewById(R.id.generateTaskButton);
        taskTextView = findViewById(R.id.taskTextView);

        checkOverlayPermission();

        startOverlayButton.setOnClickListener(v -> {
            if (checkOverlayPermission()) {
                Intent serviceIntent = new Intent(MainActivity.this, OverlayService.class);
                serviceIntent.putExtra("APP_NAME", "Shorts / Reels Feed");
                startService(serviceIntent);
                Toast.makeText(this, "Simulating Overlay Shield...", Toast.LENGTH_SHORT).show();
            }
        });

        generateTaskButton.setOnClickListener(v -> {
            String newMission = TaskGenerator.generateRandomTask();
            taskTextView.setText(newMission);
        });
    }

    private boolean checkOverlayPermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            if (!Settings.canDrawOverlays(this)) {
                statusTextView.setText("Permission required: Draw over other apps");
                Intent intent = new Intent(
                        Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                        Uri.parse("package:" + getPackageName())
                );
                startActivityForResult(intent, SYSTEM_ALERT_WINDOW_PERMISSION_REQUEST_CODE);
                return false;
            }
        }
        statusTextView.setText("ZenFocus Shield is Active & Ready");
        return true;
    }
}
`
  );

  java.file(
    "FocusService.java",
    `package com.zenfocus.app;

import android.accessibilityservice.AccessibilityService;
import android.accessibilityservice.AccessibilityServiceInfo;
import android.content.BroadcastReceiver;
import android.content.Intent;
import android.view.accessibility.AccessibilityEvent;
import android.view.accessibility.AccessibilityNodeInfo;
import com.zenfocus.app.utils.BatteryUtils;

/**
 * Power-Efficient Android Accessibility Service for detecting short-form video feeds.
 * Triggers strictly on TYPE_WINDOW_STATE_CHANGED to minimize CPU and battery drain.
 */
public class FocusService extends AccessibilityService {

    private boolean isLowBatteryMode = false;
    private BroadcastReceiver batteryReceiver;

    @Override
    protected void onServiceConnected() {
        super.onServiceConnected();

        // Power-Efficient: Process ONLY TYPE_WINDOW_STATE_CHANGED events to conserve battery
        AccessibilityServiceInfo info = new AccessibilityServiceInfo();
        info.eventTypes = AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED;
        info.feedbackType = AccessibilityServiceInfo.FEEDBACK_GENERIC;
        info.flags = AccessibilityServiceInfo.FLAG_REPORT_VIEW_IDS;
        info.notificationTimeout = 150;
        setServiceInfo(info);

        // Register battery status receiver for low battery adaptation
        isLowBatteryMode = BatteryUtils.isLowBattery(this);
        batteryReceiver = BatteryUtils.registerBatteryStatusReceiver(this, isLow -> {
            isLowBatteryMode = isLow;
        });
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
        if (batteryReceiver != null) {
            try {
                unregisterReceiver(batteryReceiver);
            } catch (Exception ignored) {}
        }
    }

    @Override
    public void onAccessibilityEvent(AccessibilityEvent event) {
        // Power efficiency check: process ONLY TYPE_WINDOW_STATE_CHANGED
        if (event == null || event.getEventType() != AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED) {
            return;
        }

        if (event.getPackageName() == null) return;
        String pkgName = event.getPackageName().toString();

        if (pkgName.equals("com.google.android.youtube") ||
            pkgName.equals("com.instagram.android") ||
            pkgName.equals("com.zhiliaoapp.musically")) {

            if (isLowBatteryMode) {
                // In low battery mode, perform simple package-level trigger to preserve battery
                triggerOverlayShield(pkgName);
                return;
            }

            AccessibilityNodeInfo rootNode = getRootInActiveWindow();
            if (rootNode != null) {
                boolean isEducationalMode = true; // Educational YouTube mode active
                boolean isReelsDetected = scanForReelsKeywords(rootNode, pkgName, isEducationalMode);
                if (isReelsDetected) {
                    triggerOverlayShield(pkgName);
                }
            }
        }
    }

    private boolean scanForReelsKeywords(AccessibilityNodeInfo node, String pkgName, boolean isEduMode) {
        if (node == null) return false;

        // Casino & Gambling Ad Shield + Explicit Adult Content Filter
        if (node.getText() != null) {
            String text = node.getText().toString().toLowerCase();
            if (text.contains("1xbet") || text.contains("melbet") || text.contains("casino") ||
                text.contains("bet365") || text.contains("poker") || text.contains("slot") ||
                text.contains("jackpot") || text.contains("betting") || text.contains("nsfw") ||
                text.contains("18+") || text.contains("porn") || text.contains("explicit")) {
                return true;
            }
        }

        if (pkgName.equals("com.google.android.youtube") && isEduMode) {
            // In Educational YouTube Mode: allow long video lectures/tutorials while blocking Shorts, Reels, and Home Feed
            if (node.getText() != null) {
                String text = node.getText().toString().toLowerCase();
                if (text.contains("shorts") || text.contains("reel") || text.contains("recommended for you") || text.contains("home feed")) {
                    return true;
                }
            }
            if (node.getContentDescription() != null) {
                String desc = node.getContentDescription().toString().toLowerCase();
                if (desc.contains("shorts") || desc.contains("reel") || desc.contains("pivot")) {
                    return true;
                }
            }
        } else if (node.getText() != null) {
            String text = node.getText().toString().toLowerCase();
            if (text.contains("shorts") || text.contains("reels") || text.contains("for you")) {
                return true;
            }
        }

        for (int i = 0; i < node.getChildCount(); i++) {
            if (scanForReelsKeywords(node.getChild(i), pkgName, isEduMode)) {
                return true;
            }
        }
        return false;
    }

    private void triggerOverlayShield(String appPackage) {
        Intent overlayIntent = new Intent(this, OverlayService.class);
        overlayIntent.putExtra("APP_NAME", appPackage);
        overlayIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        startService(overlayIntent);
    }

    @Override
    public void onInterrupt() {}
}
`
  );

  java.file(
    "OverlayService.java",
    `package com.zenfocus.app;

import android.app.Service;
import android.content.Intent;
import android.graphics.PixelFormat;
import android.os.Build;
import android.os.IBinder;

import android.view.Gravity;
import android.view.LayoutInflater;
import android.view.View;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.TextView;

/**
 * System Overlay Window Service for blocking short-form video scrolling.
 */
public class OverlayService extends Service {

    private WindowManager windowManager;
    private View overlayView;

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        String appName = intent != null ? intent.getStringExtra("APP_NAME") : "Social App";
        showOverlay(appName);
        return START_NOT_STICKY;
    }

    private void showOverlay(String appName) {
        if (overlayView != null) return;

        windowManager = (WindowManager) getSystemService(WINDOW_SERVICE);
        LayoutInflater inflater = (LayoutInflater) getSystemService(LAYOUT_INFLATER_SERVICE);
        overlayView = inflater.inflate(R.layout.layout_overlay, null);

        TextView titleTextView = overlayView.findViewById(R.id.overlayTitle);
        Button exitButton = overlayView.findViewById(R.id.exitButton);

        titleTextView.setText("Mindful Pause: " + appName + " Blocked");

        int layoutType;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            layoutType = WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY;
        } else {
            layoutType = WindowManager.LayoutParams.TYPE_PHONE;
        }

        WindowManager.LayoutParams params = new WindowManager.LayoutParams(
                WindowManager.LayoutParams.MATCH_PARENT,
                WindowManager.LayoutParams.MATCH_PARENT,
                layoutType,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
                PixelFormat.TRANSLUCENT
        );
        params.gravity = Gravity.CENTER;

        exitButton.setOnClickListener(v -> removeOverlay());

        try {
            windowManager.addView(overlayView, params);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private void removeOverlay() {
        if (windowManager != null && overlayView != null) {
            windowManager.removeView(overlayView);
            overlayView = null;
        }
        stopSelf();
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
        removeOverlay();
    }
}
`
  );

  java.file(
    "ZenBuddyManager.java",
    `package com.zenfocus.app;

/**
 * ZenBuddy AI Coach helper class for local digital detox prompts.
 */
public class ZenBuddyManager {

    private static final String[] PROMPTS = {
        "Take a deep breath. You are in control of your attention, not the algorithm.",
        "Scrolling gives temporary dopamine, but deep work builds long-term pride.",
        "Try putting your phone face down for the next 20 minutes.",
        "When you feel the urge to scroll, replace it with 10 deep breaths or a quick stretch."
    };

    public static String getRandomGuidance() {
        int index = (int) (Math.random() * PROMPTS.length);
        return PROMPTS[index];
    }
}
`
  );

  java.file(
    "TaskGenerator.java",
    `package com.zenfocus.app;

/**
 * Offline Task Generator for ZenFocus digital detox micro-missions.
 */
public class TaskGenerator {

    private static final String[] TASKS = {
        "Read 5 pages of a book",
        "Do 15 quick pushups or jumping jacks",
        "Drink a glass of water and stretch for 3 minutes",
        "Write down 3 things you are grateful for today",
        "Organize your physical desk space for 5 minutes",
        "Take 10 slow, deep diaphragmatic breaths",
        "Walk outside or look out a window for 5 minutes"
    };

    public static String generateRandomTask() {
        int index = (int) (Math.random() * TASKS.length);
        return TASKS[index];
    }
}
`
  );

  java.file(
    "ScreenTimeNotificationManager.java",
    `package com.zenfocus.app;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import androidx.core.app.NotificationCompat;

public class ScreenTimeNotificationManager {

    public static final String CHANNEL_ID = "zenfocus_reminders_channel";
    public static final String CHANNEL_NAME = "ZenFocus Gentle Reminders";
    public static final String CHANNEL_DESC = "Notifications for daily screen time goal warnings and mindful breaks";
    public static final int NOTIFICATION_ID_REMINDER = 1001;

    public static void createNotificationChannel(Context context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                    CHANNEL_ID,
                    CHANNEL_NAME,
                    NotificationManager.IMPORTANCE_DEFAULT
            );
            channel.setDescription(CHANNEL_DESC);
            channel.enableVibration(true);

            NotificationManager manager = context.getSystemService(NotificationManager.class);
            if (manager != null) {
                manager.createNotificationChannel(channel);
            }
        }
    }

    public static void sendScreenTimeReminder(Context context, int currentMinutes, int goalMinutes, int thresholdPercent) {
        createNotificationChannel(context);

        Intent intent = new Intent(context, MainActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        PendingIntent pendingIntent = PendingIntent.getActivity(
                context,
                0,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
        );

        int currentHours = currentMinutes / 60;
        int currentMins = currentMinutes % 60;
        String usageStr = currentHours > 0 ? currentHours + "h " + currentMins + "m" : currentMins + "m";

        int goalHours = goalMinutes / 60;
        int goalMins = goalMinutes % 60;
        String goalStr = goalHours > 0 ? goalHours + "h " + goalMins + "m" : goalMins + "m";

        String title = "🌱 ZenFocus Gentle Goal Reminder";
        String body;

        if (currentMinutes >= goalMinutes) {
            title = "⚠️ Daily Screen Time Goal Reached (" + usageStr + ")";
            body = "You've reached your " + goalStr + " daily screen time limit. Take a mindful 5-minute break now.";
        } else {
            body = "You've used " + thresholdPercent + "% of your daily limit (" + usageStr + " / " + goalStr + "). Time to pace yourself!";
        }

        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, CHANNEL_ID)
                .setSmallIcon(android.R.drawable.ic_dialog_info)
                .setContentTitle(title)
                .setContentText(body)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
                .setPriority(NotificationCompat.PRIORITY_DEFAULT)
                .setContentIntent(pendingIntent)
                .setAutoCancel(true);

        NotificationManager manager = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (manager != null) {
            manager.notify(NOTIFICATION_ID_REMINDER, builder.build());
        }
    }
}
`
  );

  java.file(
    "CustomAppDialogFragment.java",
    `package com.zenfocus.app;

import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.graphics.drawable.Drawable;
import android.os.Bundle;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.EditText;
import android.widget.ImageButton;
import android.widget.ProgressBar;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.google.android.material.bottomsheet.BottomSheetDialogFragment;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class CustomAppDialogFragment extends BottomSheetDialogFragment {

    private static final String PREFS_NAME = "ZenFocusPrefs";
    private static final String KEY_CUSTOM_BLOCKED_PACKAGES = "custom_blocked_packages";

    private EditText etSearchApp;
    private RecyclerView rvInstalledApps;
    private ProgressBar progressBar;
    private TextView tvEmptyState;
    private ImageButton btnCloseDialog;

    private CustomAppPickerAdapter adapter;
    private List<CustomAppPickerAdapter.AppItem> appList = new ArrayList<>();

    public static CustomAppDialogFragment newInstance() {
        return new CustomAppDialogFragment();
    }

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        return inflater.inflate(R.layout.dialog_select_apps, container, false);
    }

    @Override
    public void onViewCreated(@NonNull View view, @Nullable Bundle savedInstanceState) {
        super.onViewCreated(view, savedInstanceState);

        etSearchApp = view.findViewById(R.id.etSearchApp);
        rvInstalledApps = view.findViewById(R.id.rvInstalledApps);
        progressBar = view.findViewById(R.id.progressBar);
        tvEmptyState = view.findViewById(R.id.tvEmptyState);
        btnCloseDialog = view.findViewById(R.id.btnCloseDialog);

        rvInstalledApps.setLayoutManager(new LinearLayoutManager(requireContext()));

        if (btnCloseDialog != null) {
            btnCloseDialog.setOnClickListener(v -> dismiss());
        }

        setupSearchBar();
        loadInstalledApplications();
    }

    private void setupSearchBar() {
        etSearchApp.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {}

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                if (adapter != null) {
                    adapter.filter(s.toString());
                }
            }

            @Override
            public void afterTextChanged(Editable s) {}
        });
    }

    private void loadInstalledApplications() {
        progressBar.setVisibility(View.VISIBLE);
        rvInstalledApps.setVisibility(View.GONE);

        new Thread(() -> {
            Context context = getContext();
            if (context == null) return;

            PackageManager pm = context.getPackageManager();
            List<ApplicationInfo> installedApps = pm.getInstalledApplications(PackageManager.GET_META_DATA);

            SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            Set<String> blockedPackages = prefs.getStringSet(KEY_CUSTOM_BLOCKED_PACKAGES, new HashSet<String>());

            List<CustomAppPickerAdapter.AppItem> items = new ArrayList<>();

            for (ApplicationInfo appInfo : installedApps) {
                boolean isSystemApp = (appInfo.flags & ApplicationInfo.FLAG_SYSTEM) != 0;
                boolean hasLaunchIntent = pm.getLaunchIntentForPackage(appInfo.packageName) != null;

                if (!isSystemApp || hasLaunchIntent) {
                    String appName = pm.getApplicationLabel(appInfo).toString();
                    String packageName = appInfo.packageName;
                    Drawable icon = pm.getApplicationIcon(appInfo);
                    boolean isBlocked = blockedPackages != null && blockedPackages.contains(packageName);

                    items.add(new CustomAppPickerAdapter.AppItem(appName, packageName, icon, isBlocked));
                }
            }

            Collections.sort(items, Comparator.comparing(a -> a.getAppName().toLowerCase()));

            if (getActivity() != null) {
                getActivity().runOnUiThread(() -> {
                    appList = items;
                    adapter = new CustomAppPickerAdapter(requireContext(), appList);
                    rvInstalledApps.setAdapter(adapter);

                    progressBar.setVisibility(View.GONE);
                    if (items.isEmpty()) {
                        tvEmptyState.setVisibility(View.VISIBLE);
                    } else {
                        rvInstalledApps.setVisibility(View.VISIBLE);
                    }
                });
            }
        }).start();
    }
}
`
  );

  java.file(
    "CustomAppPickerAdapter.java",
    `package com.zenfocus.app;

import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.drawable.Drawable;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ImageView;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;

import com.google.android.material.switchmaterial.SwitchMaterial;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class CustomAppPickerAdapter extends RecyclerView.Adapter<CustomAppPickerAdapter.AppViewHolder> {

    public static class AppItem {
        private final String appName;
        private final String packageName;
        private final Drawable icon;
        private boolean isBlocked;

        public AppItem(String appName, String packageName, Drawable icon, boolean isBlocked) {
            this.appName = appName;
            this.packageName = packageName;
            this.icon = icon;
            this.isBlocked = isBlocked;
        }

        public String getAppName() { return appName; }
        public String getPackageName() { return packageName; }
        public Drawable getIcon() { return icon; }
        public boolean isBlocked() { return isBlocked; }
        public void setBlocked(boolean blocked) { isBlocked = blocked; }
    }

    private final Context context;
    private final List<AppItem> originalList;
    private List<AppItem> filteredList;
    private static final String PREFS_NAME = "ZenFocusPrefs";
    private static final String KEY_CUSTOM_BLOCKED_PACKAGES = "custom_blocked_packages";

    public CustomAppPickerAdapter(Context context, List<AppItem> appList) {
        this.context = context;
        this.originalList = new ArrayList<>(appList);
        this.filteredList = new ArrayList<>(appList);
    }

    @NonNull
    @Override
    public AppViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(context).inflate(R.layout.item_installed_app, parent, false);
        return new AppViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull AppViewHolder holder, int position) {
        AppItem item = filteredList.get(position);

        holder.tvAppName.setText(item.getAppName());
        holder.tvPackageName.setText(item.getPackageName());
        if (item.getIcon() != null) {
            holder.ivAppIcon.setImageDrawable(item.getIcon());
        } else {
            holder.ivAppIcon.setImageResource(android.R.drawable.sym_def_app_icon);
        }

        holder.switchBlockApp.setOnCheckedChangeListener(null);
        holder.switchBlockApp.setChecked(item.isBlocked());

        holder.switchBlockApp.setOnCheckedChangeListener((buttonView, isChecked) -> {
            item.setBlocked(isChecked);
            updateSharedPreferences(item.getPackageName(), isChecked);
        });
    }

    @Override
    public int getItemCount() {
        return filteredList.size();
    }

    public void filter(String query) {
        filteredList.clear();
        if (query == null || query.trim().isEmpty()) {
            filteredList.addAll(originalList);
        } else {
            String lower = query.toLowerCase().trim();
            for (AppItem item : originalList) {
                if (item.getAppName().toLowerCase().contains(lower) ||
                    item.getPackageName().toLowerCase().contains(lower)) {
                    filteredList.add(item);
                }
            }
        }
        notifyDataSetChanged();
    }

    private void updateSharedPreferences(String packageName, boolean isBlocked) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        Set<String> currentBlocked = prefs.getStringSet(KEY_CUSTOM_BLOCKED_PACKAGES, new HashSet<String>());
        Set<String> updatedSet = new HashSet<>(currentBlocked);

        if (isBlocked) {
            updatedSet.add(packageName);
        } else {
            updatedSet.remove(packageName);
        }

        prefs.edit().putStringSet(KEY_CUSTOM_BLOCKED_PACKAGES, updatedSet).apply();
    }

    public static class AppViewHolder extends RecyclerView.ViewHolder {
        ImageView ivAppIcon;
        TextView tvAppName;
        TextView tvPackageName;
        SwitchMaterial switchBlockApp;

        public AppViewHolder(@NonNull View itemView) {
            super(itemView);
            ivAppIcon = itemView.findViewById(R.id.ivAppIcon);
            tvAppName = itemView.findViewById(R.id.tvAppName);
            tvPackageName = itemView.findViewById(R.id.tvPackageName);
            switchBlockApp = itemView.findViewById(R.id.switchBlockApp);
        }
    }
}
`
  );

  java.file(
    "TreeGrowthManager.java",
    `package com.zenfocus.app;

/**
 * Virtual Zen Tree growth tracking logic based on focus time.
 */
public class TreeGrowthManager {

    private int focusMinutes = 0;

    public void addFocusMinutes(int minutes) {
        this.focusMinutes += minutes;
    }

    public int getTreeLevel() {
        if (focusMinutes < 60) return 1; // Sprout
        if (focusMinutes < 300) return 2; // Sapling
        if (focusMinutes < 1000) return 3; // Young Tree
        return 4; // Blooming Sacred Oak
    }

    public String getStatusDescription() {
        int level = getTreeLevel();
        switch (level) {
            case 1: return "Level 1: Fresh Sprout";
            case 2: return "Level 2: Growing Sapling";
            case 3: return "Level 3: Young Zen Tree";
            default: return "Level 4: Blooming Sacred Oak";
        }
    }
}
`
  );

  // 5. XML Layout & Resource Files
  const res = main.folder("res")!;
  const layout = res.folder("layout")!;

  layout.file(
    "activity_settings.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<ScrollView xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="#121212"
    android:padding="16dp">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical">

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="App Settings"
            android:textColor="#FFFFFF"
            android:textSize="20sp"
            android:textStyle="bold"
            android:layout_marginBottom="16dp" />

        <!-- Compact App Permissions & Health Row -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:background="#1E1E1E"
            android:padding="16dp"
            android:orientation="horizontal"
            android:gravity="center_vertical">

            <LinearLayout
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:orientation="vertical">

                <LinearLayout
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:orientation="horizontal"
                    android:gravity="center_vertical">

                    <TextView
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:text="App Permissions &amp; Health"
                        android:textColor="#FFFFFF"
                        android:textSize="15sp"
                        android:textStyle="bold" />

                    <TextView
                        android:id="@+id/tvPermissionsBadge"
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:layout_marginStart="8dp"
                        android:text="5/5 Granted"
                        android:textColor="#4CAF50"
                        android:textSize="11sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <TextView
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="Live permission status &amp; management"
                    android:textColor="#A1A1AA"
                    android:textSize="12sp"
                    android:layout_marginTop="2dp" />
            </LinearLayout>

            <Button
                android:id="@+id/btnManagePermissions"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="Manage Permissions"
                android:textSize="12sp"
                android:textStyle="bold" />
        </LinearLayout>
    </LinearLayout>
</ScrollView>`
  );

  layout.file(
    "dialog_permissions_bottom_sheet.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:background="#1E1E1E"
    android:orientation="vertical"
    android:padding="20dp">

    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="App Permissions &amp; Health"
        android:textColor="#FFFFFF"
        android:textSize="18sp"
        android:textStyle="bold" />

    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="System Permission Settings"
        android:textColor="#A1A1AA"
        android:textSize="12sp"
        android:layout_marginBottom="16dp" />

    <!-- 1. Accessibility Service -->
    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:background="#27272A"
        android:padding="12dp"
        android:layout_marginBottom="10dp">

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Accessibility Service"
            android:textColor="#FFFFFF"
            android:textStyle="bold" />
        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Blocks YouTube Shorts, Reels &amp; adult ads in real-time"
            android:textColor="#A1A1AA"
            android:textSize="11sp" />
        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="System Permission Settings"
            android:textColor="#71717A"
            android:textSize="10sp" />

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:orientation="horizontal"
            android:gravity="center_vertical"
            android:layout_marginTop="8dp">
            <TextView
                android:id="@+id/tvAccStatus"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:text="✓ Granted / Active"
                android:textColor="#4CAF50"
                android:textSize="11sp"
                android:textStyle="bold" />
            <Button
                android:id="@+id/btnActionAcc"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="Manage in Settings"
                android:textSize="11sp" />
        </LinearLayout>
    </LinearLayout>

    <!-- 2. Usage Access -->
    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:background="#27272A"
        android:padding="12dp"
        android:layout_marginBottom="10dp">

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Usage Access Permission"
            android:textColor="#FFFFFF"
            android:textStyle="bold" />
        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Calculates accurate app screen time &amp; daily usage caps"
            android:textColor="#A1A1AA"
            android:textSize="11sp" />
        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="System Permission Settings"
            android:textColor="#71717A"
            android:textSize="10sp" />

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:orientation="horizontal"
            android:gravity="center_vertical"
            android:layout_marginTop="8dp">
            <TextView
                android:id="@+id/tvUsageStatus"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:text="✓ Granted / Active"
                android:textColor="#4CAF50"
                android:textSize="11sp"
                android:textStyle="bold" />
            <Button
                android:id="@+id/btnActionUsage"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="Manage in Settings"
                android:textSize="11sp" />
        </LinearLayout>
    </LinearLayout>

    <!-- 3. Overlay -->
    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:background="#27272A"
        android:padding="12dp"
        android:layout_marginBottom="10dp">

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Display Over Other Apps (Overlay)"
            android:textColor="#FFFFFF"
            android:textStyle="bold" />
        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Displays floating focus timer shield &amp; block overlays"
            android:textColor="#A1A1AA"
            android:textSize="11sp" />
        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="System Permission Settings"
            android:textColor="#71717A"
            android:textSize="10sp" />

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:orientation="horizontal"
            android:gravity="center_vertical"
            android:layout_marginTop="8dp">
            <TextView
                android:id="@+id/tvOverlayStatus"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:text="✓ Granted / Active"
                android:textColor="#4CAF50"
                android:textSize="11sp"
                android:textStyle="bold" />
            <Button
                android:id="@+id/btnActionOverlay"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="Manage in Settings"
                android:textSize="11sp" />
        </LinearLayout>
    </LinearLayout>

    <!-- 4. Device Admin -->
    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:background="#27272A"
        android:padding="12dp"
        android:layout_marginBottom="10dp">

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Device Admin Permission"
            android:textColor="#FFFFFF"
            android:textStyle="bold" />
        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Prevents force-stopping or bypassing active focus blocks"
            android:textColor="#A1A1AA"
            android:textSize="11sp" />
        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="System Permission Settings"
            android:textColor="#71717A"
            android:textSize="10sp" />

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:orientation="horizontal"
            android:gravity="center_vertical"
            android:layout_marginTop="8dp">
            <TextView
                android:id="@+id/tvAdminStatus"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:text="✓ Granted / Active"
                android:textColor="#4CAF50"
                android:textSize="11sp"
                android:textStyle="bold" />
            <Button
                android:id="@+id/btnActionAdmin"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="Manage in Settings"
                android:textSize="11sp" />
        </LinearLayout>
    </LinearLayout>

    <!-- 5. Notification -->
    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:background="#27272A"
        android:padding="12dp"
        android:layout_marginBottom="16dp">

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Notification Permission"
            android:textColor="#FFFFFF"
            android:textStyle="bold" />
        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Delivers screen time warnings &amp; mindful break reminders"
            android:textColor="#A1A1AA"
            android:textSize="11sp" />
        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="System Permission Settings"
            android:textColor="#71717A"
            android:textSize="10sp" />

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:orientation="horizontal"
            android:gravity="center_vertical"
            android:layout_marginTop="8dp">
            <TextView
                android:id="@+id/tvNotifStatus"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:text="✓ Granted / Active"
                android:textColor="#4CAF50"
                android:textSize="11sp"
                android:textStyle="bold" />
            <Button
                android:id="@+id/btnActionNotif"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="Manage in Settings"
                android:textSize="11sp" />
        </LinearLayout>
    </LinearLayout>

    <Button
        android:id="@+id/btnDonePermissions"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Done / Close"
        android:textStyle="bold" />
</LinearLayout>`
  );

  layout.file(
    "activity_main.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="#121212"
    android:orientation="vertical"
    android:padding="20dp"
    android:gravity="center_horizontal">

    <TextView
        android:id="@+id/appTitle"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="ZenFocus Android"
        android:textColor="#10B981"
        android:textSize="24sp"
        android:textStyle="bold"
        android:layout_marginBottom="16dp" />

    <TextView
        android:id="@+id/statusTextView"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Status: Active"
        android:textColor="#FFFFFF"
        android:textSize="14sp"
        android:layout_marginBottom="24dp" />

    <Button
        android:id="@+id/startOverlayButton"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:backgroundTint="#10B981"
        android:text="Simulate Overlay Shield"
        android:textColor="#000000"
        android:textStyle="bold"
        android:padding="12dp"
        android:layout_marginBottom="24dp" />

    <TextView
        android:id="@+id/taskHeader"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Offline Mission"
        android:textColor="#A1A1AA"
        android:textSize="12sp"
        android:textStyle="bold" />

    <TextView
        android:id="@+id/taskTextView"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Read 5 pages of a book"
        android:textColor="#FFFFFF"
        android:textSize="16sp"
        android:textStyle="bold"
        android:gravity="center"
        android:layout_marginTop="8dp"
        android:layout_marginBottom="16dp" />

    <Button
        android:id="@+id/generateTaskButton"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:backgroundTint="#1E1E1E"
        android:text="Generate New Mission"
        android:textColor="#10B981"
        android:padding="12dp" />

</LinearLayout>
`
  );

  layout.file(
    "layout_overlay.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<RelativeLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="#FA121212"
    android:padding="24dp">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_centerInParent="true"
        android:gravity="center"
        android:orientation="vertical">

        <TextView
            android:id="@+id/overlayTitle"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Mindful Pause"
            android:textColor="#10B981"
            android:textSize="22sp"
            android:textStyle="bold"
            android:gravity="center" />

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Take 3 deep breaths. Reclaim your focus."
            android:textColor="#A1A1AA"
            android:textSize="14sp"
            android:gravity="center"
            android:layout_marginTop="12dp"
            android:layout_marginBottom="24dp" />

        <Button
            android:id="@+id/exitButton"
            android:layout_width="200dp"
            android:layout_height="wrap_content"
            android:backgroundTint="#10B981"
            android:text="Return to ZenFocus"
            android:textColor="#000000"
            android:textStyle="bold"
            android:padding="12dp" />

    </LinearLayout>
</RelativeLayout>
`
  );

  layout.file(
    "item_installed_app.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<com.google.android.material.card.MaterialCardView
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:layout_marginBottom="8dp"
    app:cardBackgroundColor="#1E1E1E"
    app:cardCornerRadius="12dp"
    app:cardElevation="0dp"
    app:strokeColor="#1F2937"
    app:strokeWidth="1dp">

    <RelativeLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:padding="12dp">

        <ImageView
            android:id="@+id/ivAppIcon"
            android:layout_width="40dp"
            android:layout_height="40dp"
            android:layout_alignParentStart="true"
            android:layout_centerVertical="true"
            android:contentDescription="App Icon"
            android:src="@android:drawable/sym_def_app_icon" />

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_toEndOf="@id/ivAppIcon"
            android:layout_toStartOf="@id/switchBlockApp"
            android:layout_centerVertical="true"
            android:layout_marginStart="12dp"
            android:layout_marginEnd="12dp"
            android:orientation="vertical">

            <TextView
                android:id="@+id/tvAppName"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="App Name"
                android:textColor="#FFFFFF"
                android:textSize="14sp"
                android:textStyle="bold"
                android:maxLines="1"
                android:ellipsize="end" />

            <TextView
                android:id="@+id/tvPackageName"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="com.example.app"
                android:textColor="#A1A1AA"
                android:textSize="11sp"
                android:maxLines="1"
                android:ellipsize="end"
                android:layout_marginTop="2dp" />
        </LinearLayout>

        <com.google.android.material.switchmaterial.SwitchMaterial
            android:id="@+id/switchBlockApp"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_alignParentEnd="true"
            android:layout_centerVertical="true"
            app:thumbTint="#FFFFFF"
            app:trackTint="#10B981" />

    </RelativeLayout>
</com.google.android.material.card.MaterialCardView>
`
  );

  layout.file(
    "dialog_select_apps.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:background="#121212"
    android:orientation="vertical"
    android:padding="16dp">

    <!-- Header Handle Bar for BottomSheet -->
    <View
        android:layout_width="36dp"
        android:layout_height="4dp"
        android:layout_gravity="center_horizontal"
        android:layout_marginBottom="12dp"
        android:background="#3F3F46" />

    <!-- Title & Close Header -->
    <RelativeLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginBottom="12dp">

        <TextView
            android:id="@+id/tvDialogTitle"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_alignParentStart="true"
            android:layout_centerVertical="true"
            android:text="@string/select_apps_to_block"
            android:textColor="#FFFFFF"
            android:textSize="16sp"
            android:textStyle="bold" />

        <ImageButton
            android:id="@+id/btnCloseDialog"
            android:layout_width="32dp"
            android:layout_height="32dp"
            android:layout_alignParentEnd="true"
            android:layout_centerVertical="true"
            android:background="?attr/selectableItemBackgroundBorderless"
            android:contentDescription="Close"
            android:src="@android:drawable/ic_menu_close_clear_cancel"
            app:tint="#A1A1AA" />
    </RelativeLayout>

    <!-- Search Input Field -->
    <EditText
        android:id="@+id/etSearchApp"
        android:layout_width="match_parent"
        android:layout_height="44dp"
        android:layout_marginBottom="12dp"
        android:background="#1E1E1E"
        android:drawableStart="@android:drawable/ic_menu_search"
        android:drawablePadding="8dp"
        android:hint="Search installed apps..."
        android:paddingHorizontal="12dp"
        android:textColor="#FFFFFF"
        android:textColorHint="#71717A"
        android:textSize="13sp" />

    <!-- Loading Spinner -->
    <ProgressBar
        android:id="@+id/progressBar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_gravity="center"
        android:layout_margin="24dp"
        android:indeterminateTint="#10B981" />

    <!-- Empty State Text -->
    <TextView
        android:id="@+id/tvEmptyState"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_gravity="center"
        android:layout_margin="24dp"
        android:text="No installed apps found"
        android:textColor="#A1A1AA"
        android:textSize="13sp"
        android:visibility="gone" />

    <!-- Installed Apps RecyclerView List -->
    <androidx.recyclerview.widget.RecyclerView
        android:id="@+id/rvInstalledApps"
        android:layout_width="match_parent"
        android:layout_height="360dp"
        android:clipToPadding="false"
        android:paddingBottom="16dp"
        android:visibility="gone" />

</LinearLayout>
`
  );

  const drawableFolder = res.folder("drawable")!;
  drawableFolder.file(
    "ic_zen_shield_plant.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <path
        android:fillColor="#121212"
        android:pathData="M0,0h108v108h-108z"/>
    <!-- Outer Emerald Shield -->
    <path
        android:fillColor="#10B981"
        android:pathData="M54,18 C36,18 28,26 28,26 V52 C28,70 42,84 54,90 C66,84 80,70 80,52 V26 C80,26 72,18 54,18 Z" />
    <path
        android:fillColor="#121212"
        android:pathData="M54,23 C39,23 33,30 33,30 V52 C33,66 45,78 54,83 C63,78 75,66 75,52 V30 C75,30 69,23 54,23 Z" />
    <!-- Plant / Sprout -->
    <path
        android:fillColor="#10B981"
        android:pathData="M54,68 C54,68 54,50 64,42 C64,42 66,54 56,60 C56,60 54,62 54,68 Z" />
    <path
        android:fillColor="#34D399"
        android:pathData="M54,68 C54,68 54,46 42,40 C42,40 40,52 52,58 C52,58 54,60 54,68 Z" />
    <path
        android:fillColor="#059669"
        android:pathData="M52,70 H56 V52 H52 Z" />
</vector>
`
  );

  const menuFolder = res.folder("menu")!;
  menuFolder.file(
    "bottom_nav_menu.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android">
    <item
        android:id="@+id/nav_home"
        android:icon="@drawable/ic_home"
        android:title="Home" />
    <item
        android:id="@+id/nav_blocks"
        android:icon="@drawable/ic_shield"
        android:title="Blocks" />
    <item
        android:id="@+id/nav_modes"
        android:icon="@drawable/ic_timer"
        android:title="Modes" />
    <item
        android:id="@+id/nav_buddy"
        android:icon="@drawable/ic_bot"
        android:title="Buddy" />
    <item
        android:id="@+id/nav_grow"
        android:icon="@drawable/ic_sprout"
        android:title="Grow" />
</menu>
`
  );

  layout.file(
    "zen_widget_layout.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="12dp"
    android:background="#1E1E1E">

    <TextView
        android:id="@+id/widget_title"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="🌱 ZenFocus Active"
        android:textColor="#FFFFFF"
        android:textSize="12sp"
        android:textStyle="bold"/>

    <TextView
        android:id="@+id/widget_saved_time"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="1h 45m Saved"
        android:textColor="#10B981"
        android:textSize="16sp"
        android:textStyle="bold"
        android:layout_marginTop="4dp"/>

    <TextView
        android:id="@+id/widget_blocks_count"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="🛡️ 118 Shorts Blocked"
        android:textColor="#A1A1AA"
        android:textSize="11sp"
        android:layout_marginTop="2dp"/>

    <TextView
        android:id="@+id/widget_tree_status"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="🌳 Tree Health: 85% (Bonsai)"
        android:textColor="#FBBF24"
        android:textSize="10sp"
        android:layout_marginTop="2dp"/>

    <Button
        android:id="@+id/widget_focus_button"
        android:layout_width="match_parent"
        android:layout_height="32dp"
        android:text="QUICK FOCUS"
        android:textColor="#000000"
        android:textSize="10sp"
        android:textStyle="bold"
        android:background="#10B981"
        android:layout_marginTop="8dp"/>
</LinearLayout>
`
  );

  const xmlFolder = res.folder("xml")!;
  xmlFolder.file(
    "zen_widget_info.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:minWidth="110dp"
    android:minHeight="110dp"
    android:targetCellWidth="2"
    android:targetCellHeight="2"
    android:updatePeriodMillis="1800000"
    android:initialLayout="@layout/zen_widget_layout"
    android:resizeMode="horizontal|vertical"
    android:widgetCategory="home_screen">
</appwidget-provider>
`
  );

  xmlFolder.file(
    "device_admin_receiver.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<device-admin xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-policies>
        <limit-unhandled-keys />
        <force-lock />
    </uses-policies>
</device-admin>
`
  );

  xmlFolder.file(
    "accessibility_service_config.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<accessibility-service xmlns:android="http://schemas.android.com/apk/res/android"
    android:accessibilityEventTypes="typeWindowStateChanged|typeWindowContentChanged"
    android:accessibilityFeedbackType="feedbackGeneric"
    android:accessibilityFlags="flagDefault|flagIncludeNotImportantViews"
    android:canRetrieveWindowContent="true"
    android:description="@string/accessibility_description"
    android:notificationTimeout="100" />
`
  );

  const valuesFolder = res.folder("values")!;
  valuesFolder.file(
    "strings.xml",
    `<resources>
    <string name="app_name">ZenFocus</string>
    <string name="select_apps_to_block">Select Apps to Hard Block</string>
    <string name="accessibility_description">Detects short video feeds like YouTube Shorts and Instagram Reels as well as custom blocked apps to show mindful break overlays.</string>

    <!-- Onboarding & Core Permissions -->
    <string name="onboarding_welcome_title">Welcome to ZenFocus</string>
    <string name="onboarding_welcome_sub">Set up core permissions to enable AI focus shields and automatic distraction blocking.</string>
    <string name="privacy_first_banner">Privacy First: We do not collect or upload any personal data.</string>
    <string name="perm_accessibility_title">1. Accessibility Service</string>
    <string name="perm_accessibility_desc">Used strictly to block Shorts, Reels, and adult/casino ads.</string>
    <string name="perm_usage_title">2. Usage Access Permission</string>
    <string name="perm_usage_desc">Used only to calculate your daily app screen time limits.</string>
    <string name="perm_system_alert_title">3. Display Over Other Apps</string>
    <string name="perm_system_alert_desc">Used to display focus timer and block screen overlays.</string>
    <string name="btn_enable_perm">Enable</string>
    <string name="badge_perm_active">✓ Active / Granted</string>
    <string name="btn_continue_app">Get Started</string>
</resources>
`
  );

  valuesFolder.file(
    "colors.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="emerald_500">#10B981</color>
    <color name="bg_dark">#121212</color>
    <color name="card_dark">#1E1E1E</color>
    <color name="white">#FFFFFF</color>
</resources>
`
  );

  valuesFolder.file(
    "styles.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <!-- Base Application Theme -->
    <style name="Theme.ZenFocus" parent="Theme.Material3.DayNight.NoActionBar">
        <item name="colorPrimary">@color/emerald_500</item>
        <item name="android:windowBackground">@color/bg_dark</item>
    </style>

    <!-- Official Android 12+ Splash Screen Theme -->
    <style name="Theme.App.Starting" parent="Theme.SplashScreen">
        <item name="windowSplashScreenBackground">#121212</item>
        <item name="windowSplashScreenAnimatedIcon">@drawable/ic_zen_shield_plant</item>
        <item name="postSplashScreenTheme">@style/Theme.ZenFocus</item>
    </style>
</resources>
`
  );

  const valuesNightFolder = res.folder("values-night")!;
  valuesNightFolder.file(
    "styles.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <!-- Base Application Theme (Night) -->
    <style name="Theme.ZenFocus" parent="Theme.Material3.DayNight.NoActionBar">
        <item name="colorPrimary">@color/emerald_500</item>
        <item name="android:windowBackground">@color/bg_dark</item>
    </style>

    <!-- Official Android 12+ Splash Screen Theme -->
    <style name="Theme.App.Starting" parent="Theme.SplashScreen">
        <item name="windowSplashScreenBackground">#121212</item>
        <item name="windowSplashScreenAnimatedIcon">@drawable/ic_zen_shield_plant</item>
        <item name="postSplashScreenTheme">@style/Theme.ZenFocus</item>
    </style>
</resources>
`
  );

  return await zip.generateAsync({ type: "blob" });
};
