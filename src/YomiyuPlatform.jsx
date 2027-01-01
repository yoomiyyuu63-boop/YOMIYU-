import React, { useState, useEffect, useMemo } from "react";
import {
  Menu, X, Sun, Moon, Globe, ArrowRight, Play, Sparkles,
  Film, Clapperboard, PenTool, Palette, Youtube, FileText,
  Cpu, Languages, Share2, Search, Mail, Phone, Linkedin,
  CheckCircle2, AlertCircle, Lock, LogOut, Plus, Trash2,
  Edit3, ArrowUp, ExternalLink, Shield, Layers, Award,
  Briefcase, MessageSquare, User, ChevronRight
} from "lucide-react";

// ============================================================
// MULTILINGUAL DICTIONARY (EN, ZH, AM, OM)
// ============================================================
const TRANSLATIONS = {
  en: {
    langName: "English",
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      portfolio: "Portfolio",
      skills: "Skills",
      contact: "Contact",
      admin: "Admin",
    },
    hero: {
      badge: "International Digital Technology & Creative Platform",
      slogan: "Smart Technology. Smarter Future.",
      intro:
        "I am Yomiyu Wakgari — a digital creator, AI prompt engineer, video producer, and multilingual specialist building high-impact digital experiences for global brands.",
      explore: "Explore Services",
      contact: "Contact Me",
    },
    about: {
      tag: "About Me",
      title: "Yomiyu Wakgari",
      subtitle: "Creative Technologist & Digital Solutions Specialist",
      bio1:
        "Passionate about digital technology, creative design, video production, artificial intelligence, communication, and digital innovation. I combine technical precision with artistic storytelling to help individuals, businesses, and organizations thrive online.",
      bio2:
        "From YouTube automation and 4K short-form video campaigns to brand identity, CV engineering, and trilingual translation across Afaan Oromo, Amharic, and English, every project is built to international standards.",
      interestsTitle: "Core Interests",
      interests: [
        "Digital Technology",
        "Creative Design",
        "Video Production",
        "Artificial Intelligence",
        "Communication",
        "Digital Innovation",
      ],
    },
    services: {
      tag: "Digital Services",
      title: "What I Build & Deliver",
      subtitle: "Tailored creative and technical services designed for modern digital growth.",
      learnMore: "Learn More",
      request: "Request Service",
    },
    portfolio: {
      tag: "Portfolio",
      title: "Selected Creative Projects",
      subtitle: "Explore recent work across video, design, branding, and AI-powered media.",
      searchPlaceholder: "Search projects...",
      all: "All",
    },
    skills: {
      tag: "Skills & Expertise",
      title: "Professional Capabilities",
      subtitle: "A multidisciplinary toolkit spanning media production, AI, and global communication.",
    },
    contact: {
      tag: "Contact",
      title: "Let's Work Together",
      subtitle: "Have a project in mind? Send a message or reach out directly.",
      name: "Full Name",
      email: "Email Address",
      subject: "Subject / Service",
      message: "Your Message",
      send: "Send Message",
      success: "Thank you! Your message has been sent and logged in the dashboard.",
      error: "Please fill in all required fields with a valid email address.",
      phoneLabel: "Phone",
      emailLabel: "Email",
      linkedinLabel: "LinkedIn",
    },
    admin: {
      title: "YOMIYU Admin Dashboard",
      loginPrompt: "Enter administrator password to manage portfolio projects, services, and messages.",
      passwordPlaceholder: "Password (demo: yomiyu2026)",
      loginBtn: "Sign In",
      logoutBtn: "Logout",
      tabs: { projects: "Projects", messages: "Messages", profile: "Profile" },
      addProject: "Add Project",
      delete: "Delete",
      save: "Save Changes",
      noMessages: "No contact submissions yet.",
    },
    footer: {
      rights: "All rights reserved.",
      builtBy: "Created by Yomiyu Wakgari",
    },
  },
  zh: {
    langName: "简体中文",
    nav: {
      home: "首页",
      about: "关于我",
      services: "数字服务",
      portfolio: "作品集",
      skills: "专业技能",
      contact: "联系我",
      admin: "管理后台",
    },
    hero: {
      badge: "国际数字技术与创意平台",
      slogan: "智慧科技，更智慧的未来。",
      intro:
        "我是 Yomiyu Wakgari — 一名数字创作者、AI 提示词工程师、视频制作人与多语言专家，为全球品牌打造高影响力的数字体验。",
      explore: "探索服务",
      contact: "联系我",
    },
    about: {
      tag: "关于我",
      title: "Yomiyu Wakgari",
      subtitle: "创意技术专家与数字解决方案顾问",
      bio1:
        "专注于数字技术、创意设计、视频制作、人工智能、跨文化沟通与数字创新。我将技术精准度与艺术叙事相结合，助力个人、企业与组织在数字时代脱颖而出。",
      bio2:
        "从 YouTube 自动化与 4K 短视频制作，到品牌视觉设计、专业简历优化以及奥罗莫语、阿姆哈拉语和英语三语翻译，每个项目均遵循国际高标准。",
      interestsTitle: "核心领域",
      interests: ["数字技术", "创意设计", "视频制作", "人工智能", "沟通传播", "数字创新"],
    },
    services: {
      tag: "数字服务",
      title: "核心服务项目",
      subtitle: "为现代数字化增长量身定制的创意与技术服务。",
      learnMore: "了解更多",
      request: "预约服务",
    },
    portfolio: {
      tag: "作品集",
      title: "精选创意项目",
      subtitle: "浏览视频剪辑、设计、品牌视觉与 AI 媒体领域的最新作品。",
      searchPlaceholder: "搜索项目...",
      all: "全部",
    },
    skills: {
      tag: "专业技能",
      title: "综合能力矩阵",
      subtitle: "涵盖媒体制作、人工智能与国际沟通的多学科技能。",
    },
    contact: {
      tag: "联系我",
      title: "开启合作",
      subtitle: "有项目需求？请发送消息或直接联系我。",
      name: "姓名",
      email: "电子邮箱",
      subject: "主题 / 服务类型",
      message: "留言内容",
      send: "发送消息",
      success: "感谢！您的消息已成功发送并保存至后台。",
      error: "请完整填写所有必填项并输入有效的电子邮箱地址。",
      phoneLabel: "电话",
      emailLabel: "邮箱",
      linkedinLabel: "领英",
    },
    admin: {
      title: "YOMIYU 管理后台",
      loginPrompt: "请输入管理员密码以管理作品集、服务及留言。",
      passwordPlaceholder: "密码 (演示: yomiyu2026)",
      loginBtn: "登录",
      logoutBtn: "退出",
      tabs: { projects: "项目管理", messages: "留言记录", profile: "个人资料" },
      addProject: "添加项目",
      delete: "删除",
      save: "保存更改",
      noMessages: "暂无联系留言。",
    },
    footer: {
      rights: "版权所有。",
      builtBy: "由 Yomiyu Wakgari 创建",
    },
  },
  am: {
    langName: "አማርኛ",
    nav: {
      home: "መነሻ",
      about: "ስለ እኔ",
      services: "አገልግሎቶች",
      portfolio: "ሥራዎች",
      skills: "ክህሎቶች",
      contact: "ያግኙኝ",
      admin: "አስተዳዳሪ",
    },
    hero: {
      badge: "ዓለም አቀፍ የፈጠራና ዲጂታል ቴክኖሎጂ መድረክ",
      slogan: "ዘመናዊ ቴክኖሎጂ። ብሩህ መፃኢ።",
      intro:
        "እኔ ዮሚዩ ዋቅጋሪ ነኝ — ለዓለም አቀፍ ብራንዶች ከፍተኛ ተጽዕኖ ያላቸውን ዲጂታል ተሞክሮዎችን የምገነባ የዲጂታል ፈጣሪ፣ የAI ፕሮምፕት መሐንዲስ፣ የቪዲዮ አዘጋጅ እና የብዙ ቋንቋ ባለሙያ።",
      explore: "አገልግሎቶችን ይመልከቱ",
      contact: "ያግኙኝ",
    },
    about: {
      tag: "ስለ እኔ",
      title: "ዮሚዩ ዋቅጋሪ",
      subtitle: "የፈጠራ ቴክኖሎጂ እና ዲጂታል መፍትሔዎች ባለሙያ",
      bio1:
        "በዲጂታል ቴክኖሎጂ፣ በፈጠራ ዲዛይን፣ በቪዲዮ ዝግጅት፣ በሰው ሰራሽ አስተውሎት (AI)፣ በተግባቦት እና በዲጂታል ፈጠራ ላይ ትኩረት አድርጌ እሰራለሁ።",
      bio2:
        "ከYouTube አውቶሜሽን እና 4K ቪዲዮዎች እስከ ሎጎ ዲዛይን፣ ፕሮፌሽናል CV ዝግጅት እና የአፋን ኦሮሞ–አማርኛ–እንግሊዝኛ ትርጉም ድረስ በዓለም አቀፍ ደረጃ አገልግሎት እሰጣለሁ።",
      interestsTitle: "ዋና ፍላጎቶች",
      interests: [
        "ዲጂታል ቴክኖሎጂ",
        "የፈጠራ ዲዛይን",
        "ቪዲዮ ዝግጅት",
        "ሰው ሰራሽ አስተውሎት (AI)",
        "ተግባቦት",
        "ዲጂታል ፈጠራ",
      ],
    },
    services: {
      tag: "ዲጂታል አገልግሎቶች",
      title: "የምሰጣቸው አገልግሎቶች",
      subtitle: "ለዘመናዊ ዲጂታል እድገት የተዘጋጁ የፈጠራና የቴክኒክ አገልግሎቶች።",
      learnMore: "ተጨማሪ እወቅ",
      request: "አገልግሎት ይጠይቁ",
    },
    portfolio: {
      tag: "የሥራ ናሙናዎች",
      title: "የተመረጡ የፈጠራ ፕሮጀክቶች",
      subtitle: "በቪዲዮ ኤዲቲንግ፣ በዲዛይን፣ በብራንዲንግ እና በAI ሚዲያ የተሰሩ ሥራዎችን ይመልከቱ።",
      searchPlaceholder: "ፕሮጀክቶችን ይፈልጉ...",
      all: "ሁሉም",
    },
    skills: {
      tag: "ክህሎቶች",
      title: "ሙያዊ ብቃቶች",
      subtitle: "የሚዲያ ዝግጅት፣ AI እና ዓለም አቀፍ ተግባቦትን ያጣመረ ክህሎት።",
    },
    contact: {
      tag: "ያግኙኝ",
      title: "አብረን እንስራ",
      subtitle: "ፕሮጀክት አለዎት? መልዕክት ይላኩ ወይም በቀጥታ ያግኙኝ።",
      name: "ሙሉ ስም",
      email: "ኢሜይል",
      subject: "ርዕስ / አገልግሎት",
      message: "መልዕክትዎ",
      send: "መልዕክት ላክ",
      success: "እናመሰግናለን! መልዕክትዎ በተሳካ ሁኔታ ተልኳል።",
      error: "እባክዎ ሁሉንም መረጃዎች እና ትክክለኛ ኢሜይል ያስገቡ።",
      phoneLabel: "ስልክ",
      emailLabel: "ኢሜይል",
      linkedinLabel: "ሊንክድኢን",
    },
    admin: {
      title: "YOMIYU አስተዳዳሪ ዳሽቦርድ",
      loginPrompt: "ፕሮጀክቶችን እና መልዕክቶችን ለማስተዳደር የይለፍ ቃል ያስገቡ።",
      passwordPlaceholder: "የይለፍ ቃል (demo: yomiyu2026)",
      loginBtn: "ግባ",
      logoutBtn: "ውጣ",
      tabs: { projects: "ፕሮጀክቶች", messages: "መልዕክቶች", profile: "መገለጫ" },
      addProject: "ፕሮጀክት ጨምር",
      delete: "ሰርዝ",
      save: "አስቀምጥ",
      noMessages: "እስካሁን ምንም መልዕክት የለም።",
    },
    footer: {
      rights: "መብቱ በህግ የተጠበቀ ነው።",
      builtBy: "በዮሚዩ ዋቅጋሪ የተዘጋጀ",
    },
  },
  om: {
    langName: "Afaan Oromoo",
    nav: {
      home: "Mana",
      about: "Waa'ee Koo",
      services: "Tajaajiloota",
      portfolio: "Hojiiwwan",
      skills: "Ogummaawwan",
      contact: "Na Quunnamaa",
      admin: "Bulchiinsa",
    },
    hero: {
      badge: "Waltajjii Teeknoolojii Dijitaalaa fi Kalaqaa Addunyaa",
      slogan: "Teeknoolojii Qaroo. Fuuldura Caalaa Qaroo.",
      intro:
        "Ani Yomiyu Wakgari — uumaa dijitaalaa, ogeessa AI prompt, qopheessaa viidiyoo fi ogeessa afaanota hedduu kan dhaabbilee addunyaatiif muuxannoo dijitaalaa olaanaa ijaarudha.",
      explore: "Tajaajiloota Ilaali",
      contact: "Na Quunnamaa",
    },
    about: {
      tag: "Waa'ee Koo",
      title: "Yomiyu Wakgari",
      subtitle: "Ogeessa Teeknoolojii Kalaqaa fi Furmaata Dijitaalaa",
      bio1:
        "Teeknoolojii dijitaalaa, dizaayinii kalaqaa, qophii viidiyoo, AI, walqunnamtii fi kalaqa dijitaalaa irratti xiyyeeffadheen hojjedha.",
      bio2:
        "YouTube automation fi viidiyoo 4K irraa kaasee hanga dizaayinii loogoo, qophii CV ogummaa fi hiikkaa Afaan Oromoo–Amaariffaa–Ingiliffaatti sadarkaa addunyaatiin tajaajilan kenna.",
      interestsTitle: "Xiyyeeffannoowwan Ijoo",
      interests: [
        "Teeknoolojii Dijitaalaa",
        "Dizaayinii Kalaqaa",
        "Qophii Viidiyoo",
        "Artificial Intelligence (AI)",
        "Walqunnamtii",
        "Kalaqa Dijitaalaa",
      ],
    },
    services: {
      tag: "Tajaajiloota Dijitaalaa",
      title: "Tajaajiloota Ani Kennu",
      subtitle: "Tajaajiloota kalaqaa fi teeknikaa guddina dijitaalaa ammayyaatiif qophaa'an.",
      learnMore: "Dabalata Bari",
      request: "Tajaajila Gaafadhu",
    },
    portfolio: {
      tag: "Hojiiwwan",
      title: "Piroojektoota Kalaqaa Filatamoo",
      subtitle: "Hojiiwwan viidiyoo, dizaayinii, branding fi AI irratti hojjetaman daawwadhaa.",
      searchPlaceholder: "Piroojektii barbaadi...",
      all: "Hunda",
    },
    skills: {
      tag: "Ogummaawwan",
      title: "Dandeettii Ogummaa",
      subtitle: "Ogummaa miidiyaa, AI fi walqunnamtii addunyaa walitti fidu.",
    },
    contact: {
      tag: "Na Quunnamaa",
      title: "Waliin Haa Hojjennu",
      subtitle: "Piroojektii qabduu? Ergaa nuuf ergaa ykn kallattiin na quunnamaa.",
      name: "Maqaa Guutuu",
      email: "Imeelii",
      subject: "Mata-duree / Tajaajila",
      message: "Ergaa Keessan",
      send: "Ergaa Ergi",
      success: "Galatoomaa! Ergaan keessan milkaa'inaan ergameera.",
      error: "Maaloo odeeffannoo hunda fi imeelii sirrii galchaa.",
      phoneLabel: "Bilbila",
      emailLabel: "Imeelii",
      linkedinLabel: "LinkedIn",
    },
    admin: {
      title: "YOMIYU Daashboordii Bulchiinsaa",
      loginPrompt: "Piroojektootaa fi ergaawwan bulchuuf jecha icciitii galchaa.",
      passwordPlaceholder: "Jecha icciitii (demo: yomiyu2026)",
      loginBtn: "Seeni",
      logoutBtn: "Ba'i",
      tabs: { projects: "Piroojektoota", messages: "Ergaawwan", profile: "Piroofaayilii" },
      addProject: "Piroojektii Dabali",
      delete: "Haqi",
      save: "Olkaa'i",
      noMessages: "Hanga ammaatti ergaan hin jiru.",
    },
    footer: {
      rights: "Mirgi hundi seeraan eegamaadha.",
      builtBy: "Yomiyu Wakgari'tiin qophaa'e",
    },
  },
};

