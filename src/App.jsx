import React, { useState, useEffect, useMemo } from 'react';
import {
  Video,
  Sparkles,
  Palette,
  Image as ImageIcon,
  FileText,
  Brain,
  Languages,
  Menu,
  X,
  ArrowRight,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  CheckCircle2,
  Send,
  Globe,
  Play,
  Layers,
  Award,
  Clock,
  ShieldCheck,
  Zap,
  ChevronRight,
  Search,
  ChevronDown
} from 'lucide-react';

// ==========================================
// TRANSLATIONS DICTIONARY (EN / OM / AM)
// ==========================================
const translations = {
  en: {
    brand: 'YOMIYU',
    slogan: 'Smart Technology. Smarter Future.',
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      portfolio: 'Portfolio',
      skills: 'Skills',
      contact: 'Contact',
      cta: "Let's Talk"
    },
    hero: {
      badge: 'Available for Freelance & Agency Projects',
      greeting: 'Hi, I am',
      name: 'Yomiyu Wakgari',
      headline: 'Smart Technology. Smarter Future.',
      subheadline:
        'A creative digital strategist, multimedia editor, designer, and multilingual translator helping brands, creators, and businesses stand out globally.',
      primaryCta: 'Explore Services',
      secondaryCta: 'View Portfolio',
      metric1Label: 'Languages',
      metric1Value: '3 Native',
      metric2Label: 'Digital Services',
      metric2Value: '7+ Core',
      metric3Label: 'Quality Standard',
      metric3Value: '4K & AI'
    },
    about: {
      tag: 'ABOUT ME',
      title: 'Crafting Digital Experiences That Drive Results',
      p1: 'I am Yomiyu Wakgari, the founder and creative lead behind YOMIYU. Based in Addis Ababa, Ethiopia, and collaborating with clients worldwide, I combine modern creative artistry with smart AI-driven workflows.',
      p2: 'Whether you need scroll-stopping YouTube thumbnails, cinematic video editing, persuasive CVs, precision AI prompts, or seamless Afaan Oromo–Amharic–English translation, I deliver agency-grade quality with speed and reliability.',
      stats: [
        { value: '120+', label: 'Projects Delivered' },
        { value: '3', label: 'Fluent Languages' },
        { value: '100%', label: 'Client Satisfaction' },
        { value: '24/7', label: 'Creative Support' }
      ],
      values: [
        {
          title: 'Innovation First',
          desc: 'Leveraging modern AI and creative software to stay ahead of digital trends.'
        },
        {
          title: 'Global Quality',
          desc: 'International agency standards tailored to your unique brand voice.'
        },
        {
          title: 'Fast Turnaround',
          desc: 'Clear communication and on-time delivery without compromising quality.'
        }
      ]
    },
    services: {
      tag: 'OUR SERVICES',
      title: 'End-to-End Digital & Creative Solutions',
      subtitle: 'Tailored services designed to elevate your brand, content, and global reach.',
      inquireBtn: 'Request Service',
      items: [
        {
          id: 'video',
          icon: 'Video',
          title: 'Video Editing',
          desc: 'Cinematic cuts, color grading, sound design, motion captions, and pacing for YouTube, reels, and commercial brands.',
          accent: 'from-emerald-500/20 to-cyan-500/20'
        },
        {
          id: 'animation',
          icon: 'Sparkles',
          title: 'Animation Video Creation',
          desc: 'Engaging 2D explainer animations, logo reveals, kinetic typography, and promo visuals that simplify complex ideas.',
          accent: 'from-blue-500/20 to-emerald-500/20'
        },
        {
          id: 'design',
          icon: 'Palette',
          title: 'Logo & Graphic Design',
          desc: 'Distinctive brand identities, vector logos, social media kits, flyers, and visual systems built for modern audiences.',
          accent: 'from-emerald-500/20 to-blue-500/20'
        },
        {
          id: 'thumbnail',
          icon: 'ImageIcon',
          title: 'YouTube Thumbnail Design',
          desc: 'High-CTR, psychology-backed thumbnail compositions engineered to boost clicks and grow your channel faster.',
          accent: 'from-cyan-500/20 to-blue-500/20'
        },
        {
          id: 'cv',
          icon: 'FileText',
          title: 'Professional CV Writing',
          desc: 'ATS-friendly, executive-ready resumes and cover letters crafted to highlight your impact and land interviews.',
          accent: 'from-blue-500/20 to-cyan-500/20'
        },
        {
          id: 'ai',
          icon: 'Brain',
          title: 'AI Prompt Writing',
          desc: 'Precision-engineered prompts for ChatGPT, Midjourney, and automation workflows that unlock maximum AI productivity.',
          accent: 'from-emerald-500/20 to-teal-500/20'
        },
        {
          id: 'translation',
          icon: 'Languages',
          title: 'Afaan Oromo–Amharic–English Translation',
          desc: 'Accurate, culturally nuanced translation, localization, and proofreading across all three languages for business & media.',
          accent: 'from-teal-500/20 to-blue-500/20'
        }
      ]
    },
    portfolio: {
      tag: 'PORTFOLIO',
      title: 'Featured Creative Works',
      subtitle: 'A curated showcase of video, branding, thumbnail, AI, and multilingual projects.',
      viewDetails: 'View Project',
      close: 'Close Preview',
      categories: [
        { id: 'all', label: 'All Works' },
        { id: 'video', label: 'Video & Animation' },
        { id: 'design', label: 'Design & Branding' },
        { id: 'thumbnail', label: 'Thumbnails' },
        { id: 'ai', label: 'AI & Translation' }
      ],
      items: [
        {
          id: 1,
          category: 'video',
          title: 'Tech Launch Brand Film',
          client: 'FinTech Startup',
          year: '2026',
          tag: 'Video Editing',
          gradient: 'from-emerald-600 via-teal-700 to-slate-900',
          desc: 'High-energy 4K launch video featuring dynamic transitions, custom SFX, color grading, and crisp kinetic subtitles.',
          tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve']
        },
        {
          id: 2,
          category: 'design',
          title: 'Nova Digital Brand Identity',
          client: 'Nova Tech Agency',
          year: '2026',
          tag: 'Logo & Branding',
          gradient: 'from-blue-600 via-indigo-700 to-slate-900',
          desc: 'Complete brand architecture including minimalist geometric logo mark, typography system, and dark-mode UI guidelines.',
          tools: ['Illustrator', 'Photoshop', 'Figma']
        },
        {
          id: 3,
          category: 'thumbnail',
          title: 'High-CTR Creator Pack',
          client: 'Global Tech YouTuber',
          year: '2026',
          tag: 'YouTube Thumbnails',
          gradient: 'from-emerald-500 via-blue-600 to-slate-950',
          desc: 'Series of 15 viral-ready YouTube thumbnails that increased average channel CTR from 4.1% to 9.6%.',
          tools: ['Photoshop', 'Lighting FX', 'Color Theory']
        },
        {
          id: 4,
          category: 'video',
          title: 'SaaS Product Explainer',
          client: 'CloudFlow Ethiopia',
          year: '2025',
          tag: '2D Animation',
          gradient: 'from-cyan-600 via-blue-700 to-slate-900',
          desc: '90-second animated explainer breaking down cloud automation features into clear, engaging visual metaphors.',
          tools: ['After Effects', 'Illustrator', 'Motion Graphics']
        },
        {
          id: 5,
          category: 'ai',
          title: 'Enterprise AI Prompt Library',
          client: 'Remote Marketing Team',
          year: '2026',
          tag: 'AI Prompt Writing',
          gradient: 'from-teal-500 via-emerald-700 to-slate-950',
          desc: 'Custom library of 80+ structured prompts for copywriting, content calendars, SEO audits, and image generation.',
          tools: ['ChatGPT', 'Midjourney', 'Prompt Engineering']
        },
        {
          id: 6,
          category: 'ai',
          title: 'Trilingual App Localization',
          client: 'East Africa Digital Hub',
          year: '2025',
          tag: 'OM • AM • EN Translation',
          gradient: 'from-blue-500 via-emerald-600 to-slate-900',
          desc: 'Complete UI, onboarding, and marketing localization across English, Afaan Oromo, and Amharic with cultural precision.',
          tools: ['Afaan Oromo', 'Amharic', 'English']
        }
      ]
    },
    skills: {
      tag: 'SKILLS & TOOLS',
      title: 'Technical & Creative Arsenal',
      subtitle: 'Industry-standard software and multilingual expertise combined for superior output.',
      groups: [
        {
          title: 'Creative & Video',
          skills: [
            { name: 'Video Editing & Grading', level: 95 },
            { name: '2D Motion & Animation', level: 90 },
            { name: 'Sound Design & Captions', level: 88 }
          ],
          tools: ['Premiere Pro', 'After Effects', 'CapCut Pro', 'DaVinci Resolve']
        },
        {
          title: 'Design & Branding',
          skills: [
            { name: 'Logo & Brand Identity', level: 94 },
            { name: 'YouTube Thumbnails (CTR)', level: 96 },
            { name: 'Social Media Graphics', level: 92 }
          ],
          tools: ['Photoshop', 'Illustrator', 'Figma', 'Canva Pro']
        },
        {
          title: 'AI & Automation',
          skills: [
            { name: 'AI Prompt Engineering', level: 95 },
            { name: 'Content Workflow Automation', level: 89 },
            { name: 'Generative Visuals', level: 91 }
          ],
          tools: ['ChatGPT', 'Claude', 'Midjourney', 'Gemini']
        },
        {
          title: 'Languages & Writing',
          skills: [
            { name: 'Afaan Oromo (Native)', level: 100 },
            { name: 'Amharic (Fluent)', level: 98 },
            { name: 'English & CV Writing', level: 95 }
          ],
          tools: ['Localization', 'ATS Resumes', 'Copywriting', 'Proofreading']
        }
      ]
    },
    contact: {
      tag: 'GET IN TOUCH',
      title: "Let's Build Something Extraordinary",
      subtitle: 'Have a project in mind? Reach out via the form or connect directly using the details below.',
      info: {
        phoneLabel: 'Phone / WhatsApp',
        emailLabel: 'Direct Email',
        linkedinLabel: 'LinkedIn Profile',
        locationLabel: 'Location',
        locationValue: 'Addis Ababa, Ethiopia / Worldwide Remote'
      },
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Enter your name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        serviceLabel: 'Service Needed',
        servicePlaceholder: 'Select a service',
        messageLabel: 'Project Details',
        messagePlaceholder: 'Tell me about your project, goals, and timeline...',
        submitBtn: 'Send Message',
        sending: 'Sending...',
        successTitle: 'Message Sent Successfully!',
        successDesc: 'Thank you for reaching out to YOMIYU. Yomiyu Wakgari will respond to your inquiry shortly.',
        sendAnother: 'Send Another Message',
        errorRequired: 'Please fill in all required fields with a valid email.'
      }
    },
    footer: {
      rights: '© 2026 YOMIYU — Yomiyu Wakgari. All rights reserved.',
      quickLinks: 'Quick Links',
      connect: 'Connect'
    }
  },
  om: {
    brand: 'YOMIYU',
    slogan: 'Teeknooloojii Ammayyaa. Egeree Caalu.',
    nav: {
      home: 'Mana',
      about: 'Waa’ee Koo',
      services: 'Tajaajiloota',
      portfolio: 'Hojiiwwan',
      skills: 'Dandeettii',
      contact: 'Quunnamaa',
      cta: 'Haasofnu'
    },
    hero: {
      badge: 'Pirojektiiwwan Dhuunfaa fi Dhaabbataaf Qophii',
      greeting: 'Akkam, ani',
      name: 'Yoomiyuu Waqgaarii',
      headline: 'Teeknooloojii Ammayyaa. Egeree Caalu.',
      subheadline:
        'Ogeessa kalaqa dijitaalaa, gulaalaa viidiyoo, dizaayinaraa fi hiikaa afaanota sadii kan dhaabbilee fi uummatoota addunyaaf tajaajila qulqullina qabu kennu.',
      primaryCta: 'Tajaajiloota Ilaali',
      secondaryCta: 'Hojiiwwan Koo',
      metric1Label: 'Afaanota',
      metric1Value: '3 Sirriitti',
      metric2Label: 'Tajaajiloota',
      metric2Value: '7+ Olaanaa',
      metric3Label: 'Qulqullina',
      metric3Value: '4K & AI'
    },
    about: {
      tag: 'WAA’EE KOO',
      title: 'Muuxannoo Dijitaalaa Bu’aa Qabeessa Uumuu',
      p1: 'Ani Yoomiyuu Waqgaarii, hundeessaa fi hoogganaa kalaqa YOMIYU ti. Finfinnee, Itoophiyaa irraa maamiltoota addunyaa waliin hojjechaa, kalaqa ammayyaa fi teeknooloojii AI walitti qindeessa.',
      p2: 'Gulaallii viidiyoo, tambineelii YouTube, qophii CV, barreessa piroompitii AI yookaan hiika Afaan Oromoo–Amaariffaa–Ingiliffaa yoo barbaaddan qulqullina olaanaa fi saffisaan isiniif dhiyeessa.',
      stats: [
        { value: '120+', label: 'Pirojektiiwwan Xumuraman' },
        { value: '3', label: 'Afaanota Sirrii' },
        { value: '100%', label: 'Gammachuu Maamilaa' },
        { value: '24/7', label: 'Deeggarsa Kalaqaa' }
      ],
      values: [
        {
          title: 'Kalaqa Dura',
          desc: 'Teeknooloojii AI fi sooftiweerii ammayyaa fayyadamuun yeroo waliin deemuu.'
        },
        {
          title: 'Qulqullina Addunyaa',
          desc: 'Sadarkaa dhaabbata addunyaa maqaa fi ergaa keessan waliin walsimu.'
        },
        {
          title: 'Saffisa fi Amanamummaa',
          desc: 'Quunnamtii ifaa fi yeroo jedhametti qulqullinaan xumuruu.'
        }
      ]
    },
    services: {
      tag: 'TAJAAJILOOTA KEENYA',
      title: 'Furmaata Dijitaalaa Guutuu',
      subtitle: 'Tajaajiloota maqaa fi qabiyyee keessan sadarkaa addunyaatti ol guddisan.',
      inquireBtn: 'Tajaajila Gaafadhu',
      items: [
        {
          id: 'video',
          icon: 'Video',
          title: 'Gulaallii Viidiyoo',
          desc: 'Gulaallii viidiyoo qulqullina qabu, halluu sirreessuu, sagalee fi barreeffama socho’aa YouTube fi beeksisootaaf.',
          accent: 'from-emerald-500/20 to-cyan-500/20'
        },
        {
          id: 'animation',
          icon: 'Sparkles',
          title: 'Uumuu Viidiyoo Animaashinii',
          desc: 'Animaashinii 2D, loogoo socho’aa fi viidiyoo ibsaa yaadota walxaxaa salphaatti ibsan.',
          accent: 'from-blue-500/20 to-emerald-500/20'
        },
        {
          id: 'design',
          icon: 'Palette',
          title: 'Dizaayinii Loogoo fi Giraafiksii',
          desc: 'Eenyummaa maqaa addaa, loogoo, poostarii miidiyaa hawaasaa fi giraafiksii ammayyaa.',
          accent: 'from-emerald-500/20 to-blue-500/20'
        },
        {
          id: 'thumbnail',
          icon: 'ImageIcon',
          title: 'Dizaayinii Tambineelii YouTube',
          desc: 'Tambineelii xiyyeeffannoo harkisuufi daawwattoota hedduu gara chaanaalii keessanitti fidu.',
          accent: 'from-cyan-500/20 to-blue-500/20'
        },
        {
          id: 'cv',
          icon: 'FileText',
          title: 'Barreessa CV Ogummaa',
          desc: 'CV ammayyaa ATS waliin walsimuu fi carraa qaxarrii keessan guddisu qopheessuu.',
          accent: 'from-blue-500/20 to-cyan-500/20'
        },
        {
          id: 'ai',
          icon: 'Brain',
          title: 'Barreessa Piroompitii AI',
          desc: 'Piroompitiiwwan sirrii ChatGPT, Midjourney fi hojiiwwan AI bu’aa guddaa kennan qopheessuu.',
          accent: 'from-emerald-500/20 to-teal-500/20'
        },
        {
          id: 'translation',
          icon: 'Languages',
          title: 'Hiika Afaan Oromoo–Amaariffaa–Ingiliffaa',
          desc: 'Hiika sirrii, aadaa eeggate fi gulaallii barreeffamaa afaanota sadeen gidduutti.',
          accent: 'from-teal-500/20 to-blue-500/20'
        }
      ]
    },
    portfolio: {
      tag: 'HOJIIWWAN KOO',
      title: 'Hojiiwwan Kalaqaa Filataman',
      subtitle: 'Hojiiwwan viidiyoo, dizaayinii, tambineelii, AI fi hiika afaanii.',
      viewDetails: 'Bal’inaan Ilaali',
      close: 'Cufi',
      categories: [
        { id: 'all', label: 'Hunda' },
        { id: 'video', label: 'Viidiyoo & Animaashinii' },
        { id: 'design', label: 'Dizaayinii & Loogoo' },
        { id: 'thumbnail', label: 'Tambineelii' },
        { id: 'ai', label: 'AI & Hiika Afaanii' }
      ],
      items: [
        {
          id: 1,
          category: 'video',
          title: 'Viidiyoo Beeksisa Teeknooloojii',
          client: 'FinTech Startup',
          year: '2026',
          tag: 'Gulaallii Viidiyoo',
          gradient: 'from-emerald-600 via-teal-700 to-slate-900',
          desc: 'Viidiyoo 4K halluu fi sagalee ammayyaatiin qophaa’e kan dhiyeessa beeksisaaf oolu.',
          tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve']
        },
        {
          id: 2,
          category: 'design',
          title: 'Eenyummaa Maqaa Nova Digital',
          client: 'Nova Tech Agency',
          year: '2026',
          tag: 'Loogoo & Dizaayinii',
          gradient: 'from-blue-600 via-indigo-700 to-slate-900',
          desc: 'Loogoo ammayyaa, filannoo halluu fi qajeelfama dizaayinii guutuu dhaabbata teeknooloojiif.',
          tools: ['Illustrator', 'Photoshop', 'Figma']
        },
        {
          id: 3,
          category: 'thumbnail',
          title: 'Tambineelii YouTube CTR Olaanaa',
          client: 'Global Tech YouTuber',
          year: '2026',
          tag: 'Tambineelii',
          gradient: 'from-emerald-500 via-blue-600 to-slate-950',
          desc: 'Tambineeliiwwan 15 kan dhibbeentaa daawwannaa 4.1% irraa gara 9.6%tti guddisan.',
          tools: ['Photoshop', 'Lighting FX', 'Color Theory']
        },
        {
          id: 4,
          category: 'video',
          title: 'Viidiyoo Ibsaa SaaS',
          client: 'CloudFlow Ethiopia',
          year: '2025',
          tag: 'Animaashinii 2D',
          gradient: 'from-cyan-600 via-blue-700 to-slate-900',
          desc: 'Animaashinii sekondii 90 tajaajila teeknooloojii salphaatti ibsu.',
          tools: ['After Effects', 'Illustrator', 'Motion Graphics']
        },
        {
          id: 5,
          category: 'ai',
          title: 'Kuusaa Piroompitii AI',
          client: 'Remote Marketing Team',
          year: '2026',
          tag: 'Piroompitii AI',
          gradient: 'from-teal-500 via-emerald-700 to-slate-950',
          desc: 'Piroompitiiwwan 80+ hojii beeksisaa, barreeffamaa fi suuraa AI saffisiisan.',
          tools: ['ChatGPT', 'Midjourney', 'Prompt Engineering']
        },
        {
          id: 6,
          category: 'ai',
          title: 'Hiika App Afaanota Sadiin',
          client: 'East Africa Digital Hub',
          year: '2025',
          tag: 'Hiika OM • AM • EN',
          gradient: 'from-blue-500 via-emerald-600 to-slate-900',
          desc: 'Hiika qabiyyee app fi beeksisaa Afaan Oromoo, Amaariffaa fi Ingiliffaan.',
          tools: ['Afaan Oromo', 'Amharic', 'English']
        }
      ]
    },
    skills: {
      tag: 'DANDEETTII & MEESHAALEE',
      title: 'Dandeettii Teeknikaa fi Kalaqaa',
      subtitle: 'Sooftiweerii ammayyaa fi dandeettii afaanotaa qulqullina olaanaaf.',
      groups: [
        {
          title: 'Kalaqa & Viidiyoo',
          skills: [
            { name: 'Gulaallii Viidiyoo', level: 95 },
            { name: 'Animaashinii 2D', level: 90 },
            { name: 'Sagalee & Barreeffama', level: 88 }
          ],
          tools: ['Premiere Pro', 'After Effects', 'CapCut Pro', 'DaVinci Resolve']
        },
        {
          title: 'Dizaayinii & Loogoo',
          skills: [
            { name: 'Loogoo & Branding', level: 94 },
            { name: 'Tambineelii YouTube', level: 96 },
            { name: 'Giraafiksii Miidiyaa', level: 92 }
          ],
          tools: ['Photoshop', 'Illustrator', 'Figma', 'Canva Pro']
        },
        {
          title: 'AI & Otomashinii',
          skills: [
            { name: 'Barreessa Piroompitii AI', level: 95 },
            { name: 'Otomashinii Hojii', level: 89 },
            { name: 'Suuraa AI', level: 91 }
          ],
          tools: ['ChatGPT', 'Claude', 'Midjourney', 'Gemini']
        },
        {
          title: 'Afaanota & Barreessa',
          skills: [
            { name: 'Afaan Oromoo (Dhalootaa)', level: 100 },
            { name: 'Amaariffa (Sirriitti)', level: 98 },
            { name: 'Ingiliffa & CV', level: 95 }
          ],
          tools: ['Localization', 'ATS Resumes', 'Copywriting', 'Proofreading']
        }
      ]
    },
    contact: {
      tag: 'NU QUUNNAMAA',
      title: 'Waliin Hojii Dinqisiisaa Haa Uumnu',
      subtitle: 'Pirojektii qabduu? Unka armaan gadii guutaa yookaan kallattiin nu quunnamaa.',
      info: {
        phoneLabel: 'Bilbila / WhatsApp',
        emailLabel: 'Imeelii',
        linkedinLabel: 'LinkedIn',
        locationLabel: 'Teessoo',
        locationValue: 'Finfinnee, Itoophiyaa / Addunyaa Guutuu'
      },
      form: {
        nameLabel: 'Maqaa Guutuu',
        namePlaceholder: 'Maqaa keessan galchaa',
        emailLabel: 'Imeelii',
        emailPlaceholder: 'maamilaa@example.com',
        serviceLabel: 'Tajaajila Barbaaddan',
        servicePlaceholder: 'Tajaajila filadhaa',
        messageLabel: 'Bal’ina Pirojektii',
        messagePlaceholder: 'Waa’ee pirojektii keessanii nuuf barreessaa...',
        submitBtn: 'Ergaa Ergi',
        sending: 'Ergaa jira...',
        successTitle: 'Ergaan Keessan Milkaa’inaan Ergameera!',
        successDesc: 'YOMIYU quunnamuu keessaniif galatoomaa. Yoomiyuu Waqgaarii dhiyootti deebii isiniif kenna.',
        sendAnother: 'Ergaa Biroo Ergi',
        errorRequired: 'Maaloo iddoowwan hunda sirriitti guutaa.'
      }
    },
    footer: {
      rights: '© 2026 YOMIYU — Yoomiyuu Waqgaarii. Mirgi hundi eegamaadha.',
      quickLinks: 'Liinkiiwwan Ariifachiisaa',
      connect: 'Nu Hordofaa'
    }
  },
  am: {
    brand: 'YOMIYU',
    slogan: 'ብልህ ቴክኖሎጂ። የተሻለ መጪ ጊዜ።',
    nav: {
      home: 'መነሻ',
      about: 'ስለ እኔ',
      services: 'አገልግሎቶች',
      portfolio: 'ስራዎች',
      skills: 'ክህሎቶች',
      contact: 'ያግኙን',
      cta: 'እንነጋገር'
    },
    hero: {
      badge: 'ለፍሪላንስ እና ለኤጀንሲ ፕሮጀክቶች ዝግጁ',
      greeting: 'ሰላም፣ እኔ',
      name: 'ዮሚዩ ዋቅጋሪ',
      headline: 'ብልህ ቴክኖሎጂ። የተሻለ መጪ ጊዜ።',
      subheadline:
        'የፈጠራ ዲጂታል ባለሙያ፣ የቪዲዮ አርታኢ፣ ዲዛይነር እና የሶስት ቋንቋዎች አስተርጓሚ፤ ለብራንዶች እና ንግዶች ዓለም አቀፍ ደረጃ ያለው ስራ።',
      primaryCta: 'አገልግሎቶችን ይመልከቱ',
      secondaryCta: 'ስራዎችን ይመልከቱ',
      metric1Label: 'ቋንቋዎች',
      metric1Value: '3 ቋንቋዎች',
      metric2Label: 'አገልግሎቶች',
      metric2Value: '7+ ዋና ዋና',
      metric3Label: 'ጥራት',
      metric3Value: '4K & AI'
    },
    about: {
      tag: 'ስለ እኔ',
      title: 'ውጤታማ የዲጂታል ተሞክሮዎችን መፍጠር',
      p1: 'እኔ ዮሚዩ ዋቅጋሪ፣ የYOMIYU መስራች እና የፈጠራ መሪ ነኝ። መቀመጫዬን አዲስ አበባ፣ ኢትዮጵያ በማድረግ ከዓለም አቀፍ ደንበኞች ጋር በAI እና በዘመናዊ ዲዛይን እሰራለሁ።',
      p2: 'የቪዲዮ አርትኦት፣ የዩቲዩብ ታምብኔል፣ ፕሮፌሽናል CV፣ የAI ፕሮምፕት ጽሁፍ ወይም የአፋን ኦሮሞ–አማርኛ–እንግሊዝኛ ትርጉም ቢፈልጉ በከፍተኛ ጥራት እና ፍጥነት አቀርባለሁ።',
      stats: [
        { value: '120+', label: 'የተጠናቀቁ ፕሮጀክቶች' },
        { value: '3', label: 'የሚነገሩ ቋንቋዎች' },
        { value: '100%', label: 'የደንበኛ እርካታ' },
        { value: '24/7', label: 'የፈጠራ ድጋፍ' }
      ],
      values: [
        {
          title: 'ፈጠራ ቀዳሚ',
          desc: 'ዘመናዊ AI እና የዲዛይን ሶፍትዌሮችን በመጠቀም ሁልጊዜም ቀድሞ መገኘት።'
        },
        {
          title: 'ዓለም አቀፍ ጥራት',
          desc: 'ከብራንድዎ ማንነት ጋር የተጣጣመ ዓለም አቀፍ የኤጀንሲ ደረጃ ስራ።'
        },
        {
          title: 'ፈጣን አቅርቦት',
          desc: 'ጥራትን ሳይቀንስ ግልጽ ግንኙነት እና በሰዓቱ ማስረከብ።'
        }
      ]
    },
    services: {
      tag: 'አገልግሎቶቻችን',
      title: 'ሙሉ የዲጂታል እና የፈጠራ መፍትሄዎች',
      subtitle: 'ብራንድዎን እና ይዘትዎን ወደ ላቀ ደረጃ የሚያሳድጉ አገልግሎቶች።',
      inquireBtn: 'አገልግሎት ይጠይቁ',
      items: [
        {
          id: 'video',
          icon: 'Video',
          title: 'የቪዲዮ አርትኦት (Video Editing)',
          desc: 'ለዩቲዩብ፣ ሪልስ እና ማስታወቂያዎች ጥራት ያለው ቁርጥ፣ ቀለም ማስተካከል፣ ድምጽ እና የጽሁፍ ቅንብር።',
          accent: 'from-emerald-500/20 to-cyan-500/20'
        },
        {
          id: 'animation',
          icon: 'Sparkles',
          title: 'አኒሜሽን ቪዲዮ ፈጠራ',
          desc: 'ውስብስብ ሀሳቦችን በቀላሉ የሚያስረዱ 2D አኒሜሽኖች፣ ሎጎ እና የማስተዋወቂያ ቪዲዮዎች።',
          accent: 'from-blue-500/20 to-emerald-500/20'
        },
        {
          id: 'design',
          icon: 'Palette',
          title: 'ሎጎ እና ግራፊክ ዲዛይን',
          desc: 'ልዩ የብራንድ ማንነት፣ ሎጎ፣ የማህበራዊ ሚዲያ ፖስተሮች እና ዘመናዊ ግራፊክስ።',
          accent: 'from-emerald-500/20 to-blue-500/20'
        },
        {
          id: 'thumbnail',
          icon: 'ImageIcon',
          title: 'የዩቲዩብ ታምብኔል ዲዛይን',
          desc: 'የተመልካችን ቀልብ የሚስቡ እና የቻናልዎን እይታ (CTR) የሚጨምሩ ታምብኔሎች።',
          accent: 'from-cyan-500/20 to-blue-500/20'
        },
        {
          id: 'cv',
          icon: 'FileText',
          title: 'ፕሮፌሽናል CV ዝግጅት',
          desc: 'ለቃለ መጠይቅ የሚያበቁ ዘመናዊ እና ATS-ተስማሚ የስራ ማመልከቻ CV እና ደብዳቤዎች።',
          accent: 'from-blue-500/20 to-cyan-500/20'
        },
        {
          id: 'ai',
          icon: 'Brain',
          title: 'AI ፕሮምፕት ጽሁፍ',
          desc: 'ለChatGPT፣ Midjourney እና ለAI አውቶሜሽን ከፍተኛ ውጤት የሚያመጡ ትክክለኛ ፕሮምፕቶች።',
          accent: 'from-emerald-500/20 to-teal-500/20'
        },
        {
          id: 'translation',
          icon: 'Languages',
          title: 'አፋን ኦሮሞ–አማርኛ–እንግሊዝኛ ትርጉም',
          desc: 'ትክክለኛ፣ ባህላዊ ይዘቱን የጠበቀ ትርጉም እና አርትኦት በሶስቱም ቋንቋዎች።',
          accent: 'from-teal-500/20 to-blue-500/20'
        }
      ]
    },
    portfolio: {
      tag: 'ስራዎቻችን',
      title: 'የተመረጡ የፈጠራ ስራዎች',
      subtitle: 'የቪዲዮ፣ ዲዛይን፣ ታምብኔል፣ AI እና የትርጉም ስራዎች ስብስብ።',
      viewDetails: 'ዝርዝር ይመልከቱ',
      close: 'ዝጋ',
      categories: [
        { id: 'all', label: 'ሁሉም' },
        { id: 'video', label: 'ቪዲዮ እና አኒሜሽን' },
        { id: 'design', label: 'ዲዛይን እና ሎጎ' },
        { id: 'thumbnail', label: 'ታምብኔል' },
        { id: 'ai', label: 'AI እና ትርጉም' }
      ],
      items: [
        {
          id: 1,
          category: 'video',
          title: 'የቴክኖሎጂ ማስጀመሪያ ቪዲዮ',
          client: 'FinTech Startup',
          year: '2026',
          tag: 'ቪዲዮ አርትኦት',
          gradient: 'from-emerald-600 via-teal-700 to-slate-900',
          desc: 'በዘመናዊ ቀለም፣ ድምጽ እና ጽሁፍ የተቀነባበረ የ4K ማስተዋወቂያ ቪዲዮ።',
          tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve']
        },
        {
          id: 2,
          category: 'design',
          title: 'የኖቫ ዲጂታል ብራንድ ማንነት',
          client: 'Nova Tech Agency',
          year: '2026',
          tag: 'ሎጎ እና ዲዛይን',
          gradient: 'from-blue-600 via-indigo-700 to-slate-900',
          desc: 'ዘመናዊ ሎጎ፣ የቀለም ምርጫ እና ሙሉ የብራንድ መመሪያ።',
          tools: ['Illustrator', 'Photoshop', 'Figma']
        },
        {
          id: 3,
          category: 'thumbnail',
          title: 'ከፍተኛ CTR የዩቲዩብ ታምብኔሎች',
          client: 'Global Tech YouTuber',
          year: '2026',
          tag: 'ታምብኔል',
          gradient: 'from-emerald-500 via-blue-600 to-slate-950',
          desc: 'የቻናል እይታን ከ4.1% ወደ 9.6% ያሳደጉ 15 ታምብኔሎች።',
          tools: ['Photoshop', 'Lighting FX', 'Color Theory']
        },
        {
          id: 4,
          category: 'video',
          title: 'የSaaS ምርት ማብራሪያ',
          client: 'CloudFlow Ethiopia',
          year: '2025',
          tag: '2D አኒሜሽን',
          gradient: 'from-cyan-600 via-blue-700 to-slate-900',
          desc: 'የ90 ሰከንድ አኒሜሽን ቪዲዮ ውስብስብ ቴክኖሎጂን በቀላሉ የሚያስረዳ።',
          tools: ['After Effects', 'Illustrator', 'Motion Graphics']
        },
        {
          id: 5,
          category: 'ai',
          title: 'የAI ፕሮምፕት ስብስብ',
          client: 'Remote Marketing Team',
          year: '2026',
          tag: 'AI ፕሮምፕት',
          gradient: 'from-teal-500 via-emerald-700 to-slate-950',
          desc: 'ለጽሁፍ፣ SEO እና ምስል ፈጠራ የተዘጋጁ ከ80 በላይ ትክክለኛ ፕሮምፕቶች።',
          tools: ['ChatGPT', 'Midjourney', 'Prompt Engineering']
        },
        {
          id: 6,
          category: 'ai',
          title: 'የሶስት ቋንቋ መተግበሪያ ትርጉም',
          client: 'East Africa Digital Hub',
          year: '2025',
          tag: 'ትርጉም OM • AM • EN',
          gradient: 'from-blue-500 via-emerald-600 to-slate-900',
          desc: 'የመተግበሪያ እና የማስታወቂያ ይዘት ትርጉም በአፋን ኦሮሞ፣ አማርኛ እና እንግሊዝኛ።',
          tools: ['Afaan Oromo', 'Amharic', 'English']
        }
      ]
    },
    skills: {
      tag: 'ክህሎቶች እና መሳሪያዎች',
      title: 'የቴክኒክ እና የፈጠራ ብቃት',
      subtitle: 'ዘመናዊ ሶፍትዌሮች እና የቋንቋ ችሎታ ለላቀ ውጤት።',
      groups: [
        {
          title: 'ፈጠራ እና ቪዲዮ',
          skills: [
            { name: 'ቪዲዮ አርትኦት', level: 95 },
            { name: '2D አኒሜሽን', level: 90 },
            { name: 'ድምጽ እና ጽሁፍ', level: 88 }
          ],
          tools: ['Premiere Pro', 'After Effects', 'CapCut Pro', 'DaVinci Resolve']
        },
        {
          title: 'ዲዛይን እና ብራንዲንግ',
          skills: [
            { name: 'ሎጎ እና ብራንድ', level: 94 },
            { name: 'ዩቲዩብ ታምብኔል', level: 96 },
            { name: 'ማህበራዊ ሚዲያ ግራፊክስ', level: 92 }
          ],
          tools: ['Photoshop', 'Illustrator', 'Figma', 'Canva Pro']
        },
        {
          title: 'AI እና አውቶሜሽን',
          skills: [
            { name: 'AI ፕሮምፕት ጽሁፍ', level: 95 },
            { name: 'የስራ አውቶሜሽን', level: 89 },
            { name: 'AI ምስል ፈጠራ', level: 91 }
          ],
          tools: ['ChatGPT', 'Claude', 'Midjourney', 'Gemini']
        },
        {
          title: 'ቋንቋዎች እና ጽሁፍ',
          skills: [
            { name: 'አፋን ኦሮሞ (አፍ መፍቻ)', level: 100 },
            { name: 'አማርኛ (አቀላጥፌ)', level: 98 },
            { name: 'እንግሊዝኛ እና CV', level: 95 }
          ],
          tools: ['Localization', 'ATS Resumes', 'Copywriting', 'Proofreading']
        }
      ]
    },
    contact: {
      tag: 'ያግኙን',
      title: 'አብረን አስደናቂ ነገር እንስራ',
      subtitle: 'ፕሮጀክት አለዎት? ከታች ባለው ቅጽ ወይም በቀጥታ በስልክና ኢሜይል ያግኙን።',
      info: {
        phoneLabel: 'ስልክ / WhatsApp',
        emailLabel: 'ኢሜይል',
        linkedinLabel: 'LinkedIn',
        locationLabel: 'አድራሻ',
        locationValue: 'አዲስ አበባ፣ ኢትዮጵያ / ዓለም አቀፍ'
      },
      form: {
        nameLabel: 'ሙሉ ስም',
        namePlaceholder: 'ስምዎን ያስገቡ',
        emailLabel: 'ኢሜይል',
        emailPlaceholder: 'you@example.com',
        serviceLabel: 'የሚፈልጉት አገልግሎት',
        servicePlaceholder: 'አገልግሎት ይምረጡ',
        messageLabel: 'የፕሮጀክት ዝርዝር',
        messagePlaceholder: 'ስለ ፕሮጀክትዎ ይንገሩን...',
        submitBtn: 'መልእክት ላክ',
        sending: 'በመላክ ላይ...',
        successTitle: 'መልእክትዎ በተሳካ ሁኔታ ተልኳል!',
        successDesc: 'YOMIYUን ስላገኙ እናመሰግናለን። ዮሚዩ ዋቅጋሪ በቅርቡ ምላሽ ይሰጥዎታል።',
        sendAnother: 'ሌላ መልእክት ላክ',
        errorRequired: 'እባክዎ ሁሉንም አስፈላጊ መረጃዎች በትክክል ይሙሉ።'
      }
    },
    footer: {
      rights: '© 2026 YOMIYU — ዮሚዩ ዋቅጋሪ። መብቱ በህግ የተጠበቀ ነው።',
      quickLinks: 'ፈጣን አገናኞች',
      connect: 'ይከተሉን'
    }
  }
};

