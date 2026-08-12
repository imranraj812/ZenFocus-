export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  isRtl?: boolean;
}

export const LANGUAGES: Language[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇬🇧" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", flag: "🇧🇩" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳" },
  { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷" },
  { code: "de", name: "German", nativeName: "Deutsch", flag: "🇩🇪" },
  { code: "it", name: "Italian", nativeName: "Italiano", flag: "🇮🇹" },
  { code: "ar", name: "Arabic", nativeName: "العربية", flag: "🇸🇦", isRtl: true },
  { code: "ko", name: "Korean", nativeName: "한국어", flag: "🇰🇷" },
  { code: "ja", name: "Japanese", nativeName: "日本語", flag: "🇯🇵" },
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸" },
];

export interface TranslationSchema {
  app_name: string;
  app_subtitle: string;
  streak_badge: string;
  
  // Navigation
  tab_home: string;
  tab_blocks: string;
  tab_modes: string;
  tab_buddy: string;
  tab_grow: string;
  
  // Home
  quick_focus: string;
  quick_focus_desc: string;
  screen_time_limit: string;
  used_percentage: string;
  screen_time_today: string;
  on_track_today: string;
  reels_shorts_blocked: string;
  phone_pickups: string;
  time_saved: string;
  zen_tree: string;
  health_status: string;
  zen_tree_desc: string;
  offline_mission: string;
  generate_task: string;
  
  // Blocks
  protection_shield: string;
  adult_blur_title: string;
  adult_blur_desc: string;
  active_protection: string;
  selective_in_app_locks: string;
  youtube_lock_title: string;
  youtube_lock_desc: string;
  simulate_shorts_block: string;
  facebook_lock_title: string;
  facebook_lock_desc: string;
  instagram_lock_title: string;
  instagram_lock_desc: string;
  full_app_blocker: string;
  tiktok_title: string;
  tiktok_desc: string;
  snapchat_title: string;
  snapchat_desc: string;
  add_custom_app: string;
  scroll_delay_title: string;
  scroll_delay_desc: string;
  preview_overlay_button: string;
  
  // Modes
  study_mode_title: string;
  pomodoro_duration: string;
  break_duration: string;
  custom_duration?: string;
  custom_focus_mins?: string;
  custom_break_mins?: string;
  yt_edu_mode_title?: string;
  yt_edu_mode_desc?: string;
  yt_edu_badge?: string;
  start_session: string;
  deep_work_title: string;
  duration: string;
  whitelisted_apps: string;
  bedtime_detox_title: string;
  start_time: string;
  end_time: string;
  keep_me_out_title: string;
  keep_me_out_desc: string;
  unskippable_lock: string;
  lock_now: string;
  
  // Buddy
  buddy_header_title: string;
  buddy_header_subtitle: string;
  buddy_greeting: string;
  pill_detox_tip: string;
  pill_want_to_scroll: string;
  pill_suggest_activity: string;
  pill_stop_addiction: string;
  ask_placeholder: string;
  
  // Grow
  zen_tree_level: string;
  weekly_streak: string;
  badges_unlocked: string;
  badge_first_day: string;
  badge_week_warrior: string;
  badge_night_owl: string;
  badge_reel_breaker: string;
  badge_deep_diver: string;
  badge_zen_master: string;
  unlocked: string;
  locked: string;
  lifetime_focus: string;
  total_focus_time: string;
  clean_days: string;
  blocks_triggered: string;
  monthly_report: string;
  export_desc: string;
  download_pdf: string;
  download_csv: string;

  // Screen Time Reminders
  daily_goal_reminders?: string;
  reminder_notifications?: string;
  reminder_notifications_desc?: string;
  reminder_threshold?: string;
  test_notification?: string;
  notification_sent?: string;
  approaching_limit_warning?: string;
  goal_reached?: string;
  tab_settings?: string;

  // Onboarding & Permissions
  onboarding_title?: string;
  onboarding_subtitle?: string;
  privacy_first_banner?: string;
  perm_accessibility_title?: string;
  perm_accessibility_tagline?: string;
  perm_usage_title?: string;
  perm_usage_tagline?: string;
  perm_overlay_title?: string;
  perm_overlay_tagline?: string;
  perm_system_alert_title?: string;
  perm_system_alert_tagline?: string;
  btn_enable_permission?: string;
  badge_permission_active?: string;
  btn_continue_app?: string;
  replay_onboarding?: string;
  enable_permission?: string;
  permission_granted?: string;
  get_started?: string;
}

export const TRANSLATIONS: Record<string, TranslationSchema> = {
  en: {
    app_name: "ZenFocus",
    app_subtitle: "Protect your attention",
    streak_badge: "🔥 7 Days Detox",
    
    tab_home: "Home",
    tab_blocks: "Blocks",
    tab_modes: "Modes",
    tab_buddy: "Buddy",
    tab_grow: "Grow",
    tab_settings: "Settings",
    
    quick_focus: "Quick Focus",
    quick_focus_desc: "Turn all active protection rules on or off",
    screen_time_limit: "/ 2h Limit",
    used_percentage: "88% used",
    screen_time_today: "Screen time today",
    on_track_today: "• On track today",
    reels_shorts_blocked: "Reels/Shorts Blocked",
    phone_pickups: "Phone Pickups",
    time_saved: "Time Saved",
    zen_tree: "Zen Tree",
    health_status: "68% Healthy",
    zen_tree_desc: "Your sprout is thriving. Stay focused for 20 more minutes.",
    offline_mission: "Offline mission",
    generate_task: "Generate a task",

    // Screen Time Reminders
    daily_goal_reminders: "Daily Screen Time Goal & Reminders",
    reminder_notifications: "Gentle Goal Reminders",
    reminder_notifications_desc: "Send local notifications when approaching your daily screen time limit",
    reminder_threshold: "Alert Threshold",
    test_notification: "Send Test Gentle Reminder",
    notification_sent: "Reminder notification triggered!",
    approaching_limit_warning: "Approaching Daily Screen Time Goal",
    goal_reached: "Daily Screen Time Goal Reached",
    
    protection_shield: "PROTECTION SHIELD",
    adult_blur_title: "Automatic Adult Content Blur",
    adult_blur_desc: "Detects and blurs explicit imagery across apps and the browser in real time.",
    active_protection: "Active Protection",
    selective_in_app_locks: "SELECTIVE IN-APP LOCKS",
    youtube_lock_title: "YouTube Selective Lock",
    youtube_lock_desc: "Allow Long Videos, Block YouTube Shorts",
    simulate_shorts_block: "Simulate Shorts Block",
    facebook_lock_title: "Facebook Selective Lock",
    facebook_lock_desc: "Allow Newsfeed, Block Facebook Reels",
    instagram_lock_title: "Instagram Selective Lock",
    instagram_lock_desc: "Allow Feed & DMs, Block Instagram Reels",
    full_app_blocker: "FULL APP BLOCKER",
    tiktok_title: "TikTok",
    tiktok_desc: "Complete block",
    snapchat_title: "Snapchat Spotlight",
    snapchat_desc: "Complete block",
    add_custom_app: "+ Add Custom App to Hard Block",
    scroll_delay_title: "SCROLL DELAY / BREATHING PAUSE",
    scroll_delay_desc: "Insert a mindful pause before a feed opens.",
    preview_overlay_button: "Preview Block Screen Overlay",
    
    study_mode_title: "Study Mode",
    pomodoro_duration: "Pomodoro duration",
    break_duration: "Break duration",
    custom_duration: "Custom Duration",
    custom_focus_mins: "Custom Focus (mins)",
    custom_break_mins: "Custom Break (mins)",
    yt_edu_mode_title: "🎓 Allow Educational YouTube",
    yt_edu_mode_desc: "Allow full video lectures & tutorials while strictly blocking YouTube Shorts, Home Feed recommendations, and Reels.",
    yt_edu_badge: "Educational YouTube Allowed",
    start_session: "Start session",
    deep_work_title: "Deep Work Mode",
    duration: "Duration",
    whitelisted_apps: "Whitelisted apps",
    bedtime_detox_title: "Bedtime Detox",
    start_time: "Start time",
    end_time: "End time",
    keep_me_out_title: "Keep Me Out (Hard Lock)",
    keep_me_out_desc: "Once started, this lock cannot be skipped or uninstalled.",
    unskippable_lock: "Unskippable lock",
    lock_now: "Lock now",
    
    buddy_header_title: "ZenBuddy",
    buddy_header_subtitle: "Your focus assistant",
    buddy_greeting: "Hey! I'm ZenBuddy. Tell me what your attention needs right now.",
    pill_detox_tip: "Give me a detox tip",
    pill_want_to_scroll: "I want to scroll right now",
    pill_suggest_activity: "Suggest an activity",
    pill_stop_addiction: "How to stop reels addiction",
    ask_placeholder: "Ask ZenBuddy anything...",
    
    zen_tree_level: "Level 4 - 68% Healthy",
    weekly_streak: "Weekly streak",
    badges_unlocked: "Badges unlocked",
    badge_first_day: "First Day",
    badge_week_warrior: "Week Warrior",
    badge_night_owl: "Night Owl Tamed",
    badge_reel_breaker: "Reel Breaker",
    badge_deep_diver: "Deep Diver",
    badge_zen_master: "Zen Master",
    unlocked: "Unlocked",
    locked: "Locked",
    lifetime_focus: "Lifetime focus",
    total_focus_time: "Total focus time",
    clean_days: "Clean days",
    blocks_triggered: "Blocks triggered",
    monthly_report: "Monthly report",
    export_desc: "Export screen time, blocks used and time saved.",
    download_pdf: "PDF",
    download_csv: "CSV",

    // Onboarding Permissions
    onboarding_title: "Welcome to ZenFocus",
    onboarding_subtitle: "Set up core permissions to enable AI focus shields and automatic distraction blocking.",
    privacy_first_banner: "Privacy First: We do not collect or upload any personal data.",
    perm_accessibility_title: "1. Accessibility Service",
    perm_accessibility_tagline: "Used strictly to block Shorts, Reels, and adult/casino ads.",
    perm_usage_title: "2. Usage Access Permission",
    perm_usage_tagline: "Used only to calculate your daily app screen time limits.",
    perm_system_alert_title: "3. Display Over Other Apps",
    perm_system_alert_tagline: "Used to display focus timer and block screen overlays.",
    btn_enable_permission: "Enable",
    badge_permission_active: "Active / Granted",
    btn_continue_app: "Get Started",
    replay_onboarding: "Replay First-Time Setup Flow",
  },
  bn: {
    app_name: "ZenFocus",
    app_subtitle: "আপনার মনোযোগ রক্ষা করুন",
    streak_badge: "🔥 ৭ দিন ডিটক্স",
    
    tab_home: "হোম",
    tab_blocks: "ব্লক",
    tab_modes: "মোড",
    tab_buddy: "বাডি",
    tab_grow: "গ্রো",
    
    quick_focus: "কুইক ফোকাস",
    quick_focus_desc: "সব সুরক্ষা নিয়ম চালু বা বন্ধ করুন",
    screen_time_limit: "/ ২ ঘণ্টা সীমা",
    used_percentage: "৮৮% ব্যবহৃত",
    screen_time_today: "আজকের স্ক্রিন টাইম",
    on_track_today: "• আজ ঠিক পথে",
    reels_shorts_blocked: "রিলস/শর্টস ব্লকড",
    phone_pickups: "ফোন তোলা",
    time_saved: "সময় সংরক্ষিত",
    zen_tree: "Zen Tree",
    health_status: "৬৮% সুস্থ",
    zen_tree_desc: "আপনার চারা গাছটি বেড়ে উঠছে। আরও ২০ মিনিট মনোযোগ ধরে রাখুন।",
    offline_mission: "অফলাইন মিশন",
    generate_task: "একটি কাজ তৈরি করুন",
    
    protection_shield: "সুরক্ষা শিল্ড",
    adult_blur_title: "অটোমেটিক অ্যাডাল্ট কনটент ব্লার",
    adult_blur_desc: "অ্যাপ এবং ব্রাউজারে আপত্তিকর ছবি বাস্তব সময়ে সনাক্ত এবং ব্লার করে।",
    active_protection: "সক্রিয় সুরক্ষা",
    selective_in_app_locks: "নির্বাচনী ইন-অ্যাপ লক",
    youtube_lock_title: "ইউটিউব সিলেক্টিভ লক",
    youtube_lock_desc: "বড় ভিডিও অনুমতি দিন, ইউটিউব শর্টস ব্লক করুন",
    simulate_shorts_block: "শর্টস ব্লক সিমুলেশন",
    facebook_lock_title: "ফেসবুক সিলেক্টিভ লক",
    facebook_lock_desc: "নিউজফিড অনুমতি দিন, ফেসবুক রিলস ব্লক করুন",
    instagram_lock_title: "ইনস্টাগ্রাম সিলেক্টিভ লক",
    instagram_lock_desc: "ফিড ও ডিএম অনুমতি দিন, ইনস্টাগ্রাম রিলস ব্লক করুন",
    full_app_blocker: "সম্পূর্ণ অ্যাপ ব্লকার",
    tiktok_title: "টিকটক",
    tiktok_desc: "সম্পূর্ণ ব্লক",
    snapchat_title: "স্পটলাইট স্ন্যাপচ্যাট",
    snapchat_desc: "সম্পূর্ণ ব্লক",
    add_custom_app: "+ কাস্টম অ্যাপ হার্ড ব্লকে যোগ করুন",
    scroll_delay_title: "স্ক্রোল বিলম্ব / মাইন্ডফুল বিরতি",
    scroll_delay_desc: "ফিড খোলার আগে একটি সচেতন বিরতি দিন।",
    preview_overlay_button: "ব্লক স্ক্রিন ওভারলে প্রিভিউ",
    
    study_mode_title: "স্টাডি মোড",
    pomodoro_duration: "পোমোডোরো সময়কাল",
    break_duration: "বিরতি সময়কাল",
    start_session: "সেশন শুরু করুন",
    deep_work_title: "ডিপ ওয়ার্ক মোড",
    duration: "সময়কাল",
    whitelisted_apps: "অনুমোদিত অ্যাপস",
    bedtime_detox_title: "বেডটাইম ডিটক্স",
    start_time: "শুরুর সময়",
    end_time: "শেষ সময়",
    keep_me_out_title: "কিপ মি আউট (হার্ড লক)",
    keep_me_out_desc: "একবার শুরু হলে, এই লকটি এড়ানো বা আনইনস্টল করা যাবে না।",
    unskippable_lock: "আনস্কিপেবল লক",
    lock_now: "এখনই লক করুন",
    
    buddy_header_title: "ZenBuddy",
    buddy_header_subtitle: "আপনার ফোকাস সহকারী",
    buddy_greeting: "হ্যালো! আমি ZenBuddy। এখন আপনার মনোযোগের জন্য কী প্রয়োজন তা বলুন।",
    pill_detox_tip: "আমাকে একটি ডিটক্স টিপ দিন",
    pill_want_to_scroll: "আমি এখনই স্ক্রোল করতে চাই",
    pill_suggest_activity: "একটি কর্মকাণ্ডের পরামর্শ দিন",
    pill_stop_addiction: "রিলস আসক্তি কীভাবে থামাব",
    ask_placeholder: "ZenBuddy কে যেকোনো প্রশ্ন করুন...",
    
    zen_tree_level: "লেভেল ৪ - ৬৮% সুস্থ",
    weekly_streak: "সাপ্তাহিক স্ট্রিক",
    badges_unlocked: "আনলক করা ব্যাজ",
    badge_first_day: "প্রথম দিন",
    badge_week_warrior: "উইক ওয়ারিয়র",
    badge_night_owl: "নাইট আউল ড্রেসড",
    badge_reel_breaker: "রিল ব্রেকার",
    badge_deep_diver: "ডিপ ডাইভার",
    badge_zen_master: "জেন মাস্টার",
    unlocked: "আনলকড",
    locked: "লকড",
    lifetime_focus: "লাইফটাইম ফোকাস",
    total_focus_time: "মোট ফোকাস সময়",
    clean_days: "ক্লিন দিনসমূহ",
    blocks_triggered: "ট্রিগার হওয়া ব্লক",
    monthly_report: "মাসিক রিপোর্ট",
    export_desc: "স্ক্রিন টাইম, ব্যবহৃত ব্লক এবং সংরক্ষিত সময় এক্সপোর্ট করুন।",
    download_pdf: "পিডিএফ",
    download_csv: "সিএসভি",
  },
  hi: {
    app_name: "ZenFocus",
    app_subtitle: "अपनी एकाग्रता की रक्षा करें",
    streak_badge: "🔥 7 दिन डिटॉक्स",
    
    tab_home: "होम",
    tab_blocks: "ब्लॉक",
    tab_modes: "मोड",
    tab_buddy: "बडी",
    tab_grow: "ग्रो",
    
    quick_focus: "क्विक फोकस",
    quick_focus_desc: "सभी सुरक्षा नियम चालू या बंद करें",
    screen_time_limit: "/ 2 घंटे की सीमा",
    used_percentage: "88% उपयोग किया गया",
    screen_time_today: "आज का स्क्रीन टाइम",
    on_track_today: "• आज सही मार्ग पर",
    reels_shorts_blocked: "रील्स/शॉर्ट्स ब्लॉक किए गए",
    phone_pickups: "फोन उठाया गया",
    time_saved: "बचाया गया समय",
    zen_tree: "Zen Tree",
    health_status: "68% स्वस्थ",
    zen_tree_desc: "आपका पौधा बढ़ रहा है। 20 मिनट और ध्यान केंद्रित रखें।",
    offline_mission: "ऑफलाइन मिशन",
    generate_task: "एक कार्य उत्पन्न करें",
    
    protection_shield: "सुरक्षा शील्ड",
    adult_blur_title: "ऑटोमैटिक अडल्ट कंटेंट ब्लर",
    adult_blur_desc: "ऐप्स और ब्राउज़र में स्पष्ट छवियों को रीयल-टाइम में धुंधला करता है।",
    active_protection: "सक्रिय सुरक्षा",
    selective_in_app_locks: "सिलेक्टिव इन-ऐप लॉक",
    youtube_lock_title: "यूट्यूब सिलेक्टिव लॉक",
    youtube_lock_desc: "लंबे वीडियो की अनुमति दें, यूट्यूब शॉर्ट्स ब्लॉक करें",
    simulate_shorts_block: "शॉर्ट्स ब्लॉक सिमुलेट करें",
    facebook_lock_title: "फेसबुक सिलेक्टिव लॉक",
    facebook_lock_desc: "न्यूजफीड की अनुमति दें, फेसबुक रील्स ब्लॉक करें",
    instagram_lock_title: "इंस्टाग्राम सिलेक्टिव लॉक",
    instagram_lock_desc: "फीड और डीएम की अनुमति दें, इंस्टाग्राम रील्स ब्लॉक करें",
    full_app_blocker: "फुल ऐप ब्लॉकर",
    tiktok_title: "टिकटॉक",
    tiktok_desc: "पूरा ब्लॉक",
    snapchat_title: "स्नैपचैट स्पॉटलाइट",
    snapchat_desc: "पूरा ब्लॉक",
    add_custom_app: "+ हार्ड ब्लॉक में कस्टम ऐप जोड़ें",
    scroll_delay_title: "स्क्रॉल देरी / माइंडफुल पॉज़",
    scroll_delay_desc: "फ़ीड खुलने से पहले एक सचेत विराम दें।",
    preview_overlay_button: "ब्लॉक स्क्रीन ओवरले पूर्वावलोकन",
    
    study_mode_title: "स्टडी मोड",
    pomodoro_duration: "पोमोडोरो अवधि",
    break_duration: "ब्रेक अवधि",
    start_session: "सत्र शुरू करें",
    deep_work_title: "डीप वर्क मोड",
    duration: "अवधि",
    whitelisted_apps: "स्वीकृत ऐप्स",
    bedtime_detox_title: "बेडटाइम डिटॉक्स",
    start_time: "प्रारंभ समय",
    end_time: "समाप्ति समय",
    keep_me_out_title: "कीप मी आउट (हार्ड लॉक)",
    keep_me_out_desc: "एक बार शुरू होने के बाद, इस लॉक को स्किप या अनइंस्टॉल नहीं किया जा सकता।",
    unskippable_lock: "अपरिवर्तनीय लॉक",
    lock_now: "अभी लॉक करें",
    
    buddy_header_title: "ZenBuddy",
    buddy_header_subtitle: "आपका फोकस सहायक",
    buddy_greeting: "नमस्ते! मैं ZenBuddy हूँ। मुझे बताएं कि आपके ध्यान को क्या चाहिए।",
    pill_detox_tip: "मुझे एक डिटॉक्स टिप दें",
    pill_want_to_scroll: "मैं अभी स्क्रॉल करना चाहता हूँ",
    pill_suggest_activity: "एक गतिविधि का सुझाव दें",
    pill_stop_addiction: "रील्स की लत कैसे रोकें",
    ask_placeholder: "ZenBuddy से कुछ भी पूछें...",
    
    zen_tree_level: "स्तर 4 - 68% स्वस्थ",
    weekly_streak: "साप्ताहिक स्ट्रिक",
    badges_unlocked: "अनलॉक किए गए बैज",
    badge_first_day: "पहला दिन",
    badge_week_warrior: "वीक वॉरियर",
    badge_night_owl: "नाइट आल टैम्ड",
    badge_reel_breaker: "रील ब्रेकर",
    badge_deep_diver: "डीप डाइवर",
    badge_zen_master: "ज़ेन मास्टर",
    unlocked: "अनलॉक किया गया",
    locked: "लॉक किया गया",
    lifetime_focus: "लाइफटाइम फोकस",
    total_focus_time: "कुल फोकस समय",
    clean_days: "क्लीन दिन",
    blocks_triggered: "ट्रिगर किए गए ब्लॉक",
    monthly_report: "मासिक रिपोर्ट",
    export_desc: "स्क्रीन टाइम, उपयोग किए गए ब्लॉक और बचाया गया समय एक्सपोर्ट करें।",
    download_pdf: "पीडीएफ",
    download_csv: "सीएसवी",
  },
  de: {
    app_name: "ZenFocus",
    app_subtitle: "Schütze deine Aufmerksamkeit",
    streak_badge: "🔥 7 Tage Detox",
    
    tab_home: "Start",
    tab_blocks: "Sperren",
    tab_modes: "Modi",
    tab_buddy: "Buddy",
    tab_grow: "Wachsen",
    
    quick_focus: "Schnellfokus",
    quick_focus_desc: "Alle Schutzregeln ein- oder ausschalten",
    screen_time_limit: "/ 2 Std. Limit",
    used_percentage: "88% genutzt",
    screen_time_today: "Bildschirmzeit heute",
    on_track_today: "• Heute auf Kurs",
    reels_shorts_blocked: "Reels/Shorts blockiert",
    phone_pickups: "Handy-Griffe",
    time_saved: "Zeit gespart",
    zen_tree: "Zen-Baum",
    health_status: "68% Gesund",
    zen_tree_desc: "Dein Spross gedeiht. Bleib noch 20 Minuten fokussiert.",
    offline_mission: "Offline-Mission",
    generate_task: "Aufgabe erzeugen",
    
    protection_shield: "SCHUTZSCHILD",
    adult_blur_title: "Automatische Unschärfe für Erwachseneninhalte",
    adult_blur_desc: "Erkennt und verwischt explizite Bilder in Apps und im Browser in Echtzeit.",
    active_protection: "Aktiver Schutz",
    selective_in_app_locks: "SELEKTIVE IN-APP-SPERREN",
    youtube_lock_title: "YouTube-Selektivsperre",
    youtube_lock_desc: "Lange Videos erlauben, YouTube Shorts sperren",
    simulate_shorts_block: "Shorts-Sperre simulieren",
    facebook_lock_title: "Facebook-Selektivsperre",
    facebook_lock_desc: "Newsfeed erlauben, Facebook Reels sperren",
    instagram_lock_title: "Instagram-Selektivsperre",
    instagram_lock_desc: "Feed & DMs erlauben, Instagram Reels sperren",
    full_app_blocker: "KOMPLETTE APP-SPERRE",
    tiktok_title: "TikTok",
    tiktok_desc: "Komplett sperren",
    snapchat_title: "Snapchat Spotlight",
    snapchat_desc: "Komplett sperren",
    add_custom_app: "+ Eigene App hart sperren",
    scroll_delay_title: "SCROLL-VERZÖGERUNG / ATEMPAUSE",
    scroll_delay_desc: "Füge eine achtsame Pause ein, bevor ein Feed öffnet.",
    preview_overlay_button: "Sperrbildschirm-Overlay testen",
    
    study_mode_title: "Lern-Modus",
    pomodoro_duration: "Pomodoro Dauer",
    break_duration: "Pause Dauer",
    start_session: "Sitzung starten",
    deep_work_title: "Deep Work Modus",
    duration: "Dauer",
    whitelisted_apps: "Erlaubte Apps",
    bedtime_detox_title: "Schlafenszeit Detox",
    start_time: "Startzeit",
    end_time: "Endzeit",
    keep_me_out_title: "Keep Me Out (Hartes Schloss)",
    keep_me_out_desc: "Einmal gestartet, kann diese Sperre nicht umgangen werden.",
    unskippable_lock: "Unaufhebbar",
    lock_now: "Jetzt sperren",
    
    buddy_header_title: "ZenBuddy",
    buddy_header_subtitle: "Dein Fokus-Assistent",
    buddy_greeting: "Hallo! Ich bin ZenBuddy. Sag mir, was deine Aufmerksamkeit braucht.",
    pill_detox_tip: "Gib mir einen Detox-Tipp",
    pill_want_to_scroll: "Ich möchte jetzt scrollen",
    pill_suggest_activity: "Schlage eine Aktivität vor",
    pill_stop_addiction: "Wie stoppe ich Reels-Sucht",
    ask_placeholder: "Frage ZenBuddy irgendetwas...",
    
    zen_tree_level: "Level 4 - 68% Gesund",
    weekly_streak: "Wöchentlicher Streak",
    badges_unlocked: "Freigeschaltete Abzeichen",
    badge_first_day: "Erster Tag",
    badge_week_warrior: "Wochen-Krieger",
    badge_night_owl: "Nachteule gezähmt",
    badge_reel_breaker: "Reel-Brecher",
    badge_deep_diver: "Tiefseetaucher",
    badge_zen_master: "Zen-Meister",
    unlocked: "Freigeschaltet",
    locked: "Gesperrt",
    lifetime_focus: "Lebenslanger Fokus",
    total_focus_time: "Gesamte Fokuszeit",
    clean_days: "Saubere Tage",
    blocks_triggered: "Ausgelöste Sperren",
    monthly_report: "Monatsbericht",
    export_desc: "Exportiere Bildschirmzeit, Sperren und gesparte Zeit.",
    download_pdf: "PDF",
    download_csv: "CSV",
  },
  fr: {
    app_name: "ZenFocus",
    app_subtitle: "Protégez votre attention",
    streak_badge: "🔥 7 Jours Détox",
    
    tab_home: "Accueil",
    tab_blocks: "Bloque",
    tab_modes: "Modes",
    tab_buddy: "Buddy",
    tab_grow: "Grandir",
    
    quick_focus: "Focus Rapide",
    quick_focus_desc: "Activer ou désactiver toutes les règles de protection",
    screen_time_limit: "/ Limite 2h",
    used_percentage: "88% utilisé",
    screen_time_today: "Temps d'écran aujourd'hui",
    on_track_today: "• Sur la bonne voie aujourd'hui",
    reels_shorts_blocked: "Reels/Shorts Bloqués",
    phone_pickups: "Prises en main",
    time_saved: "Temps Économisé",
    zen_tree: "Arbre Zen",
    health_status: "68% En Santé",
    zen_tree_desc: "Votre pousse s'épanouit. Restez concentré encore 20 minutes.",
    offline_mission: "Mission hors-ligne",
    generate_task: "Générer une tâche",
    
    protection_shield: "BOUCLIER DE PROTECTION",
    adult_blur_title: "Flou Automatique de Contenu Adulte",
    adult_blur_desc: "Détecte et floute les images explicites dans les applications et le navigateur.",
    active_protection: "Protection Active",
    selective_in_app_locks: "VERROUILLAGE SÉLECTIF D'APPS",
    youtube_lock_title: "Verrouillage Sélectif YouTube",
    youtube_lock_desc: "Autoriser vidéos longues, bloquer YouTube Shorts",
    simulate_shorts_block: "Simuler blocage Shorts",
    facebook_lock_title: "Verrouillage Sélectif Facebook",
    facebook_lock_desc: "Autoriser Fil d'actualité, bloquer Facebook Reels",
    instagram_lock_title: "Verrouillage Sélectif Instagram",
    instagram_lock_desc: "Autoriser Feed & DMs, bloquer Instagram Reels",
    full_app_blocker: "BLOCAGE COMPLET D'APPS",
    tiktok_title: "TikTok",
    tiktok_desc: "Blocage complet",
    snapchat_title: "Snapchat Spotlight",
    snapchat_desc: "Blocage complet",
    add_custom_app: "+ Ajouter une application personnalisée",
    scroll_delay_title: "DÉLAI DE DÉFILEMENT / PAUSE",
    scroll_delay_desc: "Insérez une pause consciente avant le défilement.",
    preview_overlay_button: "Aperçu de l'écran de blocage",
    
    study_mode_title: "Mode Étude",
    pomodoro_duration: "Durée Pomodoro",
    break_duration: "Durée Pause",
    start_session: "Démarrer session",
    deep_work_title: "Mode Travail Profond",
    duration: "Durée",
    whitelisted_apps: "Applications autorisées",
    bedtime_detox_title: "Détox du Coucher",
    start_time: "Heure de début",
    end_time: "Heure de fin",
    keep_me_out_title: "Verrouillage Strict (Hard Lock)",
    keep_me_out_desc: "Une fois démarré, ce verrouillage ne peut être annulé.",
    unskippable_lock: "Non contournable",
    lock_now: "Verrouiller maintenant",
    
    buddy_header_title: "ZenBuddy",
    buddy_header_subtitle: "Votre assistant de concentration",
    buddy_greeting: "Salut! Je suis ZenBuddy. Dites-moi ce dont votre attention a besoin.",
    pill_detox_tip: "Donne-moi un conseil détox",
    pill_want_to_scroll: "Je veux faire défiler maintenant",
    pill_suggest_activity: "Suggère une activité",
    pill_stop_addiction: "Comment stopper l'addiction aux reels",
    ask_placeholder: "Demandez n'importe quoi à ZenBuddy...",
    
    zen_tree_level: "Niveau 4 - 68% En Santé",
    weekly_streak: "Série hebdomadaire",
    badges_unlocked: "Badges débloqués",
    badge_first_day: "Premier Jour",
    badge_week_warrior: "Guerrier de la Semaine",
    badge_night_owl: "Oiseau de Nuit Apprivoisé",
    badge_reel_breaker: "Briseur de Reels",
    badge_deep_diver: "Plongeur Profond",
    badge_zen_master: "Maître Zen",
    unlocked: "Débloqué",
    locked: "Verrouillé",
    lifetime_focus: "Focus Cumulé",
    total_focus_time: "Temps total de focus",
    clean_days: "Jours sans distraction",
    blocks_triggered: "Blocages déclenchés",
    monthly_report: "Rapport Mensuel",
    export_desc: "Exporter le temps d'écran et le temps économisé.",
    download_pdf: "PDF",
    download_csv: "CSV",
  },
  it: {
    app_name: "ZenFocus",
    app_subtitle: "Proteggi la tua attenzione",
    streak_badge: "🔥 7 Giorni Detox",
    
    tab_home: "Home",
    tab_blocks: "Blocchi",
    tab_modes: "Modalità",
    tab_buddy: "Buddy",
    tab_grow: "Crescita",
    
    quick_focus: "Focus Rapido",
    quick_focus_desc: "Attiva o disattiva tutte le regole di protezione",
    screen_time_limit: "/ Limite 2h",
    used_percentage: "88% usato",
    screen_time_today: "Tempo di utilizzo oggi",
    on_track_today: "• In linea oggi",
    reels_shorts_blocked: "Reels/Shorts Bloccati",
    phone_pickups: "Sblocchi Telefono",
    time_saved: "Tempo Risparmiato",
    zen_tree: "Albero Zen",
    health_status: "68% In Salute",
    zen_tree_desc: "Il tuo germoglio sta crescendo. Rimani concentrato per altri 20 minuti.",
    offline_mission: "Missione offline",
    generate_task: "Genera una missione",
    
    protection_shield: "SCUDO DI PROTEZIONE",
    adult_blur_title: "Sfocatura Automatica Contenuti Adulti",
    adult_blur_desc: "Rileva e sfoca immagini esplicite nelle app e nel browser in tempo reale.",
    active_protection: "Protezione Attiva",
    selective_in_app_locks: "BLOCCHI SELETTIVI IN-APP",
    youtube_lock_title: "Blocco Selettivo YouTube",
    youtube_lock_desc: "Consenti video lunghi, blocca YouTube Shorts",
    simulate_shorts_block: "Simula blocco Shorts",
    facebook_lock_title: "Blocco Selettivo Facebook",
    facebook_lock_desc: "Consenti Newsfeed, blocca Facebook Reels",
    instagram_lock_title: "Blocco Selettivo Instagram",
    instagram_lock_desc: "Consenti Feed & DMs, blocca Instagram Reels",
    full_app_blocker: "BLOCCO COMPLETO APP",
    tiktok_title: "TikTok",
    tiktok_desc: "Blocco completo",
    snapchat_title: "Snapchat Spotlight",
    snapchat_desc: "Blocco completo",
    add_custom_app: "+ Aggiungi App Personalizzata",
    scroll_delay_title: "RITARDO SCROLL / PAUSA CONSAPEVOLE",
    scroll_delay_desc: "Inserisci una pausa consapevole prima di aprire un feed.",
    preview_overlay_button: "Anteprima Schermata di Blocco",
    
    study_mode_title: "Modalità Studio",
    pomodoro_duration: "Durata Pomodoro",
    break_duration: "Durata Pausa",
    start_session: "Avvia sessione",
    deep_work_title: "Modalità Lavoro Profondo",
    duration: "Durata",
    whitelisted_apps: "App consentite",
    bedtime_detox_title: "Detox Serale",
    start_time: "Ora inizio",
    end_time: "Ora fine",
    keep_me_out_title: "Blocco Forzato (Hard Lock)",
    keep_me_out_desc: "Una volta avviato, questo blocco non può essere ignorato.",
    unskippable_lock: "Insuperabile",
    lock_now: "Blocca ora",
    
    buddy_header_title: "ZenBuddy",
    buddy_header_subtitle: "Il tuo assistente di concentrazione",
    buddy_greeting: "Ciao! Sono ZenBuddy. Dimmi di cosa ha bisogno la tua attenzione.",
    pill_detox_tip: "Dammi un consiglio detox",
    pill_want_to_scroll: "Voglio fare scroll adesso",
    pill_suggest_activity: "Suggerisci un'attività",
    pill_stop_addiction: "Come fermare l'dipendenza da reels",
    ask_placeholder: "Chiedi qualsiasi cosa a ZenBuddy...",
    
    zen_tree_level: "Livello 4 - 68% In Salute",
    weekly_streak: "Serie settimanale",
    badges_unlocked: "Badge sbloccati",
    badge_first_day: "Primo Giorno",
    badge_week_warrior: "Guerriero della Settimana",
    badge_night_owl: "Gatto Notturno Domato",
    badge_reel_breaker: "Rompi Reels",
    badge_deep_diver: "Subacqueo Profondo",
    badge_zen_master: "Maestro Zen",
    unlocked: "Sbloccato",
    locked: "Bloccato",
    lifetime_focus: "Focus Totale",
    total_focus_time: "Tempo totale di focus",
    clean_days: "Giorni puliti",
    blocks_triggered: "Blocchi attivati",
    monthly_report: "Report Mensile",
    export_desc: "Esporta tempo di utilizzo e tempo risparmiato.",
    download_pdf: "PDF",
    download_csv: "CSV",
  },
  ar: {
    app_name: "ZenFocus",
    app_subtitle: "احمِ تركيزك واهتمامك",
    streak_badge: "🔥 ٧ أيام ديتوكس",
    
    tab_home: "الرئيسية",
    tab_blocks: "الحظر",
    tab_modes: "الأوضاع",
    tab_buddy: "المساعد",
    tab_grow: "النمو",
    
    quick_focus: "التركيز السريع",
    quick_focus_desc: "تشغيل أو إيقاف جميع قواعد الحماية",
    screen_time_limit: "/ حد ساعتين",
    used_percentage: "٨٨٪ مستخدم",
    screen_time_today: "وقت الشاشة اليوم",
    on_track_today: "• على المسار الصحيح اليوم",
    reels_shorts_blocked: "مقاطع حظر ريلز/شورتس",
    phone_pickups: "مرات التقاط الهاتف",
    time_saved: "الوقت الموفر",
    zen_tree: "Zen Tree",
    health_status: "٦٨٪ صحية",
    zen_tree_desc: "نبتتك تنمو بشكل ممتاز. استمر في التركيز لمدة ٢٠ دقيقة أخرى.",
    offline_mission: "مهمة أوفرلاين",
    generate_task: "توليد مهمة جديدة",
    
    protection_shield: "درع الحماية",
    adult_blur_title: "تمويه المحتوى المخصص للبالغين تلقائيًا",
    adult_blur_desc: "يكتشف ويموه الصور والصور الصريحة عبر التطبيقات والمصفح في الوقت الفعلي.",
    active_protection: "حماية نشطة",
    selective_in_app_locks: "قفل الخيارات داخل التطبيق",
    youtube_lock_title: "قفل يوتيوب الانتقائي",
    youtube_lock_desc: "السماح بالفيديوهات الطويلة وحظر شورتس",
    simulate_shorts_block: "محاكاة حظر شورتس",
    facebook_lock_title: "قفل فيسبوك الانتقائي",
    facebook_lock_desc: "السماح بالخلاصة وحظر ريلز",
    instagram_lock_title: "قفل إنستغرام الانتقائي",
    instagram_lock_desc: "السماح بالمنشورات والرسائل وحظر ريلز",
    full_app_blocker: "حظر التطبيق بالكامل",
    tiktok_title: "تيك توك",
    tiktok_desc: "حظر كامل",
    snapchat_title: "سناب شات سبوتلايت",
    snapchat_desc: "حظر كامل",
    add_custom_app: "+ إضافة تطبيق مخصص للحظر",
    scroll_delay_title: "تأخير التمرير / وقفة تنفس",
    scroll_delay_desc: "إدراج وقفة وعي قبل فتح الخلاصة.",
    preview_overlay_button: "معاينة شاشة الحظر",
    
    study_mode_title: "وضع الدراسة",
    pomodoro_duration: "مدة البومودورو",
    break_duration: "مدة الاستراحة",
    start_session: "بدء الجلسة",
    deep_work_title: "وضع العمل العميق",
    duration: "المدة",
    whitelisted_apps: "التطبيق المسموح به",
    bedtime_detox_title: "ديتوكس وقت النوم",
    start_time: "وقت البدء",
    end_time: "وقت الانتهاء",
    keep_me_out_title: "القفل الصارم (Keep Me Out)",
    keep_me_out_desc: "بمجرد البدء، لا يمكن إلغاء هذا القفل.",
    unskippable_lock: "غير قابل للتخطي",
    lock_now: "قفل الآن",
    
    buddy_header_title: "ZenBuddy",
    buddy_header_subtitle: "مساعد التركيز الخاص بك",
    buddy_greeting: "مرحبًا! أنا ZenBuddy. أخبرني بما يحتاجه تركيزك الآن.",
    pill_detox_tip: "أعطني نصيحة ديتوكس",
    pill_want_to_scroll: "أريد التصفح الآن",
    pill_suggest_activity: "اقترح عليّ نشاطًا",
    pill_stop_addiction: "كيف أوقف إدمان الريلز",
    ask_placeholder: "اسأل ZenBuddy أي شيء...",
    
    zen_tree_level: "المستوى ٤ - ٦٨٪ صحية",
    weekly_streak: "السلسلة الأسبوعية",
    badges_unlocked: "الشارات المفتوحة",
    badge_first_day: "اليوم الأول",
    badge_week_warrior: "محارب الأسبوع",
    badge_night_owl: "ترويض بومة الليل",
    badge_reel_breaker: "كاسر الريلز",
    badge_deep_diver: "غواص الأعماق",
    badge_zen_master: "معلم الزين",
    unlocked: "مفتوح",
    locked: "مغلق",
    lifetime_focus: "التركيز الإجمالي",
    total_focus_time: "إجمالي وقت التركيز",
    clean_days: "الأيام النظيفة",
    blocks_triggered: "مرات الحظر المفعّلة",
    monthly_report: "التقرير الشهري",
    export_desc: "تصدير وقت الشاشة والتوفير.",
    download_pdf: "PDF",
    download_csv: "CSV",
  },
  ko: {
    app_name: "ZenFocus",
    app_subtitle: "당신의 주의력을 보호하세요",
    streak_badge: "🔥 7일 디톡스",
    
    tab_home: "홈",
    tab_blocks: "차단",
    tab_modes: "모드",
    tab_buddy: "버디",
    tab_grow: "성장",
    
    quick_focus: "퀵 포커스",
    quick_focus_desc: "모든 보호 규칙 켜기/끄기",
    screen_time_limit: "/ 2시간 제한",
    used_percentage: "88% 사용됨",
    screen_time_today: "오늘의 스크린 타임",
    on_track_today: "• 오늘 목표 달성 중",
    reels_shorts_blocked: "릴스/쇼츠 차단됨",
    phone_pickups: "스마트폰 확인 횟수",
    time_saved: "절약된 시간",
    zen_tree: "Zen Tree",
    health_status: "68% 건강함",
    zen_tree_desc: "새싹이 잘 자라고 있습니다. 20분 더 집중하세요.",
    offline_mission: "오프라인 미션",
    generate_task: "미션 생성하기",
    
    protection_shield: "보호 쉴드",
    adult_blur_title: "성인 콘텐츠 자동 블러",
    adult_blur_desc: "앱과 브라우저에서 자극적인 이미지를 실시간으로 차단 및 블러 처리합니다.",
    active_protection: "활성 보호 중",
    selective_in_app_locks: "선택적 인앱 차단",
    youtube_lock_title: "유튜브 선택적 차단",
    youtube_lock_desc: "일반 동영상 허용, 유튜브 쇼츠 차단",
    simulate_shorts_block: "쇼츠 차단 시뮬레이션",
    facebook_lock_title: "페이스북 선택적 차단",
    facebook_lock_desc: "뉴스피드 허용, 페이스북 릴스 차단",
    instagram_lock_title: "인스타그램 선택적 차단",
    instagram_lock_desc: "피드 & DM 허용, 인스타그램 릴스 차단",
    full_app_blocker: "전체 앱 차단",
    tiktok_title: "틱톡",
    tiktok_desc: "완전 차단",
    snapchat_title: "스냅챗 스포트라이트",
    snapchat_desc: "완전 차단",
    add_custom_app: "+ 커스텀 앱 차단 추가",
    scroll_delay_title: "스크롤 지연 / 호흡 일시정지",
    scroll_delay_desc: "피드가 열리기 전 의식적인 일시정지를 삽입합니다.",
    preview_overlay_button: "차단 화면 오버레이 미리보기",
    
    study_mode_title: "스터디 모드",
    pomodoro_duration: "뽀모도로 시간",
    break_duration: "휴식 시간",
    start_session: "세션 시작",
    deep_work_title: "딥워크 모드",
    duration: "지속 시간",
    whitelisted_apps: "허용된 앱 목록",
    bedtime_detox_title: "취침 디톡스",
    start_time: "시작 시간",
    end_time: "종료 시간",
    keep_me_out_title: "하드 잠금 (Keep Me Out)",
    keep_me_out_desc: "시작되면 이 잠금은 건너뛰거나 삭제할 수 없습니다.",
    unskippable_lock: "해제 불가 잠금",
    lock_now: "지금 잠그기",
    
    buddy_header_title: "ZenBuddy",
    buddy_header_subtitle: "당신의 집중 어시스턴트",
    buddy_greeting: "안녕하세요! 저는 ZenBuddy입니다. 지금 무엇이 필요한지 알려주세요.",
    pill_detox_tip: "디톡스 팁 추천해줘",
    pill_want_to_scroll: "지금 쇼츠를 보고 싶어요",
    pill_suggest_activity: "대체 활동 추천해줘",
    pill_stop_addiction: "숏폼 중독 끊는 법",
    ask_placeholder: "ZenBuddy에게 무엇이든 물어보세요...",
    
    zen_tree_level: "레벨 4 - 68% 건강함",
    weekly_streak: "주간 연속 기록",
    badges_unlocked: "잠금 해제된 뱃지",
    badge_first_day: "첫 번째 날",
    badge_week_warrior: "주간 전사",
    badge_night_owl: "밤올빼미 길들이기",
    badge_reel_breaker: "릴스 브레이커",
    badge_deep_diver: "딥 다이버",
    badge_zen_master: "젠 마스터",
    unlocked: "해제됨",
    locked: "잠김",
    lifetime_focus: "누적 집중 리포트",
    total_focus_time: "총 집중 시간",
    clean_days: "클린 데이",
    blocks_triggered: "차단 실행 횟수",
    monthly_report: "월간 리포트",
    export_desc: "스크린 타임, 절약한 시간 데이터를 내보냅니다.",
    download_pdf: "PDF",
    download_csv: "CSV",
  },
  ja: {
    app_name: "ZenFocus",
    app_subtitle: "あなたの注意力を守ろう",
    streak_badge: "🔥 7日間デトックス",
    
    tab_home: "ホーム",
    tab_blocks: "ブロック",
    tab_modes: "モード",
    tab_buddy: "バディ",
    tab_grow: "成長",
    
    quick_focus: "クイック集中",
    quick_focus_desc: "すべての保護ルールを一括切り替え",
    screen_time_limit: "/ 2時間制限",
    used_percentage: "88% 使用中",
    screen_time_today: "本日のスクリーンタイム",
    on_track_today: "• 本日は順調です",
    reels_shorts_blocked: "ショート/リールブロック数",
    phone_pickups: "スマホ持ち上げ回数",
    time_saved: "節約された時間",
    zen_tree: "Zen Tree",
    health_status: "68% 健康",
    zen_tree_desc: "芽がすくすく育っています。あと20分間集中を続けましょう。",
    offline_mission: "オフラインミッション",
    generate_task: "タスクを生成する",
    
    protection_shield: "プロテクションシールド",
    adult_blur_title: "成人向けコンテンツ自動ぼかし",
    adult_blur_desc: "アプリやブラウザ内の不適切な画像をリアルタイムでぼかします。",
    active_protection: "保護アクティブ",
    selective_in_app_locks: "アプリ内機能選択ロック",
    youtube_lock_title: "YouTube選択ロック",
    youtube_lock_desc: "長尺動画を許可、YouTube Shortsをブロック",
    simulate_shorts_block: "Shortsブロックを体験",
    facebook_lock_title: "Facebook選択ロック",
    facebook_lock_desc: "ニュースフィードを許可、Reelsをブロック",
    instagram_lock_title: "Instagram選択ロック",
    instagram_lock_desc: "フィード＆DMを許可、Reelsをブロック",
    full_app_blocker: "完全アプリブロッカー",
    tiktok_title: "TikTok",
    tiktok_desc: "完全ブロック",
    snapchat_title: "Snapchat Spotlight",
    snapchat_desc: "完全ブロック",
    add_custom_app: "+ カスタムアプリをハードブロックに追加",
    scroll_delay_title: "スクロール遅延 / マインドフル休憩",
    scroll_delay_desc: "フィードが開く前にマインドフルな一時停止を挟みます。",
    preview_overlay_button: "ブロック画面プレビュー",
    
    study_mode_title: "学習モード",
    pomodoro_duration: "ポモドーロ時間",
    break_duration: "休憩時間",
    start_session: "セッション開始",
    deep_work_title: "ディープワークモード",
    duration: "時間",
    whitelisted_apps: "許可アプリ一覧",
    bedtime_detox_title: "就寝前デトックス",
    start_time: "開始時刻",
    end_time: "終了時刻",
    keep_me_out_title: "ハードロック (Keep Me Out)",
    keep_me_out_desc: "一度開始すると、途中で解除や削除はできません。",
    unskippable_lock: "解除不可ロック",
    lock_now: "今すぐロック",
    
    buddy_header_title: "ZenBuddy",
    buddy_header_subtitle: "あなたの集中アシスタント",
    buddy_greeting: "こんにちは！ZenBuddyです。今どのようなサポートが必要ですか？",
    pill_detox_tip: "デトックスのアドバイスをちょうだい",
    pill_want_to_scroll: "今すぐスクロールしたくなっちゃった",
    pill_suggest_activity: "代わりの行動を提案して",
    pill_stop_addiction: "ショート動画依存を止めるには",
    ask_placeholder: "ZenBuddyに何でも質問してください...",
    
    zen_tree_level: "レベル 4 - 68% 健康",
    weekly_streak: "週間ストリーク",
    badges_unlocked: "獲得したバッジ",
    badge_first_day: "初日達成",
    badge_week_warrior: "ウィークウォリアー",
    badge_night_owl: "夜ふかし克服",
    badge_reel_breaker: "リールブレイカー",
    badge_deep_diver: "ディープダイバー",
    badge_zen_master: "Zenマスター",
    unlocked: "獲得済み",
    locked: "未獲得",
    lifetime_focus: "通算フォーカス記録",
    total_focus_time: "総集中時間",
    clean_days: "クリーンな日数",
    blocks_triggered: "ブロック発動回数",
    monthly_report: "月間レポート",
    export_desc: "スクリーンタイムや節約時間のデータをエクスポート",
    download_pdf: "PDF",
    download_csv: "CSV",
  },
  es: {
    app_name: "ZenFocus",
    app_subtitle: "Protege tu atención",
    streak_badge: "🔥 7 Días Détox",
    
    tab_home: "Inicio",
    tab_blocks: "Bloqueos",
    tab_modes: "Modos",
    tab_buddy: "Amigo",
    tab_grow: "Crecer",
    
    quick_focus: "Enfoque Rápido",
    quick_focus_desc: "Activa o desactiva todas las reglas de protección",
    screen_time_limit: "/ Límite 2h",
    used_percentage: "88% usado",
    screen_time_today: "Tiempo de pantalla hoy",
    on_track_today: "• Vas por buen camino",
    reels_shorts_blocked: "Reels/Shorts Bloqueados",
    phone_pickups: "Desbloqueos de Teléfono",
    time_saved: "Tiempo Ahorrado",
    zen_tree: "Árbol Zen",
    health_status: "68% Saludable",
    zen_tree_desc: "Tu brote está prosperando. Mantén la concentración durante 20 minutos más.",
    offline_mission: "Misión fuera de línea",
    generate_task: "Generar una tarea",
    
    protection_shield: "ESCUDO DE PROTECCIÓN",
    adult_blur_title: "Desenfoque Automático de Contenido Adulto",
    adult_blur_desc: "Detecta y desenfoca imágenes explícitas en aplicaciones y navegador en tiempo real.",
    active_protection: "Protección Activa",
    selective_in_app_locks: "BLOQUEOS SELECTIVOS EN APPS",
    youtube_lock_title: "Bloqueo Selectivo de YouTube",
    youtube_lock_desc: "Permite videos largos, bloquea YouTube Shorts",
    simulate_shorts_block: "Simular bloqueo de Shorts",
    facebook_lock_title: "Bloqueo Selectivo de Facebook",
    facebook_lock_desc: "Permite el Feed, bloquea Facebook Reels",
    instagram_lock_title: "Bloqueo Selectivo de Instagram",
    instagram_lock_desc: "Permite Feed y DMs, bloquea Instagram Reels",
    full_app_blocker: "BLOQUEADOR COMPLETO DE APPS",
    tiktok_title: "TikTok",
    tiktok_desc: "Bloqueo completo",
    snapchat_title: "Snapchat Spotlight",
    snapchat_desc: "Bloqueo completo",
    add_custom_app: "+ Añadir App Personalizada a Bloqueo Duro",
    scroll_delay_title: "DEMORA DE SCROLL / PAUSA CONSCIENTE",
    scroll_delay_desc: "Inserta una pausa consciente antes de que se abra un feed.",
    preview_overlay_button: "Vista Previa de Pantalla de Bloqueo",
    
    study_mode_title: "Modo Estudio",
    pomodoro_duration: "Duración Pomodoro",
    break_duration: "Duración Descanso",
    start_session: "Iniciar sesión",
    deep_work_title: "Modo Trabajo Profundo",
    duration: "Duración",
    whitelisted_apps: "Aplicaciones permitidas",
    bedtime_detox_title: "Détox de Hora de Dormir",
    start_time: "Hora de inicio",
    end_time: "Hora de fin",
    keep_me_out_title: "Bloqueo Estricto (Keep Me Out)",
    keep_me_out_desc: "Una vez iniciado, este bloqueo no se puede saltar ni desinstalar.",
    unskippable_lock: "Ineludible",
    lock_now: "Bloquear ahora",
    
    buddy_header_title: "ZenBuddy",
    buddy_header_subtitle: "Tu asistente de enfoque",
    buddy_greeting: "¡Hola! Soy ZenBuddy. Dime qué necesita tu atención en este momento.",
    pill_detox_tip: "Dame un consejo détox",
    pill_want_to_scroll: "Quiero hacer scroll ahora mismo",
    pill_suggest_activity: "Sugiére me una actividad",
    pill_stop_addiction: "Cómo detener la adicción a los reels",
    ask_placeholder: "Pregunta lo que sea a ZenBuddy...",
    
    zen_tree_level: "Nivel 4 - 68% Saludable",
    weekly_streak: "Racha semanal",
    badges_unlocked: "Insignias desbloqueadas",
    badge_first_day: "Primer Día",
    badge_week_warrior: "Guerrero Semanal",
    badge_night_owl: "Búho Nocturno Domado",
    badge_reel_breaker: "Rompe Reels",
    badge_deep_diver: "Buceador Profundo",
    badge_zen_master: "Maestro Zen",
    unlocked: "Desbloqueado",
    locked: "Bloqueado",
    lifetime_focus: "Enfoque Total",
    total_focus_time: "Tiempo total de enfoque",
    clean_days: "Días limpios",
    blocks_triggered: "Bloqueos activados",
    monthly_report: "Informe Mensual",
    export_desc: "Exporta tiempo de pantalla y tiempo ahorrado.",
    download_pdf: "PDF",
    download_csv: "CSV",
  },
};