// ============================================================
// INITIAL DATA
// ============================================================
const SERVICES_DATA = [
  {
    id: 1,
    icon: Film,
    title: "Video Editing",
    desc: "Cinematic 4K edits, high-retention pacing, color grading, and dynamic captions for YouTube, Shorts, and TikTok.",
    accent: "from-emerald-500 to-teal-400",
  },
  {
    id: 2,
    icon: Clapperboard,
    title: "Animation Video Creation",
    desc: "AI-powered and 2D/3D animated storytelling, explainer videos, and awareness campaigns tailored for social feeds.",
    accent: "from-blue-500 to-cyan-400",
  },
  {
    id: 3,
    icon: PenTool,
    title: "Logo Design",
    desc: "Distinctive vector logos, brand marks, and cohesive visual identities crafted for digital and print clarity.",
    accent: "from-purple-500 to-indigo-400",
  },
  {
    id: 4,
    icon: Palette,
    title: "Graphic Design",
    desc: "Social media carousels, posters, channel banners (2048x1152), flyers, and modern promotional assets.",
    accent: "from-emerald-400 to-blue-500",
  },
  {
    id: 5,
    icon: Youtube,
    title: "YouTube Thumbnail Design",
    desc: "High-CTR, psychology-driven thumbnails engineered to stand out in feeds and maximize click-through rates.",
    accent: "from-blue-500 to-purple-500",
  },
  {
    id: 6,
    icon: FileText,
    title: "Professional CV Writing",
    desc: "ATS-friendly resumes, cover letters, and LinkedIn profiles structured to win international opportunities.",
    accent: "from-purple-500 to-pink-500",
  },
  {
    id: 7,
    icon: Cpu,
    title: "AI Prompt Writing",
    desc: "Precision prompt engineering for image, video, and LLM workflows that deliver consistent, studio-grade output.",
    accent: "from-cyan-400 to-emerald-400",
  },
  {
    id: 8,
    icon: Languages,
    title: "Afaan Oromo–Amharic–English Translation",
    desc: "Accurate, culturally natural translation and localization across Afaan Oromo, Amharic, and English.",
    accent: "from-indigo-400 to-blue-500",
  },
  {
    id: 9,
    icon: Share2,
    title: "Social Media Content Creation",
    desc: "End-to-end SEO scripts, hooks, metadata, and visual content calendars built for audience growth.",
    accent: "from-emerald-500 to-purple-500",
  },
];

