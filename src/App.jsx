import React, { useState, useEffect, useMemo } from "react";
import {
  Menu,
  X,
  Globe,
  Search,
  Check,
  ArrowRight,
  Video,
  Film,
  Palette,
  Youtube,
  FileText,
  Sparkles,
  Languages,
  Mail,
  Phone,
  Linkedin,
  MapPin,
  ExternalLink,
  Code2,
  Cpu,
  Layers,
  Send,
  CheckCircle2,
  Award,
  Briefcase,
  Users,
  Clock,
} from "lucide-react";

// Native Instant Translations (EN, OM, AM)
const TRANSLATIONS = {
  en: {
    dir: "ltr",
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      portfolio: "Portfolio",
      skills: "Skills",
      contact: "Contact",
      hire: "Hire Me",
    },
    hero: {
      badge: "Available for Global Projects",
      titleStart: "Smart Technology.",
      titleAccent: "Smarter Future.",
      subtitle:
        "I'm Yomiyu Wakgari — a multidisciplinary digital creator specializing in high-impact video editing, animation, branding, AI prompt engineering, and multilingual translation.",
      ctaPrimary: "Explore Portfolio",
      ctaSecondary: "Get in Touch",
      role: "Founder & Creative Director",
    },
    stats: {
      projects: "Projects Completed",
      clients: "Happy Clients",
      languages: "Languages Supported",
      experience: "Years Experience",
    },
    about: {
      tag: "About Me",
      title: "Turning Ideas Into Digital Excellence",
      p1: "YOMIYU is an international-standard creative digital studio founded by Yomiyu Wakgari in Ethiopia. I combine creative storytelling, modern AI workflows, and technical precision to help brands, YouTubers, and organizations stand out globally.",
      p2: "Whether you need scroll-stopping thumbnails, engaging animations, executive CVs, or accurate Afaan Oromo–Amharic–English translations, every project is crafted for measurable impact.",
      highlights: [
        "Fast turnaround & reliable communication",
        "SEO & high-CTR focused creative assets",
        "Seamless English, Afaan Oromo & Amharic fluency",
        "Modern AI-assisted production workflows",
      ],
    },
    services: {
      tag: "Services",
      title: "Digital Services Tailored for Growth",
      items: [
        {
          title: "Video Editing",
          desc: "Cinematic cuts, motion graphics, sound design, and high-retention pacing for YouTube, TikTok, Reels, and brand promos.",
        },
        {
          title: "Animation Video Creation",
          desc: "Engaging 2D/3D explainers, AI-powered animated skits, educational visuals, and awareness campaigns.",
        },
        {
          title: "Logo and Graphic Design",
          desc: "Memorable brand identities, logos, 2048x1152 YouTube banners, posters, and social media visual kits.",
        },
        {
          title: "YouTube Thumbnail Design",
          desc: "Psychology-backed, high-CTR custom thumbnails engineered to grab attention and boost video views.",
        },
        {
          title: "Professional CV Writing",
          desc: "ATS-friendly resumes, cover letters, and LinkedIn profiles tailored to land international interviews.",
        },
        {
          title: "AI Prompt Writing",
          desc: "Structured prompts for image generation, video scripting, automation, and business productivity workflows.",
        },
        {
          title: "Afaan Oromo–Amharic–English Translation",
          desc: "Accurate, culturally nuanced translation, subtitling, and localization across all three languages.",
        },
      ],
    },
    portfolio: {
      tag: "Portfolio",
      title: "Selected Creative Work",
      all: "All",
      video: "Video & Animation",
      design: "Branding & Design",
      ai: "AI & Translation",
      viewProject: "View Details",
    },
    skills: {
      tag: "Skills & Tools",
      title: "Technology & Creative Stack",
    },
    contact: {
      tag: "Contact",
      title: "Let's Build Something Smarter",
      subtitle:
        "Ready to elevate your brand or launch your next digital project? Reach out directly or send a message below.",
      nameLabel: "Full Name",
      emailLabel: "Email Address",
      serviceLabel: "Service Needed",
      messageLabel: "Project Details",
      sendBtn: "Send Message",
      sending: "Sending...",
      success: "Thank you! Your message has been sent to Yomiyu.",
    },
    footer: {
      rights: "All rights reserved.",
      slogan: "Smart Technology. Smarter Future.",
    },
  },
  om: {
    dir: "ltr",
    nav: {
      home: "Mana",
      about: "Waa'ee Koo",
      services: "Tajaajiloota",
      portfolio: "Hojiiwwan",
      skills: "Dandeettii",
      contact: "Quunnamtii",
      hire: "Na Qacari",
    },
    hero: {
      badge: "Piroojektoota Addunyaaf Qophaa'aa",
      titleStart: "Teeknooloojii Qaro.",
      titleAccent: "Egeree Caalu.",
      subtitle:
        "Ani Yoomiyuu Waaqgarii — ogeessa kalaqa dijitaalaa kan gulaallii viidiyoo, animeeshinii, dizaayinii loogoo, AI prompt fi hiikkaa afaanii irratti hojjetudha.",
      ctaPrimary: "Hojiiwwan Ilaali",
      ctaSecondary: "Na Quunnami",
      role: "Hundeessaa fi Daarektara Kalaqaa",
    },
    stats: {
      projects: "Piroojektoota Xumuraman",
      clients: "Maamiltoota Gammadan",
      languages: "Afaanota Deeggeraman",
      experience: "Muuxannoo Waggaa",
    },
    about: {
      tag: "Waa'ee Koo",
      title: "Yaada Gara Hojii Dijitaalaatti Jijjiiruu",
      p1: "YOMIYU istuudiyoo kalaqa dijitaalaa sadarkaa addunyaa kan Yoomiyuu Waaqgariitiin Itoophiyaa keessatti hundeeffamedha. Seenessa kalaqaa, teeknooloojii AI ammayyaa fi qulqullina olaanaa walitti fiduun dhaabbilee fi uummatootaaf tajaajila kennina.",
      p2: "Tumbneelii YouTube ija harkisu, animeeshinii hawwataa, CV profeeshiinaalaa yookaan hiikkaa Afaan Oromoo–Amaariffaa–Ingiliffaa sirrii barbaaddus, hojiin hundi bu'aa olaanaaf qophaa'a.",
      highlights: [
        "Yeroo gabaabaa keessatti qulqullinaan xumuruu",
        "SEO fi CTR olaanaaf kan qophaa'an",
        "Dandeettii Afaan Oromoo, Amaariffaa fi Ingiliffaa",
        "Adeemsa hojii AI ammayyaatiin deeggerame",
      ],
    },
    services: {
      tag: "Tajaajiloota",
      title: "Tajaajiloota Dijitaalaa Guddinaaf",
      items: [
        {
          title: "Gulaallii Viidiyoo",
          desc: "Gulaallii qulqullina olaanaa YouTube, TikTok, Reels fi beeksisoota dhaabbataaf.",
        },
        {
          title: "Hojii Viidiyoo Animeeshinii",
          desc: "Viidiyoo ibsaa 2D/3D, animeeshinii AI, barnootaa fi duula hubannoo uumuu.",
        },
        {
          title: "Dizaayinii Loogoo fi Giraafiksii",
          desc: "Eenyummaa barandii, loogoo, baanarii YouTube 2048x1152, poostara fi dizaayinii miidiyaa hawaasaa.",
        },
        {
          title: "Dizaayinii Tumbneelii YouTube",
          desc: "Tumbneelii ija namaa harkisu fi lakkoofsa daawwattootaa guddisu.",
        },
        {
          title: "Barreessa CV Profeeshiinaalaa",
          desc: "CV ATS-friendly ta'e, xalayaa gaaffii hojii fi LinkedIn sadarkaa addunyaa.",
        },
        {
          title: "Barreessa AI Prompt",
          desc: "Promptoota suuraa, viidiyoo, iskiriipitii fi hojiiwwan otomeshinii salphisan.",
        },
        {
          title: "Hiikkaa Afaan Oromoo–Amaariffaa–Ingiliffaa",
          desc: "Hiikkaa sirrii fi aadaa eeggate, subtitle fi lokalayizeeshinii afaanota sadaniin.",
        },
      ],
    },
    portfolio: {
      tag: "Hojiiwwan",
      title: "Hojiiwwan Kalaqaa Filataman",
      all: "Hunda",
      video: "Viidiyoo fi Animeeshinii",
      design: "Dizaayinii fi Loogoo",
      ai: "AI fi Hiikkaa",
      viewProject: "Bal'inaan Ilaali",
    },
    skills: {
      tag: "Dandeettii fi Meeshaalee",
      title: "Teeknooloojii fi Meeshaalee Kalaqaa",
    },
    contact: {
      tag: "Quunnamtii",
      title: "Waliin Hojii Gaarii Haa Uumnu",
      subtitle:
        "Barandii kee guddisuuf qophooftee? Kallattiin na quunnami yookaan ergaa naaf ergi.",
      nameLabel: "Maqaa Guutuu",
      emailLabel: "Teessoo Imeelii",
      serviceLabel: "Tajaajila Barbaaddu",
      messageLabel: "Ibsa Piroojektii",
      sendBtn: "Ergaa Ergi",
      sending: "Ergaa jira...",
      success: "Galatoomi! Ergaan kee Yoomiyuuf ergameera.",
    },
    footer: {
      rights: "Mirgi hundi seeraan kan eegamedha.",
      slogan: "Teeknooloojii Qaro. Egeree Caalu.",
    },
  },
  am: {
    dir: "ltr",
    nav: {
      home: "መነሻ",
      about: "ስለ እኔ",
      services: "አገልግሎቶች",
      portfolio: "ስራዎች",
      skills: "ክህሎቶች",
      contact: "ያግኙን",
      hire: "ይቅጠሩኝ",
    },
    hero: {
      badge: "ለዓለም አቀፍ ፕሮጀክቶች ዝግጁ",
      titleStart: "ብልህ ቴክኖሎጂ።",
      titleAccent: "የተሻለ ነገ።",
      subtitle:
        "እኔ ዮሚዩ ዋቅጋሪ ነኝ — በቪዲዮ ኤዲቲንግ፣ አኒሜሽን፣ ግራፊክ ዲዛይን፣ AI ፕሮምፕት እና የቋንቋ ትርጉም ላይ የምሰራ የዲጂታል ፈጠራ ባለሙያ።",
      ctaPrimary: "ስራዎችን ይመልከቱ",
      ctaSecondary: "ያግኙኝ",
      role: "መስራች እና የፈጠራ ዳይሬክተር",
    },
    stats: {
      projects: "የተጠናቀቁ ፕሮጀክቶች",
      clients: "ደስተኛ ደንበኞች",
      languages: "የሚደገፉ ቋንቋዎች",
      experience: "የስራ ልምድ ዓመታት",
    },
    about: {
      tag: "ስለ እኔ",
      title: "ሀሳቦችን ወደ ዲጂታል ልቀት መቀየር",
      p1: "YOMIYU በዮሚዩ ዋቅጋሪ በኢትዮጵያ የተመሰረተ ዓለም አቀፍ ደረጃውን የጠበቀ የፈጠራ ዲጂታል ስቱዲዮ ነው።",
      p2: "ማራኪ የዩቲዩብ ተምብኔል፣ አኒሜሽን፣ ፕሮፌሽናል ሲቪ ወይም ትክክለኛ የአፋን ኦሮሞ–አማርኛ–እንግሊዝኛ ትርጉም ቢፈልጉ ሁሉም በጥራት ይሰራሉ።",
      highlights: [
        "ፈጣን እና አስተማማኝ አገልግሎት",
        "ለSEO እና ከፍተኛ እይታ የተዘጋጁ ስራዎች",
        "የአፋን ኦሮሞ፣ አማርኛ እና እንግሊዝኛ ብቃት",
        "ዘመናዊ በAI የታገዘ የስራ ሂደት",
      ],
    },
    services: {
      tag: "አገልግሎቶች",
      title: "ለእድገት የተዘጋጁ ዲጂታል አገልግሎቶች",
      items: [
        {
          title: "ቪዲዮ ኤዲቲንግ",
          desc: "ለዩቲዩብ፣ ቲክቶክ፣ ሪልስ እና ማስታወቂያዎች ጥራት ያለው ቪዲዮ ኤዲቲንግ።",
        },
        {
          title: "አኒሜሽን ቪዲዮ ስራ",
          desc: "2D/3D ገላጭ ቪዲዮዎች፣ በAI የተሰሩ አኒሜሽኖች እና የግንዛቤ ዘመቻዎች።",
        },
        {
          title: "ሎጎ እና ግራፊክ ዲዛይን",
          desc: "ብራንድ ሎጎ፣ የዩቲዩብ ባነር 2048x1152፣ ፖስተሮች እና የማህበራዊ ሚዲያ ዲዛይኖች።",
        },
        {
          title: "የዩቲዩብ ተምብኔል ዲዛይን",
          desc: "እይታን የሚስቡ እና የቪዲዮ ተመልካቾችን የሚጨምሩ ተምብኔሎች።",
        },
        {
          title: "ፕሮፌሽናል ሲቪ ጽሁፍ",
          desc: "ዓለም አቀፍ ደረጃውን የጠበቀ ATS-friendly ሲቪ እና ሊንክድኢን መገለጫ።",
        },
        {
          title: "AI ፕሮምፕት ጽሁፍ",
          desc: "ለምስል፣ ቪዲዮ፣ ስክሪፕት እና ስራዎችን ለማቀላጠፍ የተዋቀሩ ፕሮምፕቶች።",
        },
        {
          title: "አፋን ኦሮሞ–አማርኛ–እንግሊዝኛ ትርጉም",
          desc: "ትክክለኛ እና ባህልን የጠበቀ ትርጉም እና ሰብታይትል በሶስቱም ቋንቋዎች።",
        },
      ],
    },
    portfolio: {
      tag: "ስራዎች",
      title: "የተመረጡ የፈጠራ ስራዎች",
      all: "ሁሉም",
      video: "ቪዲዮ እና አኒሜሽን",
      design: "ዲዛይን እና ሎጎ",
      ai: "AI እና ትርጉም",
      viewProject: "ዝርዝር ይመልከቱ",
    },
    skills: {
      tag: "ክህሎቶች እና መሳሪያዎች",
      title: "ቴክኖሎጂ እና የፈጠራ መሳሪያዎች",
    },
    contact: {
      tag: "ያግኙን",
      title: "አብረን ብልህ ስራ እንስራ",
      subtitle: "ብራንድዎን ለማሳደግ ዝግጁ ነዎት? በቀጥታ ያግኙኝ ወይም መልእክት ይላኩ።",
      nameLabel: "ሙሉ ስም",
      emailLabel: "ኢሜይል",
      serviceLabel: "የሚፈልጉት አገልግሎት",
      messageLabel: "የፕሮጀክት ዝርዝር",
      sendBtn: "መልእክት ላክ",
      sending: "በመላክ ላይ...",
      success: "አመሰግናለሁ! መልእክትዎ ለዮሚዩ ተልኳል።",
    },
    footer: {
      rights: "መብቱ በህግ የተጠበቀ ነው።",
      slogan: "ብልህ ቴክኖሎጂ። የተሻለ ነገ።",
    },
  },
};