// ==========================================
// WORLD LANGUAGES LIST (100+ LANGUAGES)
// ==========================================
const RTL_CODES = new Set(['ar', 'he', 'ur', 'fa', 'ps', 'sd', 'yi', 'ku', 'ckb', 'ug']);

const WORLD_LANGUAGES = [
  { code: 'en', name: 'English', native: 'English', flag: '🇺🇸', instant: true },
  { code: 'om', name: 'Afaan Oromo', native: 'Afaan Oromoo', flag: '🇪🇹', instant: true },
  { code: 'am', name: 'Amharic', native: 'አማርኛ', flag: '🇪🇹', instant: true },
  { code: 'ar', name: 'Arabic', native: 'العربية', flag: '🇸🇦', rtl: true },
  { code: 'fr', name: 'French', native: 'Français', flag: '🇫🇷' },
  { code: 'es', name: 'Spanish', native: 'Español', flag: '🇪🇸' },
  { code: 'de', name: 'German', native: 'Deutsch', flag: '🇩🇪' },
  { code: 'pt', name: 'Portuguese', native: 'Português', flag: '🇧🇷' },
  { code: 'zh-CN', name: 'Chinese (Simplified)', native: '简体中文', flag: '🇨🇳' },
  { code: 'zh-TW', name: 'Chinese (Traditional)', native: '繁體中文', flag: '🇹🇼' },
  { code: 'ja', name: 'Japanese', native: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', native: '한국어', flag: '🇰🇷' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ru', name: 'Russian', native: 'Русский', flag: '🇷🇺' },
  { code: 'it', name: 'Italian', native: 'Italiano', flag: '🇮🇹' },
  { code: 'tr', name: 'Turkish', native: 'Türkçe', flag: '🇹🇷' },
  { code: 'sw', name: 'Swahili', native: 'Kiswahili', flag: '🇰🇪' },
  { code: 'nl', name: 'Dutch', native: 'Nederlands', flag: '🇳🇱' },
  { code: 'ti', name: 'Tigrinya', native: 'ትግርኛ', flag: '🇪🇷' },
  { code: 'so', name: 'Somali', native: 'Soomaali', flag: '🇸🇴' },
  { code: 'af', name: 'Afrikaans', native: 'Afrikaans', flag: '🇿🇦' },
  { code: 'sq', name: 'Albanian', native: 'Shqip', flag: '🇦🇱' },
  { code: 'hy', name: 'Armenian', native: 'Հայերեն', flag: '🇦🇲' },
  { code: 'az', name: 'Azerbaijani', native: 'Azərbaycan', flag: '🇦🇿' },
  { code: 'eu', name: 'Basque', native: 'Euskara', flag: '🇪🇸' },
  { code: 'be', name: 'Belarusian', native: 'Беларуская', flag: '🇧🇾' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', flag: '🇧🇩' },
  { code: 'bs', name: 'Bosnian', native: 'Bosanski', flag: '🇧🇦' },
  { code: 'bg', name: 'Bulgarian', native: 'Български', flag: '🇧🇬' },
  { code: 'ca', name: 'Catalan', native: 'Català', flag: '🇪🇸' },
  { code: 'ceb', name: 'Cebuano', native: 'Cebuano', flag: '🇵🇭' },
  { code: 'hr', name: 'Croatian', native: 'Hrvatski', flag: '🇭🇷' },
  { code: 'cs', name: 'Czech', native: 'Čeština', flag: '🇨🇿' },
  { code: 'da', name: 'Danish', native: 'Dansk', flag: '🇩🇰' },
  { code: 'eo', name: 'Esperanto', native: 'Esperanto', flag: '🌍' },
  { code: 'et', name: 'Estonian', native: 'Eesti', flag: '🇪🇪' },
  { code: 'tl', name: 'Filipino', native: 'Tagalog', flag: '🇵🇭' },
  { code: 'fi', name: 'Finnish', native: 'Suomi', flag: '🇫🇮' },
  { code: 'gl', name: 'Galician', native: 'Galego', flag: '🇪🇸' },
  { code: 'ka', name: 'Georgian', native: 'ქართული', flag: '🇬🇪' },
  { code: 'el', name: 'Greek', native: 'Ελληνικά', flag: '🇬🇷' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'ht', name: 'Haitian Creole', native: 'Kreyòl', flag: '🇭🇹' },
  { code: 'ha', name: 'Hausa', native: 'Hausa', flag: '🇳🇬' },
  { code: 'haw', name: 'Hawaiian', native: 'ʻŌlelo Hawaiʻi', flag: '🇺🇸' },
  { code: 'he', name: 'Hebrew', native: 'עברית', flag: '🇮🇱', rtl: true },
  { code: 'hu', name: 'Hungarian', native: 'Magyar', flag: '🇭🇺' },
  { code: 'is', name: 'Icelandic', native: 'Íslenska', flag: '🇮🇸' },
  { code: 'ig', name: 'Igbo', native: 'Igbo', flag: '🇳🇬' },
  { code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia', flag: '🇮🇩' },
  { code: 'ga', name: 'Irish', native: 'Gaeilge', flag: '🇮🇪' },
  { code: 'jv', name: 'Javanese', native: 'Basa Jawa', flag: '🇮🇩' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'kk', name: 'Kazakh', native: 'Қазақ', flag: '🇰🇿' },
  { code: 'km', name: 'Khmer', native: 'ខ្មែរ', flag: '🇰🇭' },
  { code: 'rw', name: 'Kinyarwanda', native: 'Ikinyarwanda', flag: '🇷🇼' },
  { code: 'ku', name: 'Kurdish', native: 'Kurdî', flag: '🌍', rtl: true },
  { code: 'ky', name: 'Kyrgyz', native: 'Кыргызча', flag: '🇰🇬' },
  { code: 'lo', name: 'Lao', native: 'ລາວ', flag: '🇱🇦' },
  { code: 'la', name: 'Latin', native: 'Latina', flag: '🌍' },
  { code: 'lv', name: 'Latvian', native: 'Latviešu', flag: '🇱🇻' },
  { code: 'lt', name: 'Lithuanian', native: 'Lietuvių', flag: '🇱🇹' },
  { code: 'lb', name: 'Luxembourgish', native: 'Lëtzebuergesch', flag: '🇱🇺' },
  { code: 'mk', name: 'Macedonian', native: 'Македонски', flag: '🇲🇰' },
  { code: 'mg', name: 'Malagasy', native: 'Malagasy', flag: '🇲🇬' },
  { code: 'ms', name: 'Malay', native: 'Bahasa Melayu', flag: '🇲🇾' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', flag: '🇮🇳' },
  { code: 'mt', name: 'Maltese', native: 'Malti', flag: '🇲🇹' },
  { code: 'mi', name: 'Maori', native: 'Te Reo Māori', flag: '🇳🇿' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', flag: '🇮🇳' },
  { code: 'mn', name: 'Mongolian', native: 'Монгол', flag: '🇲🇳' },
  { code: 'my', name: 'Myanmar (Burmese)', native: 'မြန်မာ', flag: '🇲🇲' },
  { code: 'ne', name: 'Nepali', native: 'नेपाली', flag: '🇳🇵' },
  { code: 'no', name: 'Norwegian', native: 'Norsk', flag: '🇳🇴' },
  { code: 'ny', name: 'Chichewa', native: 'ChiCheŵa', flag: '🇲🇼' },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
  { code: 'ps', name: 'Pashto', native: 'پښتو', flag: '🇦🇫', rtl: true },
  { code: 'fa', name: 'Persian (Farsi)', native: 'فارسی', flag: '🇮🇷', rtl: true },
  { code: 'pl', name: 'Polish', native: 'Polski', flag: '🇵🇱' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'ro', name: 'Romanian', native: 'Română', flag: '🇷🇴' },
  { code: 'sm', name: 'Samoan', native: 'Gagana Sāmoa', flag: '🇼🇸' },
  { code: 'gd', name: 'Scots Gaelic', native: 'Gàidhlig', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' },
  { code: 'sr', name: 'Serbian', native: 'Српски', flag: '🇷🇸' },
  { code: 'st', name: 'Sesotho', native: 'Sesotho', flag: '🇱🇸' },
  { code: 'sn', name: 'Shona', native: 'ChiShona', flag: '🇿🇼' },
  { code: 'sd', name: 'Sindhi', native: 'سنڌي', flag: '🇵🇰', rtl: true },
  { code: 'si', name: 'Sinhala', native: 'සිංහල', flag: '🇱🇰' },
  { code: 'sk', name: 'Slovak', native: 'Slovenčina', flag: '🇸🇰' },
  { code: 'sl', name: 'Slovenian', native: 'Slovenščina', flag: '🇸🇮' },
  { code: 'su', name: 'Sundanese', native: 'Basa Sunda', flag: '🇮🇩' },
  { code: 'sv', name: 'Swedish', native: 'Svenska', flag: '🇸🇪' },
  { code: 'tg', name: 'Tajik', native: 'Тоҷикӣ', flag: '🇹🇯' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', flag: '🇮🇳' },
  { code: 'tt', name: 'Tatar', native: 'Татарча', flag: '🌍' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', flag: '🇮🇳' },
  { code: 'th', name: 'Thai', native: 'ไทย', flag: '🇹🇭' },
  { code: 'tk', name: 'Turkmen', native: 'Türkmençe', flag: '🇹🇲' },
  { code: 'uk', name: 'Ukrainian', native: 'Українська', flag: '🇺🇦' },
  { code: 'ur', name: 'Urdu', native: 'اردو', flag: '🇵🇰', rtl: true },
  { code: 'ug', name: 'Uyghur', native: 'ئۇيغۇرچە', flag: '🌍', rtl: true },
  { code: 'uz', name: 'Uzbek', native: 'Oʻzbek', flag: '🇺🇿' },
  { code: 'vi', name: 'Vietnamese', native: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'cy', name: 'Welsh', native: 'Cymraeg', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿' },
  { code: 'xh', name: 'Xhosa', native: 'isiXhosa', flag: '🇿🇦' },
  { code: 'yi', name: 'Yiddish', native: 'ייִדיש', flag: '🌍', rtl: true },
  { code: 'yo', name: 'Yoruba', native: 'Yorùbá', flag: '🇳🇬' },
  { code: 'zu', name: 'Zulu', native: 'isiZulu', flag: '🇿🇦' }
];

const SERVICE_ICONS = {
  Video,
  Sparkles,
  Palette,
  ImageIcon,
  FileText,
  Brain,
  Languages
};

// Main Application Component
export default function App() {
  const [lang, setLang] = useState('en');
  const [langModalOpen, setLangModalOpen] = useState(false);
  const [langSearch, setLangSearch] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('idle');
  const [formError, setFormError] = useState('');

  const t = translations[lang] || translations.en;
  const activeLangObj = WORLD_LANGUAGES.find((l) => l.code === lang) || WORLD_LANGUAGES[0];
  const isRTL = RTL_CODES.has(lang);

  const filteredLanguages = useMemo(() => {
    const q = langSearch.trim().toLowerCase();
    if (!q) return WORLD_LANGUAGES;
    return WORLD_LANGUAGES.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.native.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q)
    );
  }, [langSearch]);

  const filteredPortfolio = useMemo(() => {
    if (activeCategory === 'all') return t.portfolio.items;
    return t.portfolio.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, t.portfolio.items]);

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRTL]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const linkId = 'yomiyu-multi-fonts';
    let link = document.getElementById(linkId);
    if (!link) {
      link = document.createElement('link');
      link.id = linkId;
      link.href =
        'https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&family=Noto+Sans+Ethiopic:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Sans+KR:wght@400;500;700&family=Noto+Sans+SC:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }

    const styleId = 'yomiyu-gt-style';
    let style = document.getElementById(styleId);
    if (!style) {
      style = document.createElement('style');
      style.id = styleId;
      style.innerHTML = `
        .goog-te-banner-frame.skiptranslate, .goog-te-gadget { display: none !important; }
        body { top: 0px !important; }
      `;
      document.head.appendChild(style);
    }

    const scriptId = 'yomiyu-gt-script';
    if (!document.getElementById(scriptId)) {
      window.googleTranslateElementInit = () => {
        if (window.google?.translate?.TranslateElement) {
          new window.google.translate.TranslateElement(
            { pageLanguage: 'en', autoDisplay: false },
            'google_translate_element'
          );
        }
      };
      const gtScript = document.createElement('script');
      gtScript.id = scriptId;
      gtScript.src =
        'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      gtScript.async = true;
      document.body.appendChild(gtScript);
    }
  }, []);

  const handleSelectLanguage = (code) => {
    setLang(code);
    setLangModalOpen(false);
    setLangSearch('');
    setMobileMenuOpen(false);

    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
      combo.value = code === 'en' || code === 'om' || code === 'am' ? '' : code;
      combo.dispatchEvent(new Event('change'));
    }
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    if (!formData.name.trim() || !formData.email.includes('@') || !formData.message.trim()) {
      setFormError(t.contact.form.errorRequired);
      setFormStatus('error');
      return;
    }
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', service: '', message: '' });
    }, 900);
  };

  return (
    <div
      className="min-h-screen bg-[#020617] text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200 relative overflow-x-hidden"
      style={{
        fontFamily:
          "'Plus Jakarta Sans', 'Noto Sans Ethiopic', 'Noto Sans Arabic', 'Noto Sans SC', 'Noto Sans JP', 'Noto Sans KR', 'Noto Sans Devanagari', sans-serif"
      }}
    >
      <div id="google_translate_element" className="hidden" />

      {/* Ambient Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-emerald-500/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[550px] h-[550px] rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute bottom-0 left-1/4 w-[480px] h-[480px] rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      {/* Navigation Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#020617]/85 backdrop-blur-xl border-b border-white/10 shadow-lg py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2.5 group focus:outline-none cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-blue-600 p-[1.5px]">
              <div className="w-full h-full rounded-[10px] bg-[#060b19] flex items-center justify-center">
                <span className="font-extrabold text-lg bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
                  Y
                </span>
              </div>
            </div>
            <div className="text-left">
              <span className="block font-extrabold text-lg tracking-wider text-white leading-none">
                {t.brand}
              </span>
              <span className="hidden sm:block text-[10px] font-medium text-emerald-400 tracking-widest uppercase mt-0.5">
                Digital Agency
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
            {[
              ['home', t.nav.home],
              ['about', t.nav.about],
              ['services', t.nav.services],
              ['portfolio', t.nav.portfolio],
              ['skills', t.nav.skills],
              ['contact', t.nav.contact]
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="hover:text-emerald-400 transition-colors cursor-pointer"
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center bg-white/5 border border-white/10 rounded-full p-1">
              {[
                { code: 'en', label: 'EN' },
                { code: 'om', label: 'OM' },
                { code: 'am', label: 'አማ' }
              ].map((item) => (
                <button
                  key={item.code}
                  onClick={() => handleSelectLanguage(item.code)}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    lang === item.code
                      ? 'bg-gradient-to-r from-emerald-500 to-blue-500 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setLangModalOpen(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 border border-white/15 hover:border-emerald-400/50 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer"
            >
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>{activeLangObj.flag}</span>
              <span className="max-w-[90px] truncate">{activeLangObj.native}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="px-5 py-2.5 rounded-full text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:brightness-110 transition-all cursor-pointer flex items-center gap-1.5"
            >
              {t.nav.cta}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setLangModalOpen(true)}
              className="px-2.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-emerald-400 flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{activeLangObj.flag}</span>
              <span>{activeLangObj.code.toUpperCase()}</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-3 mx-4 rounded-2xl bg-[#0a1128]/95 backdrop-blur-xl border border-white/10 p-5 shadow-2xl space-y-2">
            {[
              ['home', t.nav.home],
              ['about', t.nav.about],
              ['services', t.nav.services],
              ['portfolio', t.nav.portfolio],
              ['skills', t.nav.skills],
              ['contact', t.nav.contact]
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="block w-full text-left py-2.5 px-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-emerald-400"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section id="home" className="pt-32 pb-20 lg:pt-40 lg:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <Zap className="w-3.5 h-3.5" />
              {t.hero.badge}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              {t.hero.headline}
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              {t.hero.greeting} <span className="text-emerald-400 font-bold">{t.hero.name}</span> — {t.hero.subheadline}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => scrollToSection('services')}
                className="px-6 py-3.5 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:brightness-110 transition-all cursor-pointer flex items-center gap-2"
              >
                {t.hero.primaryCta}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollToSection('portfolio')}
                className="px-6 py-3.5 rounded-xl font-semibold text-white bg-white/5 border border-white/15 hover:bg-white/10 transition-all cursor-pointer"
              >
                {t.hero.secondaryCta}
              </button>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-4">
              <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">{t.about.tag}</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">{t.about.title}</h2>
              <p className="text-slate-300 leading-relaxed">{t.about.p1}</p>
              <p className="text-slate-400 leading-relaxed">{t.about.p2}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {t.about.stats.map((s, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="text-3xl font-extrabold text-emerald-400">{s.value}</div>
                  <div className="text-xs text-slate-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">{t.services.tag}</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">{t.services.title}</h2>
            <p className="text-slate-400 text-sm">{t.services.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.services.items.map((item) => {
              const Icon = SERVICE_ICONS[item.icon] || Sparkles;
              return (
                <div
                  key={item.id}
                  className={`p-6 rounded-2xl bg-gradient-to-br ${item.accent} border border-white/10 flex flex-col justify-between space-y-4`}
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-emerald-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, service: item.title }));
                      scrollToSection('contact');
                    }}
                    className="text-xs font-bold text-emerald-300 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    {t.services.inquireBtn}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">{t.portfolio.tag}</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">{t.portfolio.title}</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {t.portfolio.categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                    activeCategory === cat.id
                      ? 'bg-emerald-400 text-slate-950'
                      : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPortfolio.map((proj) => (
              <div
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className="group rounded-2xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-emerald-400/40 cursor-pointer transition-all"
              >
                <div className={`h-40 bg-gradient-to-br ${proj.gradient} p-5 flex flex-col justify-between`}>
                  <span className="self-start px-3 py-1 rounded-full bg-black/40 text-xs font-semibold text-white">
                    {proj.tag}
                  </span>
                  <ExternalLink className="w-4 h-4 text-white/80 self-end" />
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">{proj.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">{t.skills.tag}</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">{t.skills.title}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {t.skills.groups.map((grp, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
                <h3 className="font-bold text-white">{grp.title}</h3>
                <div className="space-y-3">
                  {grp.skills.map((sk, j) => (
                    <div key={j} className="space-y-1">
                      <div className="flex justify-between text-xs text-slate-300">
                        <span>{sk.name}</span>
                        <span className="text-emerald-400 font-semibold">{sk.level}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                          style={{ width: `${sk.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">{t.contact.tag}</span>
              <h2 className="text-3xl font-extrabold text-white">{t.contact.title}</h2>
              <p className="text-sm text-slate-400">{t.contact.subtitle}</p>
              <div className="space-y-3 pt-2 text-sm text-slate-300">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>+251 901 541 216</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-emerald-400" />
                  <span>yomiifmartu18@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>{t.contact.info.locationValue}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {formStatus === 'success' ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h3 className="text-xl font-bold text-white">{t.contact.form.successTitle}</h3>
                  <p className="text-sm text-slate-300">{t.contact.form.successDesc}</p>
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="px-5 py-2.5 rounded-xl bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer"
                  >
                    {t.contact.form.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
                  {formError && <p className="text-xs text-rose-400">{formError}</p>}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder={t.contact.form.namePlaceholder}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-400"
                    />
                    <input
                      type="email"
                      placeholder={t.contact.form.emailPlaceholder}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder={t.contact.form.servicePlaceholder}
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-400"
                  />
                  <textarea
                    rows={4}
                    placeholder={t.contact.form.messagePlaceholder}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-400"
                  />
                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="w-full py-3.5 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    {formStatus === 'sending' ? t.contact.form.sending : t.contact.form.submitBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 text-center text-xs text-slate-400">
        {t.footer.rights}
      </footer>

      {/* World Languages Modal */}
      {langModalOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setLangModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[82vh] flex flex-col rounded-3xl bg-[#0a1128] border border-white/15 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Globe className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-white">Select World Language</h3>
              </div>
              <button
                onClick={() => setLangModalOpen(false)}
                className="p-2 rounded-full bg-white/5 text-slate-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 border-b border-white/10">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  value={langSearch}
                  onChange={(e) => setLangSearch(e.target.value)}
                  placeholder="Search language..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>
            <div className="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {filteredLanguages.map((item) => (
                <button
                  key={item.code}
                  onClick={() => handleSelectLanguage(item.code)}
                  className={`flex items-center justify-between p-3 rounded-xl border text-left cursor-pointer ${
                    lang === item.code
                      ? 'bg-emerald-500/20 border-emerald-400 text-white'
                      : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <span className="text-xs font-bold truncate">
                    {item.flag} {item.native}
                  </span>
                  {lang === item.code && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Portfolio Preview Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-[#0a1128] border border-white/15 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`h-40 bg-gradient-to-br ${selectedProject.gradient} p-6 flex justify-between items-start`}>
              <span className="px-3 py-1 rounded-full bg-black/40 text-xs font-semibold text-white">
                {selectedProject.tag}
              </span>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-full bg-black/40 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-xl font-bold text-white">{selectedProject.title}</h3>
              <p className="text-sm text-slate-300">{selectedProject.desc}</p>
              <button
                onClick={() => {
                  const tag = selectedProject.tag;
                  setSelectedProject(null);
                  setFormData((prev) => ({ ...prev, service: tag }));
                  scrollToSection('contact');
                }}
                className="w-full py-3 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 cursor-pointer"
              >
                {t.services.inquireBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