const INITIAL_PROJECTS = [
  {
    id: 1,
    title: "Dark Psychology Chapter 3 — SEO & Visual Package",
    category: "YouTube Thumbnails",
    desc: "High-CTR thumbnail, metadata strategy, and retention-optimized title framework for a psychology video series.",
    gradient: "from-purple-600/80 via-blue-700/80 to-slate-900",
  },
  {
    id: 2,
    title: "Anemos & GoalRush 430 Channel Branding",
    category: "Logo Design",
    desc: "Custom logos and 2048x1152 pixel YouTube channel banners crafted for multi-niche digital channels.",
    gradient: "from-emerald-600/80 via-teal-700/80 to-slate-900",
  },
  {
    id: 3,
    title: "PSEA Safeguarding 60s Awareness Campaign",
    category: "Animation",
    desc: "Vertical 9:16 4K animated awareness video designed for social media with clear helpline reporting visuals.",
    gradient: "from-blue-600/80 via-indigo-700/80 to-slate-900",
  },
  {
    id: 4,
    title: "AI WORLD — Short-Form Comedy & Tech Series",
    category: "Video Editing",
    desc: "Fast-paced short-form edits combining AI-generated visuals, sound design, and dynamic captions.",
    gradient: "from-cyan-600/80 via-blue-800/80 to-slate-900",
  },
  {
    id: 5,
    title: "YOMIYU Global Agency Visual Identity",
    category: "Graphic Design",
    desc: "Futuristic glassmorphic UI system, social media templates, and brand guidelines for YOMIYU.",
    gradient: "from-emerald-500/80 via-purple-700/80 to-slate-900",
  },
  {
    id: 6,
    title: "History of Teachers Worldwide Interactive Concept",
    category: "Creative Projects",
    desc: "Structured web experience blueprint celebrating global education milestones with multilingual accessibility.",
    gradient: "from-indigo-600/80 via-purple-800/80 to-slate-900",
  },
];