// 100+ World Languages Directory
const WORLD_LANGUAGES = [
  { code: "en", name: "English", native: "English", flag: "🇬🇧", rtl: false },
  { code: "om", name: "Afaan Oromo", native: "Afaan Oromoo", flag: "🇪🇹", rtl: false },
  { code: "am", name: "Amharic", native: "አማርኛ", flag: "🇪🇹", rtl: false },
  { code: "ar", name: "Arabic", native: "العربية", flag: "🇸🇦", rtl: true },
  { code: "fr", name: "French", native: "Français", flag: "🇫🇷", rtl: false },
  { code: "es", name: "Spanish", native: "Español", flag: "🇪🇸", rtl: false },
  { code: "de", name: "German", native: "Deutsch", flag: "🇩🇪", rtl: false },
  { code: "pt", name: "Portuguese", native: "Português", flag: "🇧🇷", rtl: false },
  { code: "zh-CN", name: "Chinese (Simplified)", native: "简体中文", flag: "🇨🇳", rtl: false },
  { code: "zh-TW", name: "Chinese (Traditional)", native: "繁體中文", flag: "🇹🇼", rtl: false },
  { code: "ja", name: "Japanese", native: "日本語", flag: "🇯🇵", rtl: false },
  { code: "ko", name: "Korean", native: "한국어", flag: "🇰🇷", rtl: false },
  { code: "hi", name: "Hindi", native: "हिन्दी", flag: "🇮🇳", rtl: false },
  { code: "ru", name: "Russian", native: "Русский", flag: "🇷🇺", rtl: false },
  { code: "it", name: "Italian", native: "Italiano", flag: "🇮🇹", rtl: false },
  { code: "tr", name: "Turkish", native: "Türkçe", flag: "🇹🇷", rtl: false },
  { code: "sw", name: "Swahili", native: "Kiswahili", flag: "🇰🇪", rtl: false },
  { code: "ti", name: "Tigrinya", native: "ትግርኛ", flag: "🇪🇷", rtl: false },
  { code: "so", name: "Somali", native: "Soomaali", flag: "🇸🇴", rtl: false },
  { code: "nl", name: "Dutch", native: "Nederlands", flag: "🇳🇱", rtl: false },
  { code: "pl", name: "Polish", native: "Polski", flag: "🇵🇱", rtl: false },
  { code: "uk", name: "Ukrainian", native: "Українська", flag: "🇺🇦", rtl: false },
  { code: "vi", name: "Vietnamese", native: "Tiếng Việt", flag: "🇻🇳", rtl: false },
  { code: "th", name: "Thai", native: "ไทย", flag: "🇹🇭", rtl: false },
  { code: "id", name: "Indonesian", native: "Bahasa Indonesia", flag: "🇮🇩", rtl: false },
  { code: "ms", name: "Malay", native: "Bahasa Melayu", flag: "🇲🇾", rtl: false },
  { code: "tl", name: "Filipino", native: "Tagalog", flag: "🇵🇭", rtl: false },
  { code: "ur", name: "Urdu", native: "اردو", flag: "🇵🇰", rtl: true },
  { code: "fa", name: "Persian", native: "فارسی", flag: "🇮🇷", rtl: true },
  { code: "he", name: "Hebrew", native: "עברית", flag: "🇮🇱", rtl: true },
  { code: "bn", name: "Bengali", native: "বাংলা", flag: "🇧🇩", rtl: false },
  { code: "pa", name: "Punjabi", native: "ਪੰਜਾਬੀ", flag: "🇮🇳", rtl: false },
  { code: "ta", name: "Tamil", native: "தமிழ்", flag: "🇮🇳", rtl: false },
  { code: "te", name: "Telugu", native: "తెలుగు", flag: "🇮🇳", rtl: false },
  { code: "ml", name: "Malayalam", native: "മലയാളം", flag: "🇮🇳", rtl: false },
  { code: "mr", name: "Marathi", native: "मराठी", flag: "🇮🇳", rtl: false },
  { code: "gu", name: "Gujarati", native: "ગુજરાતી", flag: "🇮🇳", rtl: false },
  { code: "kn", name: "Kannada", native: "ಕನ್ನಡ", flag: "🇮🇳", rtl: false },
  { code: "ne", name: "Nepali", native: "नेपाली", flag: "🇳🇵", rtl: false },
  { code: "si", name: "Sinhala", native: "සිංහල", flag: "🇱🇰", rtl: false },
  { code: "my", name: "Burmese", native: "မြန်မာ", flag: "🇲🇲", rtl: false },
  { code: "km", name: "Khmer", native: "ខ្មែរ", flag: "🇰🇭", rtl: false },
  { code: "lo", name: "Lao", native: "ລາວ", flag: "🇱🇦", rtl: false },
  { code: "sv", name: "Swedish", native: "Svenska", flag: "🇸🇪", rtl: false },
  { code: "no", name: "Norwegian", native: "Norsk", flag: "🇳🇴", rtl: false },
  { code: "da", name: "Danish", native: "Dansk", flag: "🇩🇰", rtl: false },
  { code: "fi", name: "Finnish", native: "Suomi", flag: "🇫🇮", rtl: false },
  { code: "el", name: "Greek", native: "Ελληνικά", flag: "🇬🇷", rtl: false },
  { code: "cs", name: "Czech", native: "Čeština", flag: "🇨🇿", rtl: false },
  { code: "ro", name: "Romanian", native: "Română", flag: "🇷🇴", rtl: false },
  { code: "hu", name: "Hungarian", native: "Magyar", flag: "🇭🇺", rtl: false },
  { code: "bg", name: "Bulgarian", native: "Български", flag: "🇧🇬", rtl: false },
  { code: "sr", name: "Serbian", native: "Српски", flag: "🇷🇸", rtl: false },
  { code: "hr", name: "Croatian", native: "Hrvatski", flag: "🇭🇷", rtl: false },
  { code: "sk", name: "Slovak", native: "Slovenčina", flag: "🇸🇰", rtl: false },
  { code: "sl", name: "Slovenian", native: "Slovenščina", flag: "🇸🇮", rtl: false },
  { code: "et", name: "Estonian", native: "Eesti", flag: "🇪🇪", rtl: false },
  { code: "lv", name: "Latvian", native: "Latviešu", flag: "🇱🇻", rtl: false },
  { code: "lt", name: "Lithuanian", native: "Lietuvių", flag: "🇱🇹", rtl: false },
  { code: "ca", name: "Catalan", native: "Català", flag: "🇪🇸", rtl: false },
  { code: "af", name: "Afrikaans", native: "Afrikaans", flag: "🇿🇦", rtl: false },
  { code: "zu", name: "Zulu", native: "isiZulu", flag: "🇿🇦", rtl: false },
  { code: "xh", name: "Xhosa", native: "isiXhosa", flag: "🇿🇦", rtl: false },
  { code: "ha", name: "Hausa", native: "Hausa", flag: "🇳🇬", rtl: false },
  { code: "yo", name: "Yoruba", native: "Yorùbá", flag: "🇳🇬", rtl: false },
  { code: "ig", name: "Igbo", native: "Igbo", flag: "🇳🇬", rtl: false },
  { code: "rw", name: "Kinyarwanda", native: "Ikinyarwanda", flag: "🇷🇼", rtl: false },
  { code: "sn", name: "Shona", native: "chiShona", flag: "🇿🇼", rtl: false },
  { code: "mg", name: "Malagasy", native: "Malagasy", flag: "🇲🇬", rtl: false },
  { code: "az", name: "Azerbaijani", native: "Azərbaycan", flag: "🇦🇿", rtl: false },
  { code: "uz", name: "Uzbek", native: "Oʻzbek", flag: "🇺🇿", rtl: false },
  { code: "kk", name: "Kazakh", native: "Қазақ", flag: "🇰🇿", rtl: false },
  { code: "ka", name: "Georgian", native: "ქართული", flag: "🇬🇪", rtl: false },
  { code: "hy", name: "Armenian", native: "Հայերեն", flag: "🇦🇲", rtl: false },
  { code: "ps", name: "Pashto", native: "پښتو", flag: "🇦🇫", rtl: true },
  { code: "ku", name: "Kurdish", native: "Kurdî", flag: "🌍", rtl: true },
  { code: "sq", name: "Albanian", native: "Shqip", flag: "🇦🇱", rtl: false },
  { code: "mk", name: "Macedonian", native: "Македонски", flag: "🇲🇰", rtl: false },
  { code: "bs", name: "Bosnian", native: "Bosanski", flag: "🇧🇦", rtl: false },
  { code: "is", name: "Icelandic", native: "Íslenska", flag: "🇮🇸", rtl: false },
  { code: "ga", name: "Irish", native: "Gaeilge", flag: "🇮🇪", rtl: false },
  { code: "cy", name: "Welsh", native: "Cymraeg", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", rtl: false },
  { code: "eu", name: "Basque", native: "Euskara", flag: "🇪🇸", rtl: false },
  { code: "gl", name: "Galician", native: "Galego", flag: "🇪🇸", rtl: false },
  { code: "mt", name: "Maltese", native: "Malti", flag: "🇲🇹", rtl: false },
  { code: "mn", name: "Mongolian", native: "Монгол", flag: "🇲🇳", rtl: false },
  { code: "ht", name: "Haitian Creole", native: "Kreyòl", flag: "🇭🇹", rtl: false },
  { code: "la", name: "Latin", native: "Latina", flag: "🌍", rtl: false },
  { code: "eo", name: "Esperanto", native: "Esperanto", flag: "🌍", rtl: false },
];

const PORTFOLIO_ITEMS = [
  {
    id: 1,
    category: "video",
    title: "PSEA Safeguarding Awareness Campaign",
    tag: "Animation & Editing",
    gradient: "from-emerald-500/30 via-cyan-500/20 to-blue-600/30",
    desc: "60-second vertical 9:16 humanitarian safeguarding video with motion graphics, multilingual captions, and helpline reporting visuals.",
  },
  {
    id: 2,
    category: "design",
    title: "GoalRush 430 & Anemos Brand Kits",
    tag: "Logo & YouTube Banner",
    gradient: "from-blue-600/30 via-indigo-500/20 to-emerald-500/30",
    desc: "Complete channel branding including custom vector logos, 2048x1152 YouTube banners, and cohesive thumbnail systems.",
  },
  {
    id: 3,
    category: "design",
    title: "High-CTR YouTube Thumbnail Pack",
    tag: "Thumbnail Design",
    gradient: "from-teal-500/30 via-blue-500/20 to-sky-600/30",
    desc: "Psychology-driven thumbnail designs crafted for dark psychology, tech reviews, and football commentary channels.",
  },
  {
    id: 4,
    category: "ai",
    title: "AI Storyboard & Prompt Engineering Kit",
    tag: "AI Prompts",
    gradient: "from-emerald-600/30 via-blue-600/20 to-purple-500/30",
    desc: "Structured multi-scene prompts for 4K AI-generated educational trivia, animated comedy skits, and commercial visuals.",
  },
  {
    id: 5,
    category: "video",
    title: "YouTube Automation Channel Launch",
    tag: "Video Production",
    gradient: "from-cyan-500/30 via-emerald-500/20 to-blue-700/30",
    desc: "End-to-end production pipeline: scripting, voiceover pacing, retention editing, SEO metadata, and publishing.",
  },
  {
    id: 6,
    category: "ai",
    title: "Trilingual Localization Suite",
    tag: "OM · AM · EN Translation",
    gradient: "from-blue-500/30 via-teal-400/20 to-emerald-600/30",
    desc: "Culturally accurate document and subtitle translation across Afaan Oromo, Amharic, and English.",
  },
];

const SKILLS = [
  { name: "Video Editing (Premiere / CapCut / DaVinci)", level: 95 },
  { name: "Animation & Motion Graphics", level: 90 },
  { name: "Logo, Branding & Thumbnail Design", level: 96 },
  { name: "AI Prompt Engineering & Automation", level: 94 },
  { name: "Afaan Oromo / Amharic / English Translation", level: 98 },
  { name: "Professional CV & SEO Copywriting", level: 92 },
];

const SERVICE_ICONS = [Video, Film, Palette, Youtube, FileText, Sparkles, Languages];

export default function App() {
  const [lang, setLang] = useState("en");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [langModal, setLangModal] = useState(false);
  const [langSearch, setLangSearch] = useState("");
  const [portfolioFilter, setPortfolioFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Video Editing",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("idle");

  // Scroll listener for navbar glass effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Load Google Translate widget for non-native world languages
  useEffect(() => {
    if (!document.getElementById("google-translate-script")) {
      window.googleTranslateElementInit = () => {
        if (window.google && window.google.translate) {
          new window.google.translate.TranslateElement(
            { pageLanguage: "en", autoDisplay: false },
            "google_translate_element"
          );
        }
      };
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const selectLanguage = (selected) => {
    setLang(selected.code);
    document.documentElement.dir = selected.rtl ? "rtl" : "ltr";
    setLangModal(false);
    setMobileMenu(false);

    // Trigger Google Translate if not one of our 3 native instant dictionaries
    const combo = document.querySelector(".goog-te-combo");
    if (["en", "om", "am"].includes(selected.code)) {
      if (combo) {
        combo.value = "en";
        combo.dispatchEvent(new Event("change"));
      }
    } else if (combo) {
      combo.value = selected.code;
      combo.dispatchEvent(new Event("change"));
    }
  };

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const activeLangObj =
    WORLD_LANGUAGES.find((l) => l.code === lang) || WORLD_LANGUAGES[0];

  const filteredLanguages = useMemo(() => {
    const q = langSearch.toLowerCase();
    return WORLD_LANGUAGES.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.native.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q)
    );
  }, [langSearch]);

  const filteredPortfolio =
    portfolioFilter === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((p) => p.category === portfolioFilter);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("sending");
    // To connect Formspree: replace with fetch('https://formspree.io/f/YOUR_FORM_ID', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) })
    setTimeout(() => {
      setFormStatus("success");
      setFormData({
        name: "",
        email: "",
        service: "Video Editing",
        message: "",
      });
      setTimeout(() => setFormStatus("idle"), 5000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 overflow-x-hidden">
      {/* Hidden Google Translate container */}
      <div id="google_translate_element" className="hidden" />

      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] bg-emerald-500/15 rounded-full blur-[130px]" />
        <div className="absolute top-1/3 -right-40 w-[520px] h-[520px] bg-blue-600/15 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[130px]" />
      </div>

      {/* Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#020617]/80 backdrop-blur-xl border-b border-white/10 shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-blue-600 flex items-center justify-center font-black text-slate-950 text-lg shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition">
              Y
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-emerald-200 to-blue-300 bg-clip-text text-transparent">
                YOMIYU
              </span>
              <p className="text-[10px] text-slate-400 leading-none hidden sm:block">
                Smart Technology. Smarter Future.
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a href="#home" className="hover:text-emerald-400 transition">
              {t.nav.home}
            </a>
            <a href="#about" className="hover:text-emerald-400 transition">
              {t.nav.about}
            </a>
            <a href="#services" className="hover:text-emerald-400 transition">
              {t.nav.services}
            </a>
            <a href="#portfolio" className="hover:text-emerald-400 transition">
              {t.nav.portfolio}
            </a>
            <a href="#skills" className="hover:text-emerald-400 transition">
              {t.nav.skills}
            </a>
            <a href="#contact" className="hover:text-emerald-400 transition">
              {t.nav.contact}
            </a>
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setLangModal(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm transition"
            >
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>{activeLangObj.flag}</span>
              <span className="uppercase text-xs font-semibold">
                {activeLangObj.code}
              </span>
            </button>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-400 hover:to-blue-500 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition"
            >
              {t.nav.hire}
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setLangModal(true)}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-emerald-400"
              aria-label="Change Language"
            >
              <Globe className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10"
              aria-label="Toggle Menu"
            >
              {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenu && (
          <div className="lg:hidden bg-[#020617]/95 backdrop-blur-xl border-b border-white/10 px-4 py-5 space-y-3">
            {["home", "about", "services", "portfolio", "skills", "contact"].map(
              (key) => (
                <a
                  key={key}
                  href={`#${key}`}
                  onClick={() => setMobileMenu(false)}
                  className="block py-2 text-slate-200 hover:text-emerald-400 font-medium"
                >
                  {t.nav[key]}
                </a>
              )
            )}
            <a
              href="#contact"
              onClick={() => setMobileMenu(false)}
              className="block text-center mt-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-blue-600 text-slate-950 font-bold"
            >
              {t.nav.hire}
            </a>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section id="home" className="pt-32 pb-20 lg:pt-44 lg:pb-28 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {t.hero.badge}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
                {t.hero.titleStart}{" "}
                <span className="block bg-gradient-to-r from-emerald-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                  {t.hero.titleAccent}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-400 hover:to-blue-500 text-slate-950 font-bold shadow-xl shadow-emerald-500/20 transition"
                >
                  {t.hero.ctaPrimary}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 font-semibold backdrop-blur-md transition"
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>
            </div>

            {/* Profile Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm rounded-3xl bg-white/[0.04] backdrop-blur-xl border border-white/10 p-6 shadow-2xl">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-emerald-500/20 via-slate-900 to-blue-600/25 border border-white/10 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-emerald-400 to-blue-600 flex items-center justify-center text-4xl font-black text-slate-950 shadow-2xl shadow-emerald-500/30 mb-4">
                    YW
                  </div>
                  <h2 className="text-2xl font-bold text-white">Yomiyu Wakgari</h2>
                  <p className="text-sm text-emerald-300 font-medium mt-1">
                    {t.hero.role}
                  </p>
                  <p className="text-xs text-slate-400 mt-3 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-blue-400" />
                    Ethiopia · Global Remote
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-white/5 p-3 border border-white/5">
                    <p className="text-lg font-extrabold text-emerald-400">7+</p>
                    <p className="text-[11px] text-slate-400">Services</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3 border border-white/5">
                    <p className="text-lg font-extrabold text-blue-400">100+</p>
                    <p className="text-[11px] text-slate-400">Languages</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3 border border-white/5">
                    <p className="text-lg font-extrabold text-cyan-300">24/7</p>
                    <p className="text-[11px] text-slate-400">Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="max-w-7xl mx-auto mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Briefcase, value: "120+", label: t.stats.projects },
              { icon: Users, value: "65+", label: t.stats.clients },
              { icon: Globe, value: "100+", label: t.stats.languages },
              { icon: Clock, value: "3+", label: t.stats.experience },
            ].map((stat, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white/[0.03] backdrop-blur-lg border border-white/10 p-5 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center text-emerald-400">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-black text-white">{stat.value}</p>
                  <p className="text-xs text-slate-400">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">
                {t.about.tag}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                {t.about.title}
              </h2>
              <p className="text-slate-300 leading-relaxed">{t.about.p1}</p>
              <p className="text-slate-400 leading-relaxed">{t.about.p2}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {t.about.highlights.map((item, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white/[0.04] backdrop-blur-lg border border-white/10 p-5 hover:border-emerald-500/40 transition"
                >
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 mb-3" />
                  <p className="text-sm font-medium text-slate-200">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">
                {t.services.tag}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
                {t.services.title}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.services.items.map((srv, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                return (
                  <div
                    key={idx}
                    className="group rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 p-6 hover:border-emerald-400/50 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-600/20 border border-white/10 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      {srv.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {srv.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">
                  {t.portfolio.tag}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
                  {t.portfolio.title}
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: "all", label: t.portfolio.all },
                  { key: "video", label: t.portfolio.video },
                  { key: "design", label: t.portfolio.design },
                  { key: "ai", label: t.portfolio.ai },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setPortfolioFilter(tab.key)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition border ${
                      portfolioFilter === tab.key
                        ? "bg-emerald-500 text-slate-950 border-emerald-400"
                        : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPortfolio.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedProject(item)}
                  className="cursor-pointer group rounded-2xl overflow-hidden bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-blue-400/50 transition-all duration-300"
                >
                  <div
                    className={`h-48 bg-gradient-to-br ${item.gradient} p-6 flex flex-col justify-between relative`}
                  >
                    <span className="self-start px-3 py-1 rounded-full bg-slate-950/60 backdrop-blur-md text-[11px] font-semibold text-emerald-300 border border-white/10">
                      {item.tag}
                    </span>
                    <ExternalLink className="self-end w-5 h-5 text-white/70 group-hover:text-white group-hover:translate-x-0.5 transition" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-300 transition">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-400 line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">
                {t.skills.tag}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
                {t.skills.title}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {SKILLS.map((skill, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white/[0.04] border border-white/10 p-5"
                >
                  <div className="flex justify-between text-sm font-semibold mb-2">
                    <span className="text-slate-200">{skill.name}</span>
                    <span className="text-emerald-400">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-blue-500 transition-all duration-700"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {[
                { icon: Code2, label: "React / Tailwind" },
                { icon: Cpu, label: "AI Workflows" },
                { icon: Layers, label: "Adobe / Canva / CapCut" },
                { icon: Award, label: "SEO Optimization" },
              ].map((tool, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-300"
                >
                  <tool.icon className="w-4 h-4 text-blue-400" />
                  {tool.label}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">
                {t.contact.tag}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold">
                {t.contact.title}
              </h2>
              <p className="text-slate-400 leading-relaxed">
                {t.contact.subtitle}
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href="tel:+251901541216"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-emerald-400/50 transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Phone</p>
                    <p className="font-semibold text-white">+251 901 541 216</p>
                  </div>
                </a>

                <a
                  href="mailto:yomiifmartu18@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-blue-400/50 transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-500/15 flex items-center justify-center text-blue-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="font-semibold text-white">
                      yomiifmartu18@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/yomiyu-w-575ab0260"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-cyan-400/50 transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/15 flex items-center justify-center text-cyan-400">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">LinkedIn</p>
                    <p className="font-semibold text-white text-sm">
                      linkedin.com/in/yomiyu-w-575ab0260
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleFormSubmit}
                className="rounded-3xl bg-white/[0.04] backdrop-blur-xl border border-white/10 p-6 sm:p-8 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      {t.contact.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-white/10 focus:border-emerald-400 outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      {t.contact.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-white/10 focus:border-emerald-400 outline-none text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    {t.contact.serviceLabel}
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-white/10 focus:border-emerald-400 outline-none text-sm"
                  >
                    {TRANSLATIONS.en.services.items.map((s) => (
                      <option key={s.title} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-white/10 focus:border-emerald-400 outline-none text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === "sending"}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-400 hover:to-blue-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {formStatus === "sending"
                    ? t.contact.sending
                    : t.contact.sendBtn}
                </button>

                {formStatus === "success" && (
                  <p className="text-center text-sm text-emerald-400 font-medium">
                    {t.contact.success}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} <strong className="text-white">YOMIYU</strong> —{" "}
            {t.footer.slogan}
          </p>
          <p>{t.footer.rights}</p>
        </div>
      </footer>

      {/* Project Preview Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-lg w-full rounded-3xl bg-[#0b1224] border border-white/15 overflow-hidden shadow-2xl"
          >
            <div className={`h-44 bg-gradient-to-br ${selectedProject.gradient} p-6 flex justify-between items-start`}>
              <span className="px-3 py-1 rounded-full bg-slate-950/60 text-xs font-semibold text-emerald-300">
                {selectedProject.tag}
              </span>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-1.5 rounded-lg bg-slate-950/60 hover:bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedProject.desc}
              </p>
              <a
                href="#contact"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-blue-600 text-slate-950 font-bold text-sm"
              >
                Request Similar Project
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* World Languages Modal */}
      {langModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLangModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full max-h-[82vh] flex flex-col rounded-3xl bg-[#0b1224] border border-white/15 overflow-hidden shadow-2xl"
          >
            <div className="p-5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Globe className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-lg">Select World Language</h3>
              </div>
              <button
                onClick={() => setLangModal(false)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b border-white/10">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search language (e.g. Afaan Oromo, Arabic, French...)"
                  value={langSearch}
                  onChange={(e) => setLangSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 focus:border-emerald-400 outline-none text-sm"
                />
              </div>
            </div>

            <div className="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2">
              {filteredLanguages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => selectLanguage(l)}
                  className={`flex items-center justify-between p-3 rounded-xl border text-left transition ${
                    lang === l.code
                      ? "bg-emerald-500/15 border-emerald-400/50 text-white"
                      : "bg-white/[0.03] border-white/5 hover:bg-white/10 text-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{l.flag}</span>
                    <div>
                      <p className="text-sm font-semibold leading-tight">
                        {l.name}
                      </p>
                      <p className="text-xs text-slate-400">{l.native}</p>
                    </div>
                  </div>
                  {lang === l.code && (
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
