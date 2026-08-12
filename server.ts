import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import JSZip from "jszip";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini client lazily or when key is present
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // ZenBuddy AI response endpoint
  app.post("/api/buddy", async (req, res) => {
    try {
      const { message, language } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const ai = getGeminiClient();

      if (!ai) {
        // Smart localized fallback if Gemini API key is not configured yet
        const fallbackResponses: Record<string, string[]> = {
          en: [
            "Take a deep breath. You are in control of your attention, not the algorithm.",
            "Scrolling gives temporary dopamine, but deep work builds long-term pride. Try a 15-minute focus session!",
            "Try putting your phone face down or in another room for the next 20 minutes.",
            "When you feel the urge to scroll, replace it with 10 deep breaths or a quick stretch.",
          ],
          bn: [
            "একটি গভীর শ্বাস নিন। আপনার মনোযোগ আপনার নিয়ন্ত্রণে, অ্যালগরিদমের নয়।",
            "স্ক্রোলিং সাময়িক আনন্দ দেয়, কিন্তু মনোযোগের সাথে কাজ আপনাকে দীর্ঘমেয়াদী সাফল্য দেয়।",
            "পরবর্তী ২০ মিনিটের জন্য আপনার ফোনটি উল্টে রাখুন বা দূরে রাখুন।",
          ],
          de: [
            "Nimm einen tiefen Atemzug. Du steuerst deine Aufmerksamkeitsspanne, nicht der Algorithmus.",
            "Das Scrollen gibt kurzfristiges Dopamin, aber tiefe Arbeit schafft echten Stolz.",
            "Lege dein Smartphone für die nächsten 20 Minuten weg.",
          ],
          es: [
            "Toma una respiración profunda. Tú tienes el control de tu atención, no el algoritmo.",
            "El desplazamiento da dopamina temporal, pero el trabajo enfocado crea orgullo real.",
          ],
        };

        const lang = language || "en";
        const list = fallbackResponses[lang] || fallbackResponses["en"];
        const randomReply = list[Math.floor(Math.random() * list.length)];

        return res.json({
          reply: randomReply,
          source: "local",
        });
      }

      const langContext = language ? `Please reply in ${language} language.` : "";
      const prompt = `You are ZenBuddy, an empathetic, encouraging, concise digital detox and focus coach inside the ZenFocus app. The user is asking for guidance or help regarding focus, phone addiction, social media distraction, or habits. ${langContext}\n\nUser: ${message}\n\nZenBuddy Response (keep under 3-4 sentences, encouraging, actionable):`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
      });

      return res.json({
        reply: response.text || "Stay focused! You have the power to protect your mind.",
        source: "gemini",
      });
    } catch (error) {
      console.error("Gemini API error:", error);
      res.status(500).json({
        reply: "Take a deep breath and stay present. Focus on one small task right now.",
        source: "fallback",
      });
    }
  });

  // Offline task generation endpoint
  app.post("/api/generate-task", async (req, res) => {
    try {
      const { language } = req.body;
      const tasksByLang: Record<string, string[]> = {
        en: [
          "Read 5 pages of a book",
          "Do 15 quick pushups or jumping jacks",
          "Drink a glass of water and stretch for 3 minutes",
          "Write down 3 things you are grateful for today",
          "Organize your physical desk space for 5 minutes",
          "Take 10 slow, deep diaphragmatic breaths",
          "Walk outside or look out a window for 5 minutes",
          "Solve a quick puzzle or journal your thoughts",
        ],
        bn: [
          "বইয়ের ৫টি পৃষ্ঠা পড়ুন",
          "১০ বার বুকডাউন (Pushups) দিন",
          "এক গ্লাস পানি পান করুন এবং ৩ মিনিট স্ট্রেচ করুন",
          "আজকের ৩টি কৃতজ্ঞতার বিষয় লিখে রাখুন",
          "আপনার পড়ার টেবিল ৫ মিনিটের জন্য গুছিয়ে নিন",
        ],
        de: [
          "Lies 5 Seiten eines Buches",
          "Mache 15 Liegestütze",
          "Trinke ein Glas Wasser und stritze dich 3 Minuten",
          "Schreibe 3 Dinge auf, für die du dankbar bist",
        ],
        es: [
          "Lee 5 páginas de un libro",
          "Haz 15 flexiones de pecho",
          "Bebe un vaso de agua y estírate por 3 minutos",
          "Escribe 3 cosas por las que estés agradecido",
        ],
      };

      const lang = language || "en";
      const list = tasksByLang[lang] || tasksByLang["en"];
      const randomTask = list[Math.floor(Math.random() * list.length)];

      res.json({ task: randomTask });
    } catch (e) {
      res.json({ task: "Read 5 pages of a book" });
    }
  });

  // Download complete Android Studio project ZIP
  app.get("/api/download-android-project", async (req, res) => {
    try {
      const zip = new JSZip();
      const root = zip.folder("ZenFocus_AndroidStudio_Project")!;

      root.file(
        "build.gradle",
        `buildscript {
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
}`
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
include ':app'`
      );

      root.file(
        "gradle.properties",
        `org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8\nandroid.useAndroidX=true\nandroid.enableJetifier=true`
      );

      const appFolder = root.folder("app")!;
      appFolder.file(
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
}`
      );

      const main = appFolder.folder("src")!.folder("main")!;
      main.file(
        "AndroidManifest.xml",
        `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="com.zenfocus.app">
    <uses-permission android:name="android.permission.SYSTEM_ALERT_WINDOW" />
    <uses-permission android:name="android.permission.BIND_ACCESSIBILITY_SERVICE" />
    <application android:allowBackup="true" android:label="ZenFocus" android:theme="@style/Theme.ZenFocus">
        <activity android:name=".MainActivity" android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
        <service android:name=".FocusService" android:permission="android.permission.BIND_ACCESSIBILITY_SERVICE" android:exported="true">
            <intent-filter>
                <action android:name="android.accessibilityservice.AccessibilityService" />
            </intent-filter>
        </service>
        <service android:name=".OverlayService" android:enabled="true" android:exported="false" />
    </application>
</manifest>`
      );

      const java = main.folder("java")!.folder("com")!.folder("zenfocus")!.folder("app")!;
      java.file("MainActivity.java", `package com.zenfocus.app;\nimport androidx.appcompat.app.AppCompatActivity;\nimport android.os.Bundle;\npublic class MainActivity extends AppCompatActivity { @Override protected void onCreate(Bundle savedInstanceState) { super.onCreate(savedInstanceState); setContentView(R.layout.activity_main); } }`);
      java.file("FocusService.java", `package com.zenfocus.app;\nimport android.accessibilityservice.AccessibilityService;\nimport android.view.accessibility.AccessibilityEvent;\npublic class FocusService extends AccessibilityService { @Override public void onAccessibilityEvent(AccessibilityEvent event) {} @Override public void onInterrupt() {} }`);
      java.file("OverlayService.java", `package com.zenfocus.app;\nimport android.app.Service;\nimport android.content.Intent;\nimport android.os.IBinder;\npublic class OverlayService extends Service { @Override public IBinder onBind(Intent intent) { return null; } }`);

      const zipBuffer = await zip.generateAsync({ type: "nodebuffer" });

      res.setHeader("Content-Type", "application/zip");
      res.setHeader("Content-Disposition", "attachment; filename=ZenFocus_AndroidStudio_Project.zip");
      res.send(zipBuffer);
    } catch (error) {
      console.error("ZIP endpoint error:", error);
      res.status(500).json({ error: "Failed to generate ZIP" });
    }
  });

  // Serve public directory static files (for offline standalone HTML and ZIP structure)
  app.use(express.static(path.join(process.cwd(), "public")));

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ZenFocus Server running on http://localhost:${PORT}`);
  });
}

startServer();