const SKILLS_DATA = [
  { name: "Video Editing", level: 95 },
  { name: "Graphic Design", level: 92 },
  { name: "Animation", level: 88 },
  { name: "AI Prompt Engineering", level: 96 },
  { name: "Translation (OM / AM / EN)", level: 98 },
  { name: "Research & Report Writing", level: 90 },
  { name: "Communication", level: 94 },
  { name: "Microsoft Office", level: 91 },
];

const PORTFOLIO_CATEGORIES = [
  "All",
  "Video Editing",
  "Animation",
  "Logo Design",
  "Graphic Design",
  "YouTube Thumbnails",
  "Creative Projects",
];

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function YomiyuPlatform() {
  const [darkMode, setDarkMode] = useState(true);
  const [lang, setLang] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("yomiyu_lang");
      if (saved && TRANSLATIONS[saved]) return saved;
      const browser = navigator.language?.slice(0, 2);
      if (TRANSLATIONS[browser]) return browser;
    }
    return "en";
  });
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Portfolio & Admin state
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [messages, setMessages] = useState([]);
  const [adminOpen, setAdminOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPass, setAdminPass] = useState("");
  const [adminTab, setAdminTab] = useState("projects");
  const [newProject, setNewProject] = useState({
    title: "",
    category: "Creative Projects",
    desc: "",
  });

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [contactStatus, setContactStatus] = useState(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    localStorage.setItem("yomiyu_lang", lang);
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = selectedCategory === "All" || p.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchQ =
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [projects, selectedCategory, searchQuery]);

  const handleRequestService = (serviceTitle) => {
    setContactForm((prev) => ({ ...prev, subject: `Service Request: ${serviceTitle}` }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (
      !contactForm.name.trim() ||
      !emailRegex.test(contactForm.email.trim()) ||
      !contactForm.message.trim()
    ) {
      setContactStatus("error");
      return;
    }
    setMessages((prev) => [
      { ...contactForm, id: Date.now(), date: new Date().toLocaleString() },
      ...prev,
    ]);
    setContactStatus("success");
    setContactForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setContactStatus(null), 5000);
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPass === "yomiyu2026") {
      setIsAdmin(true);
      setAdminPass("");
    }
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProject.title.trim()) return;
    setProjects((prev) => [
      {
        ...newProject,
        id: Date.now(),
        gradient: "from-emerald-600/80 via-blue-700/80 to-purple-900",
      },
      ...prev,
    ]);
    setNewProject({ title: "", category: "Creative Projects", desc: "" });
  };

  const bgBase = darkMode
    ? "bg-[#050816] text-slate-100"
    : "bg-slate-50 text-slate-900";
  const glassCard = darkMode
    ? "bg-white/[0.04] border border-white/10 backdrop-blur-xl"
    : "bg-white/80 border border-slate-200 backdrop-blur-xl shadow-sm";
  const mutedText = darkMode ? "text-slate-400" : "text-slate-600";

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${bgBase}`}>
      {/* Ambient Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/15 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[30rem] h-[30rem] bg-blue-600/15 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-purple-600/15 rounded-full blur-[130px]" />
      </div>

      {/* NAVBAR */}
      <header
        className={`sticky top-0 z-50 border-b ${
          darkMode
            ? "bg-[#050816]/80 border-white/10"
            : "bg-white/80 border-slate-200"
        } backdrop-blur-xl`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 font-extrabold text-xl tracking-wider">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              Y
            </span>
            <span className="bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              YOMIYU
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {["home", "about", "services", "portfolio", "skills", "contact"].map((key) => (
              <a
                key={key}
                href={`#${key}`}
                className="hover:text-emerald-400 transition-colors"
              >
                {t.nav[key]}
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${glassCard} hover:border-emerald-400/50 transition`}
                aria-label="Select Language"
              >
                <Globe className="w-3.5 h-3.5 text-emerald-400" />
                <span>{TRANSLATIONS[lang].langName}</span>
              </button>
              {langMenuOpen && (
                <div
                  className={`absolute right-0 mt-2 w-40 rounded-xl overflow-hidden shadow-2xl ${glassCard} z-50`}
                >
                  {Object.entries(TRANSLATIONS).map(([code, val]) => (
                    <button
                      key={code}
                      onClick={() => {
                        setLang(code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-xs font-medium transition hover:bg-emerald-500/20 ${
                        lang === code ? "text-emerald-400 font-bold" : ""
                      }`}
                    >
                      {val.langName}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg ${glassCard} hover:border-blue-400/50 transition`}
              aria-label="Toggle Theme"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-emerald-400" />
              ) : (
                <Moon className="w-4 h-4 text-purple-600" />
              )}
            </button>

            {/* Admin Button */}
            <button
              onClick={() => setAdminOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:opacity-90 transition"
            >
              <Lock className="w-3.5 h-3.5" />
              {t.nav.admin}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg ${glassCard}`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={`md:hidden px-4 pb-4 space-y-2 border-t ${darkMode ? "border-white/10" : "border-slate-200"}`}>
            {["home", "about", "services", "portfolio", "skills", "contact"].map((key) => (
              <a
                key={key}
                href={`#${key}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium hover:text-emerald-400"
              >
                {t.nav[key]}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setAdminOpen(true);
              }}
              className="w-full mt-2 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-emerald-500 to-blue-600 text-white"
            >
              <Lock className="w-3.5 h-3.5" /> {t.nav.admin}
            </button>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold ${glassCard}`}>
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t.hero.badge}</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
                <span className="bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                  YOMIYU
                </span>
                <br />
                <span>{t.hero.slogan}</span>
              </h1>
              <p className={`text-base sm:text-lg max-w-2xl leading-relaxed ${mutedText}`}>
                {t.hero.intro}
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25 hover:scale-[1.02] transition"
                >
                  {t.hero.explore} <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm ${glassCard} hover:border-emerald-400/50 transition`}
                >
                  {t.hero.contact}
                </a>
              </div>
              <div className="flex items-center gap-4 pt-4">
                <a
                  href="https://www.linkedin.com/in/yomiyu-w-575ab0260"
                  target="_blank"
                  rel="noreferrer"
                  className={`p-2.5 rounded-lg ${glassCard} hover:text-blue-400 transition`}
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:yomiifmartu18@gmail.com"
                  className={`p-2.5 rounded-lg ${glassCard} hover:text-emerald-400 transition`}
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href="tel:+251901541216"
                  className={`p-2.5 rounded-lg ${glassCard} hover:text-purple-400 transition`}
                  aria-label="Phone"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Hero Profile Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className={`relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl p-1 bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 shadow-2xl shadow-purple-500/20`}>
                <div className={`w-full h-full rounded-[22px] flex flex-col items-center justify-center text-center p-6 ${darkMode ? "bg-[#0a0f24]" : "bg-white"}`}>
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 flex items-center justify-center text-4xl font-extrabold text-white shadow-lg mb-4">
                    YW
                  </div>
                  <h3 className="text-xl font-bold">Yomiyu Wakgari</h3>
                  <p className={`text-xs mt-1 ${mutedText}`}>Creator of YOMIYU</p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2 text-[11px] font-medium">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400">AI & Video</span>
                    <span className="px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-400">Design</span>
                    <span className="px-2.5 py-1 rounded-full bg-purple-500/15 text-purple-400">OM/AM/EN</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className={`rounded-3xl p-8 sm:p-12 ${glassCard}`}>
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                  {t.about.tag}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold">{t.about.title}</h2>
                <p className="text-sm font-semibold text-blue-400">{t.about.subtitle}</p>
                <p className={`leading-relaxed ${mutedText}`}>{t.about.bio1}</p>
                <p className={`leading-relaxed ${mutedText}`}>{t.about.bio2}</p>
              </div>
              <div className="lg:col-span-5">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-purple-400">
                  {t.about.interestsTitle}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {t.about.interests.map((item, i) => (
                    <div
                      key={i}
                      className={`px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                        darkMode ? "bg-white/5 border border-white/10" : "bg-slate-100 border border-slate-200"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
              {t.services.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">{t.services.title}</h2>
            <p className={mutedText}>{t.services.subtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className={`group rounded-2xl p-6 flex flex-col justify-between transition hover:-translate-y-1 hover:border-emerald-400/50 ${glassCard}`}
                >
                  <div>
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.accent} flex items-center justify-center text-white mb-5 shadow-lg`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                    <p className={`text-sm leading-relaxed mb-6 ${mutedText}`}>{service.desc}</p>
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => handleRequestService(service.title)}
                      className="flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:opacity-90 transition"
                    >
                      {t.services.request}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PORTFOLIO SECTION */}
        <section id="portfolio" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-purple-400">
                {t.portfolio.tag}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold">{t.portfolio.title}</h2>
              <p className={mutedText}>{t.portfolio.subtitle}</p>
            </div>
            <div className="relative w-full md:w-72">
              <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedText}`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.portfolio.searchPlaceholder}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none ${glassCard} focus:border-emerald-400`}
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-emerald-500 to-blue-600 text-white shadow-md"
                    : `${glassCard} hover:border-emerald-400/50`
                }`}
              >
                {cat === "All" ? t.portfolio.all : cat}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className={`rounded-2xl overflow-hidden group transition hover:-translate-y-1 ${glassCard}`}
              >
                <div
                  className={`h-44 bg-gradient-to-br ${project.gradient} p-5 flex flex-col justify-between relative overflow-hidden`}
                >
                  <span className="self-start px-3 py-1 rounded-full text-[11px] font-semibold bg-black/40 text-white backdrop-blur-md">
                    {project.category}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white self-end group-hover:scale-110 transition">
                    <Play className="w-4 h-4 fill-white" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-base mb-2">{project.title}</h3>
                  <p className={`text-sm leading-relaxed ${mutedText}`}>{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className={`rounded-3xl p-8 sm:p-12 ${glassCard}`}>
            <div className="max-w-2xl mb-10 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                {t.skills.tag}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold">{t.skills.title}</h2>
              <p className={mutedText}>{t.skills.subtitle}</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {SKILLS_DATA.map((skill, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-sm font-semibold">
                    <span>{skill.name}</span>
                    <span className="text-emerald-400">{skill.level}%</span>
                  </div>
                  <div className={`h-2.5 rounded-full overflow-hidden ${darkMode ? "bg-white/10" : "bg-slate-200"}`}>
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                {t.contact.tag}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold">{t.contact.title}</h2>
              <p className={mutedText}>{t.contact.subtitle}</p>
              <div className="space-y-4 pt-2">
                <a
                  href="tel:+251901541216"
                  className={`flex items-center gap-4 p-4 rounded-2xl ${glassCard} hover:border-emerald-400/50 transition`}
                >
                  <Phone className="w-5 h-5 text-emerald-400" />
                  <div>
                    <div className={`text-xs ${mutedText}`}>{t.contact.phoneLabel}</div>
                    <div className="font-semibold text-sm">+251901541216</div>
                  </div>
                </a>
                <a
                  href="mailto:yomiifmartu18@gmail.com"
                  className={`flex items-center gap-4 p-4 rounded-2xl ${glassCard} hover:border-blue-400/50 transition`}
                >
                  <Mail className="w-5 h-5 text-blue-400" />
                  <div>
                    <div className={`text-xs ${mutedText}`}>{t.contact.emailLabel}</div>
                    <div className="font-semibold text-sm">yomiifmartu18@gmail.com</div>
                  </div>
                </a>
                <a
                  href="https://www.linkedin.com/in/yomiyu-w-575ab0260"
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center gap-4 p-4 rounded-2xl ${glassCard} hover:border-purple-400/50 transition`}
                >
                  <Linkedin className="w-5 h-5 text-purple-400" />
                  <div>
                    <div className={`text-xs ${mutedText}`}>{t.contact.linkedinLabel}</div>
                    <div className="font-semibold text-sm truncate">yomiyu-w-575ab0260</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className={`rounded-3xl p-8 space-y-5 ${glassCard}`}
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">{t.contact.name} *</label>
                    <input
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl text-sm outline-none ${
                        darkMode ? "bg-white/5 border border-white/10" : "bg-slate-100 border border-slate-200"
                      } focus:border-emerald-400`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">{t.contact.email} *</label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl text-sm outline-none ${
                        darkMode ? "bg-white/5 border border-white/10" : "bg-slate-100 border border-slate-200"
                      } focus:border-emerald-400`}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t.contact.subject}</label>
                  <input
                    type="text"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl text-sm outline-none ${
                      darkMode ? "bg-white/5 border border-white/10" : "bg-slate-100 border border-slate-200"
                    } focus:border-emerald-400`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t.contact.message} *</label>
                  <textarea
                    rows="4"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl text-sm outline-none resize-none ${
                      darkMode ? "bg-white/5 border border-white/10" : "bg-slate-100 border border-slate-200"
                    } focus:border-emerald-400`}
                  />
                </div>
                {contactStatus === "success" && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-500/10 p-3 rounded-xl">
                    <CheckCircle2 className="w-4 h-4" /> {t.contact.success}
                  </div>
                )}
                {contactStatus === "error" && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-red-400 bg-red-500/10 p-3 rounded-xl">
                    <AlertCircle className="w-4 h-4" /> {t.contact.error}
                  </div>
                )}
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/20 hover:opacity-95 transition"
                >
                  {t.contact.send}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className={`border-t py-8 ${darkMode ? "border-white/10" : "border-slate-200"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="font-bold tracking-wider">
            <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              YOMIYU
            </span>{" "}
            — {t.hero.slogan}
          </div>
          <div className={mutedText}>
            © {new Date().getFullYear()} YOMIYU. {t.footer.rights} {t.footer.builtBy}.
          </div>
        </div>
      </footer>

      {/* BACK TO TOP */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white shadow-xl hover:scale-110 transition"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* ADMIN MODAL */}
      {adminOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-2xl rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto ${darkMode ? "bg-[#0a0f24] border border-white/15" : "bg-white border border-slate-200"}`}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-400" /> {t.admin.title}
              </h3>
              <button onClick={() => setAdminOpen(false)} className="p-1.5 rounded-lg hover:bg-white/10">
                <X className="w-5 h-5" />
              </button>
            </div>

            {!isAdmin ? (
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <p className={`text-sm ${mutedText}`}>{t.admin.loginPrompt}</p>
                <input
                  type="password"
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  placeholder={t.admin.passwordPlaceholder}
                  className={`w-full px-4 py-2.5 rounded-xl text-sm outline-none ${
                    darkMode ? "bg-white/5 border border-white/10" : "bg-slate-100 border border-slate-200"
                  }`}
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-emerald-500 to-blue-600 text-white"
                >
                  {t.admin.loginBtn}
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {["projects", "messages"].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setAdminTab(tab)}
                        className={`px-4 py-1.5 rounded-lg text-xs font-semibold ${
                          adminTab === tab
                            ? "bg-emerald-500 text-white"
                            : darkMode
                            ? "bg-white/10"
                            : "bg-slate-200"
                        }`}
                      >
                        {t.admin.tabs[tab]} ({tab === "projects" ? projects.length : messages.length})
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setIsAdmin(false)}
                    className="flex items-center gap-1 text-xs font-semibold text-red-400"
                  >
                    <LogOut className="w-3.5 h-3.5" /> {t.admin.logoutBtn}
                  </button>
                </div>

                {adminTab === "projects" && (
                  <div className="space-y-4">
                    <form onSubmit={handleAddProject} className="grid sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
                      <input
                        type="text"
                        placeholder="Project Title"
                        value={newProject.title}
                        onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                        className={`px-3 py-2 rounded-lg text-xs outline-none ${darkMode ? "bg-black/30" : "bg-slate-100"}`}
                      />
                      <select
                        value={newProject.category}
                        onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                        className={`px-3 py-2 rounded-lg text-xs outline-none ${darkMode ? "bg-black/30" : "bg-slate-100"}`}
                      >
                        {PORTFOLIO_CATEGORIES.filter((c) => c !== "All").map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                      <input
                        type="text"
                        placeholder="Short Description"
                        value={newProject.desc}
                        onChange={(e) => setNewProject({ ...newProject, desc: e.target.value })}
                        className={`sm:col-span-2 px-3 py-2 rounded-lg text-xs outline-none ${darkMode ? "bg-black/30" : "bg-slate-100"}`}
                      />
                      <button
                        type="submit"
                        className="sm:col-span-2 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-white flex items-center justify-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" /> {t.admin.addProject}
                      </button>
                    </form>

                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {projects.map((p) => (
                        <div key={p.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 text-xs">
                          <div>
                            <div className="font-bold">{p.title}</div>
                            <div className={mutedText}>{p.category}</div>
                          </div>
                          <button
                            onClick={() => setProjects((prev) => prev.filter((item) => item.id !== p.id))}
                            className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {adminTab === "messages" && (
                  <div className="space-y-3 max-h-72 overflow-y-auto">
                    {messages.length === 0 ? (
                      <p className={`text-sm text-center py-8 ${mutedText}`}>{t.admin.noMessages}</p>
                    ) : (
                      messages.map((m) => (
                        <div key={m.id} className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs space-y-1">
                          <div className="flex justify-between font-bold">
                            <span>{m.name} ({m.email})</span>
                            <span className={mutedText}>{m.date}</span>
                          </div>
                          <div className="text-emerald-400 font-semibold">{m.subject}</div>
                          <p className={mutedText}>{m.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
