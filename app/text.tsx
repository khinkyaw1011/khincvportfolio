import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "ja";

const translations = {
  en: {
    "nav.brand": "PORTFOLIO OF KHIN",
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.menu": "Menu",

    "hero.title": "Hey, I'm Khin Theigar Kyaw",
    "hero.text": "Here, I share my recent projects,creative experiments, and ideas that I have been working on. Take a look around and discover what I've been creating.",
    "hero.viewProjects": "View Projects",
    "hero.contactMe": "Contact Me",
    "hero.welcome": "Welcome to my world",
    "hero.greeting": "Hi, I'm",
    "hero.name": "Khin Theigar Kyaw",
    "hero.nameSuffix": "",
    "hero.rolePrefix": "a",
    "hero.role": "Web Developer.",
    "hero.findMe": "Find with me",
    "hero.bestSkill": "Best skill on",


    "home.portfolioLabel": "Visit my portfolio",
    "home.skillsLabel": "Skills",
    "home.featured": "Featured Projects",
    "home.skills": "Tech I Use",

    "aboutPreview.title": "👋 About Me",
    "aboutPreview.text": "I’m an AI Systems student at Nihon Kogakuin College in Japan who loves building clean, responsive web applications and turning ideas into real-world code.",
    "aboutPreview.more": "Learn More About Me",

    "about.title": "Hey, I'm Khin Theigar Kyaw",
    "about.pitch":
      "I'm from Myanmar, now studying AI Systems at Nihon Kougakuin College in Japan. My interest is creating responsive web applications and keep learning new technologies to turn ideas into real products.",
    "about.journey.title": "My Journey",
    "about.journey.uni.period": "2016 – 2020",
    "about.journey.uni.place": "Computer University (Myanmar)",
    "about.journey.uni.text": "Studied Computer Science, built a foundation in programming, and discovered my interest in web development.",
    "about.journey.lang.period": "2024 – 2026",
    "about.journey.lang.place": "Japanese Language School (Japan)",
    "about.journey.lang.text": "Focused on intensive Japanese study and reached JLPT N2 level.",
    "about.journey.college.period": "2026 – Present",
    "about.journey.college.place": "Nihon Kougakuin College (AI Systems Dept.)",
    "about.journey.college.text": "Deepening my skills in AI development and modern full-stack web technologies.",
    "about.tech.frontend": "Frontend",
    "about.tech.backend": "Backend & Database",
    "about.tech.tools": "Languages & Tools",
    "about.profile.title": "Profile Details",
    "about.profile.name": "Name",
    "about.profile.nationality": "Nationality",
    "about.profile.school": "School",
    "about.profile.major": "Major",
    "about.profile.languages": "Languages",
    "about.profile.goal": "Career Goal",
    "about.profile.nameValue": "KHIN THEIGAR KYAW（キン・ティンガー・チョー）",
    "about.profile.nationalityValue": "Myanmar",
    "about.profile.schoolValue": "Nihon Kogakuin College（日本工学院専門学校）",
    "about.profile.majorValue": "AI Systems（AIシステム科）",
    "about.profile.languagesValue": "Myanmar (Native), Japanese N2, English (Conversational)",
    "about.profile.goalValue": "Full-Stack Web Developer creating intuitive & accessible web applications",

    "projects.title": "Projects",
    "projects.all": "All",
    "projects.back": "Back to projects",
    "projects.view": "View Project ➜",
    "projects.present": "Present",
    "projects.github": "GitHub / Source Code",
    "projects.techStack": "Tech Stack",
    "projects.features": "Key Features",
    "projects.highlights": "Technical Highlights & What I Learned",


    "contact.title": "Hello! Contact Me",
    "contact.name": "Full Name",
    "contact.infoTitle": "Contact Info",
    "contact.location": "Location",
    "contact.locationValue": "Yokohama / Tokyo, Japan",
    "contact.availability": "Status",
    "contact.availabilityValue": "Student",
    "contact.github": "GitHub",
    "contact.namePlaceholder": "Your name",
    "contact.emailPlaceholder": "you@example.com",
    "contact.subjectPlaceholder": "What is this about?",
    "contact.messagePlaceholder": "Write your message here...",
    "contact.sending": "Sending...",
    "contact.successTitle": "Thank you for your message!",
    "contact.successText": "I’ve received it and will get back to you as soon as I can.",
    "contact.sendAnother": "Send another message",
    "contact.error": "Sorry, something went wrong. Please try again, or email me directly.",
    "contact.email": "Email",
    "contact.subject": "Subject",
    "contact.message": "Message",
    "contact.send": "Send Message",

    "notFound.title": "Page Not Found",
    "notFound.text": "Sorry, the page you are looking for does not exist",
    "notFound.home": "Go Home",

    "common.loading": "Loading...",
    "footer.tagline": "AI Systems student at Nihon Kogakuin College, building clean and responsive web applications.",
    "footer.menu": "Menu",
    "footer.rights": "All rights reserved.",
  },
  ja: {
    "nav.brand": "Khin のポートフォリオ",
    "nav.home": "ホーム",
    "nav.projects": "プロジェクト",
    "nav.about": "私について",
    "nav.contact": "お問い合わせ",
    "nav.menu": "メニュー",

    "hero.title": "こんにちは、Khin Theigar Kyaw です。",
    "hero.text": "ここでは、これまでに取り組んできた最近のプロジェクトやクリエイティブな実験、アイデアを紹介しています。ぜひゆっくりご覧いただき、私が制作してきたものを発見してみてください。",
    "hero.viewProjects": "プロジェクトを見る",
    "hero.contactMe": "お問い合わせ",
    "hero.welcome": "ようこそ",
    "hero.greeting": "こんにちは、",
    "hero.name": "Khin Theigar Kyaw",
    "hero.nameSuffix": " です。",
    "hero.rolePrefix": "",
    "hero.role": "Web開発者です。",
    "hero.findMe": "SNS",
    "hero.bestSkill": "得意なスキル",


    "home.portfolioLabel": "ポートフォリオ",
    "home.skillsLabel": "スキル",
    "home.featured": "注目のプロジェクト",
    "home.skills": "使用している技術",

    "aboutPreview.title": "👋 私について",
    "aboutPreview.text": "日本工学院専門学校 AIシステム科の学生です。使いやすく洗練されたWebアプリケーションの開発や、アイデアをコードで形にすることが大好きです。",
    "aboutPreview.more": "詳しく見る",

    "about.title": "こんにちは、Khin です",
    "about.pitch":
      "ミャンマー出身で、現在は日本工学院専門学校のAIシステム科で学んでいます。使いやすくレスポンシブなWebアプリケーションの開発が得意で、新しい技術を学びながらアイデアを形にしています。",
    "about.journey.title": "これまでの歩み",
    "about.journey.uni.period": "2016 – 2020",
    "about.journey.uni.place": "コンピュータ大学（ミャンマー）",
    "about.journey.uni.text": "コンピュータサイエンスを専攻し、プログラミングの基礎を身につける中で、Web開発に興味を持つようになりました。",
    "about.journey.lang.period": "2024 – 2026",
    "about.journey.lang.place": "日本語学校（日本）",
    "about.journey.lang.text": "日本語の勉強に集中し、日本語能力試験 N2 レベルに到達しました。",
    "about.journey.college.period": "2026 – 現在",
    "about.journey.college.place": "日本工学院専門学校（AIシステム科）",
    "about.journey.college.text": "AI開発や最新のフルスタックWeb技術について、専門的に学んでいます。",
    "about.tech.frontend": "フロントエンド",
    "about.tech.backend": "バックエンド・データベース",
    "about.tech.tools": "言語・ツール",
    "about.profile.title": "プロフィール",
    "about.profile.name": "氏名",
    "about.profile.nationality": "国籍",
    "about.profile.school": "学校",
    "about.profile.major": "専攻",
    "about.profile.languages": "言語・スキル",
    "about.profile.goal": "キャリア目標",
    "about.profile.nameValue": "KHIN THEIGAR KYAW（キン・ティンガー・チョー）",
    "about.profile.nationalityValue": "ミャンマー",
    "about.profile.schoolValue": "日本工学院専門学校",
    "about.profile.majorValue": "AIシステム科",
    "about.profile.languagesValue": "ミャンマー語（ネイティブ）、日本語 N2、英語（日常会話）、HTML/CSS、JavaScript、Python、React.js、GitHub",
    "about.profile.goalValue": "東京で、直感的でアクセシブルなWebアプリケーションを作るフルスタックWeb開発者",

    "projects.title": "プロジェクト",
    "projects.all": "すべて",
    "projects.back": "プロジェクト一覧に戻る",
    "projects.view": "プロジェクトを見る ➜",
    "projects.present": "現在",
    "projects.github": "GitHub・ソースコード",
    "projects.techStack": "使用技術",
    "projects.features": "主な機能",
    "projects.highlights": "工夫した点・学び",


    "contact.title": "こんにちは！お問い合わせ",
    "contact.name": "お名前",
    "contact.infoTitle": "連絡先",
    "contact.location": "所在地",
    "contact.locationValue": "日本・横浜 / 東京",
    "contact.availability": "ステータス",
    "contact.availabilityValue": "学生",
    "contact.github": "GitHub",
    "contact.namePlaceholder": "山田 太郎",
    "contact.emailPlaceholder": "you@example.com",
    "contact.subjectPlaceholder": "お問い合わせの件名",
    "contact.messagePlaceholder": "メッセージをご記入ください...",
    "contact.sending": "送信中...",
    "contact.successTitle": "メッセージありがとうございます！",
    "contact.successText": "内容を確認のうえ、できるだけ早くご連絡いたします。",
    "contact.sendAnother": "別のメッセージを送る",
    "contact.error": "送信できませんでした。もう一度お試しいただくか、メールで直接ご連絡ください。",
    "contact.email": "メールアドレス",
    "contact.subject": "件名",
    "contact.message": "メッセージ",
    "contact.send": "送信する",

    "notFound.title": "ページが見つかりません",
    "notFound.text": "お探しのページは存在しません",
    "notFound.home": "ホームに戻る",

    "common.loading": "読み込み中...",
    "footer.tagline": "日本工学院専門学校 AIシステム科の学生。使いやすく洗練されたWebアプリケーションを開発しています。",
    "footer.menu": "メニュー",
    "footer.rights": "All rights reserved.",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["en"];

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
  formatDate: (date: string | Date) => string;
  formatDateRange: (start?: string | null, end?: string | null) => string;
};

const STORAGE_KEY = "lang";

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Load the saved language after the page loads in the browser
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "ja") setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  };

  const t = (key: TranslationKey) => translations[lang][key] ?? translations.en[key];

  const formatDate = (date: string | Date) =>
    new Date(date).toLocaleDateString(lang === "ja" ? "ja-JP" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      // Strapi dates like "2026-11-12" have no time; read them in UTC so the day never shifts
      timeZone: "UTC",
    });

  // "Nov 12, 2026 – Dec 1, 2026", "Nov 12, 2026 – Present", or "" when there is no start date
  const formatDateRange = (start?: string | null, end?: string | null) => {
    if (!start) return "";
    return `${formatDate(start)} – ${end ? formatDate(end) : t("projects.present")}`;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, formatDate, formatDateRange }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
