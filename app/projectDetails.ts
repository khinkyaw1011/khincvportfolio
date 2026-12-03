// Extra case-study content for the project detail page.
//
// Projects come from Strapi, which only has title, description, image, url, dates and category.
// Anything below is added on top, matched by the project's Strapi documentId.
// If Strapi later gets fields with the same names (overviewEn, overviewJa, techStack, features, highlights,
// githubUrl), the Strapi value is used instead.

export type Bilingual<T> = { en: T; ja: T };

export type ProjectFeature = {
  title: string; // bold lead-in
  text: string;
};

export type ProjectDetails = {
  // Optional English overview. When empty, English shows the Strapi description as is.
  overviewEn?: string;
  // Japanese overview. When empty, Japanese also shows the Strapi description.
  overviewJa?: string;
  techStack?: string[];
  features?: Bilingual<ProjectFeature[]>;
  highlights?: Bilingual<string>;
  githubUrl?: string;
};

export const projectDetails: Record<string, ProjectDetails> = {
  // My Money Manager
  yrvd6soakuik634zkvv5x2ao: {
    overviewJa: "収入・支出・予算・貯金目標をリアルタイムで管理できる、フルスタックの家計管理ダッシュボードです。PayPal などの外貨建て取引は自動で日本円に換算され、インタラクティブなグラフで毎月のお金の流れをひと目で確認できます。",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Recharts",
      "Prisma",
      "PostgreSQL",
      "Auth.js",
      "Zod",
    ],
    features: {
      en: [
        {
          title: "Automated Currency Conversion to JPY",
          text: "Transactions in foreign currencies, such as PayPal payments, are converted to Japanese yen automatically, so every total is in one currency.",
        },
        {
          title: "Interactive 6-Month Cash Flow & Category Charts",
          text: "Charts show income versus expenses over the last six months and a breakdown by category, making spending trends easy to spot.",
        },
        {
          title: "Budget & Saving Goals Tracking",
          text: "Set monthly budgets and saving goals, then follow progress at a glance as new transactions come in.",
        },
        {
          title: "Unified Transaction Ledger",
          text: "All recent income and expenses in one clear list, so nothing gets lost between accounts.",
        },
      ],
      ja: [
        {
          title: "日本円への自動通貨換算",
          text: "PayPal などの外貨建て取引を自動で日本円に換算し、すべての合計をひとつの通貨で確認できます。",
        },
        {
          title: "6か月間のキャッシュフロー・カテゴリ別グラフ",
          text: "過去6か月の収入と支出の推移や、カテゴリ別の内訳をグラフで表示し、支出の傾向をすぐに把握できます。",
        },
        {
          title: "予算・貯金目標の管理",
          text: "毎月の予算や貯金目標を設定し、取引が増えるたびに進捗をひと目で確認できます。",
        },
        {
          title: "統合された取引履歴",
          text: "最近の収入と支出をひとつの一覧にまとめ、複数の口座の取引も見落としません。",
        },
      ],
    },
    highlights: {
      en: "Money is never stored or calculated as JavaScript floating-point numbers. Amounts are saved as PostgreSQL NUMERIC values, calculated with decimal.js and passed between server and client as strings, which avoids rounding errors in totals and currency conversion. Every form is validated with Zod on both the client and the server, and each database query is scoped to the signed-in user through Auth.js. Building this project taught me how to design a reliable data model for financial data and how to turn raw numbers into clear, useful charts with Recharts.",
      ja: "金額は JavaScript の浮動小数点数で保存・計算せず、PostgreSQL の NUMERIC 型で保存し、decimal.js で計算して、サーバーとクライアント間では文字列としてやり取りしています。これにより、合計や通貨換算での丸め誤差を防いでいます。すべてのフォームはクライアントとサーバーの両方で Zod によって検証し、データベースへのクエリは Auth.js でログイン中のユーザーのデータだけに限定しています。このプロジェクトを通じて、お金のデータを安全に扱うためのデータ設計と、Recharts を使って数字を分かりやすいグラフにする方法を学びました。",
    },
    githubUrl: "https://github.com/khinkyaw1011/money-manager",
  },

  // Perfect Rental
  wh1edvuh20to025r5swfgat1: {
    overviewEn:
      "A full-stack property rental platform that connects renters with property owners, featuring location-based search, property type filtering, bookmarking, and listing management.",
    overviewJa:
      "借主と物件オーナーをつなぐフルスタックの賃貸物件検索プラットフォームです。エリア検索、物件タイプ別フィルタリング、お気に入り保存、物件掲載管理機能を備えています。",
    techStack: [
      "Next.js",
      "React",
      "JavaScript",
      "Tailwind CSS",
      "MongoDB",
      "Mongoose",
      "NextAuth.js",
      "Cloudinary",
      "Mapbox",
    ],
    features: {
      en: [
        {
          title: "Advanced Property Search & Filtering",
          text: "Search properties by city, state, or zip code and filter across Apartments, Studios, Condos, Houses, Cabins/Cottages, Lofts, and Rooms.",
        },
        {
          title: "Dual-Role Experience (Renter & Owner)",
          text: "Renters can browse and bookmark favorite listings, while property owners can list and manage short-term or long-term rentals.",
        },
        {
          title: "Authentication & Protected Routes",
          text: "Secure user login/registration to manage saved properties and owner listings.",
        },
        {
          title: "Responsive Property Detail Views",
          text: "Clean property cards and detailed listing pages with amenities, pricing, and owner contact options.",
        },
      ],
      ja: [
        {
          title: "高度な物件検索・フィルタリング",
          text: "都市名・州・郵便番号でのエリア検索に加え、アパート・スタジオ・コンドミニアム・一戸建て・ロフトなど多様な物件タイプで絞り込み可能。",
        },
        {
          title: "借主・オーナー双方に対応したUI",
          text: "借主は物件の閲覧・ブックマークができ、オーナーは短期・長期賃貸物件の新規登録や管理が可能。",
        },
        {
          title: "ユーザー認証・マイページ機能",
          text: "ログイン機能により、お気に入り物件の保存や掲載物件の編集・管理を安全に実行。",
        },
        {
          title: "レスポンシブな物件詳細ページ",
          text: "設備情報、賃料、オーナーへの問い合わせ導線を見やすく整理したUI設計。",
        },
      ],
    },
    highlights: {
      en: "Designed flexible multi-parameter search queries to combine keyword location matching with property category filters smoothly, while structuring reusable UI components for both renter discovery and owner listing workflows.",
      ja: "キーワードによるエリア検索と物件カテゴリーの複合フィルタリングをスムーズに処理するクエリ設計を行い、借主向け検索画面とオーナー向け管理画面で再利用性の高いコンポーネント構成を実現しました。",
    },
    githubUrl: "https://github.com/khinkyaw1011/Property-Pluse",
  },

  // Crypto Dash Project
  yw2gbke7y9sgeuobm016kxv9: {
    overviewEn:
      "A responsive cryptocurrency market dashboard built with React that fetches live market prices, 24-hour percentage changes, and market capitalization rankings with instant filtering and sorting.",
    overviewJa:
      "リアルタイムの暗号資産価格、24時間変動率、時価総額ランキングを一覧表示できるReact製ダッシュボードです。銘柄検索・表示件数切り替え・ソート機能により、市場動向を素早く確認できます。",
    techStack: [
      "React",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "Chart.js",
      "CoinGecko REST API",
    ],
    features: {
      en: [
        {
          title: "Real-Time Market Data",
          text: "Displays live prices, 24-hour price change percentages (color-coded for gains and losses), and total market cap across top cryptocurrencies (Bitcoin, Ethereum, Tether, BNB, Solana, etc.).",
        },
        {
          title: "Instant Search & Filtering",
          text: "Filter coins dynamically by name or ticker symbol (e.g., BTC, ETH, SOL) without page reloads.",
        },
        {
          title: "Flexible Sorting & Pagination Controls",
          text: "Sort cryptocurrencies by Market Cap (High to Low / Low to High) or price metrics, and customize the number of displayed coins (Show: 10, etc.).",
        },
        {
          title: "Dark-Themed Card Grid UI",
          text: "Clean, high-contrast dark dashboard interface designed for quick scanning of financial metrics across desktop and mobile screens.",
        },
      ],
      ja: [
        {
          title: "リアルタイム市場データ表示",
          text: "ビットコイン（BTC）、イーサリアム（ETH）、ソラナ（SOL）など主要銘柄の現在価格・24時間変動率（上昇/下落の色分け表示）・時価総額をリアルタイム取得。",
        },
        {
          title: "インクリメンタル検索・フィルタリング",
          text: "銘柄名やティッカーシンボルを入力するだけで、該当する暗号資産を即座に絞り込み表示。",
        },
        {
          title: "ソート・表示件数カスタマイズ",
          text: "時価総額順（高い順・低い順）などの並び替えや、1画面あたりの表示件数（10件〜）の切り替えに対応。",
        },
        {
          title: "視認性の高いダークUIカード設計",
          text: "数値データが見やすいダークテーマのレスポンシブカードレイアウトを採用。",
        },
      ],
    },
    highlights: {
      en: "Managed asynchronous API fetching, loading/error states, and derived client-side filtering and sorting logic cleanly in React so search and sort interactions feel instantaneous without redundant network requests.",
      ja: "外部暗号資産APIからの非同期データ取得とローディング・エラーハンドリングを実装し、取得済みデータに対するクライアント側の検索・ソート処理を最適化することで、ストレスのない高速なUI操作を実現しました。",
    },
    githubUrl: "https://github.com/khinkyaw1011/simple-crypto-price-listing-app",
  },

  // Skyloom 3D Drone Show
  y59vvkv2t0r6ekjmt70k0u7p: {
    overviewEn:
      "A browser-based virtual 3D drone show studio that lets users design, choreograph, and preview thousands of synchronized drones in real time—with zero installation or hardware required.",
    overviewJa:
      "数千機のドローンによる3Dフォーメーションショーをブラウザ上でデザイン・振り付け・リアルタイムプレビューできるバーチャルスタジオです。アプリのインストールやアカウント登録不要で直感的に体験できます。",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Three.js / WebGL",
      "React Three Fiber",
      "GSAP",
      "Zustand",
      "Tailwind CSS",
      "next-intl",
    ],
    features: {
      en: [
        {
          title: "Interactive 3D Night-Sky Viewport",
          text: "Orbit, zoom, and pan around 3,000+ simulated drones performing smooth mid-air transitions in a real-time 3D scene.",
        },
        {
          title: "Preset & Custom 3D Formations",
          text: "Switch between choreographed 3D formations (such as Saturn, Wave, and custom shapes) with real-time playback controls (Play, Pause, Speed, and Reset).",
        },
        {
          title: "Multi-Angle Camera & Landmark Views",
          text: "Explore the show from different perspectives (Crowd, Walk, Close-up, Orbit) alongside illuminated 3D environment landmarks (Tower, Pagoda, Ferris Wheel, Bridge, Mountain).",
        },
        {
          title: "Bilingual Interface (EN / 日本語)",
          text: "Instant in-app language switching and zero-setup browser execution.",
        },
      ],
      ja: [
        {
          title: "インタラクティブな3Dナイトスカイビューポート",
          text: "3,000機以上のバーチャルドローンが夜空で立体的に変化する様子を、360度自由な視点操作（回転・ズーム・移動）で鑑賞可能。",
        },
        {
          title: "多彩な3Dフォーメーションと再生コントロール",
          text: "土星（Saturn）やウェーブなどの立体フォーメーション切り替えに加え、再生・一時停止・速度調整をリアルタイムに操作。",
        },
        {
          title: "マルチカメラ視点＆ランドマーク演出",
          text: "観客視点・ウォーク・クローズアップ・オービットなどのカメラ切り替えや、タワー・五重塔・観覧車・橋・山などの背景ランドマーク表示に対応。",
        },
        {
          title: "日英バイリンガルUI・インストール不要",
          text: "アプリ内で英語と日本語をすぐに切り替え可能。インストールや設定は不要で、ブラウザからすぐに体験できます。",
        },
      ],
    },
    highlights: {
      en: "Built the 3D scene with React Three Fiber on top of Three.js so thousands of drones can be rendered and animated smoothly in real time in the browser. Formation changes use GSAP for timeline-based transitions, shared playback state (play, pause, speed and camera mode) is managed with Zustand, and the whole interface is localized in English and Japanese with next-intl. This project taught me how to keep a heavy 3D scene responsive while still offering simple, intuitive controls.",
      ja: "Three.js をベースに React Three Fiber で3Dシーンを構築し、数千機のドローンをブラウザ上でリアルタイムかつ滑らかに描画・アニメーションできるようにしました。フォーメーションの切り替えには GSAP によるタイムラインアニメーションを使い、再生・一時停止・速度・カメラモードなどの状態は Zustand で一元管理しています。UI は next-intl で日本語と英語に対応しました。重い3Dシーンを快適に動かしながら、シンプルで直感的な操作性を両立する方法を学びました。",
    },
    githubUrl: "https://github.com/khinkyaw1011/3D-drone-show",
  },

  // Simple Portfolio Website
  w3nibwt02b2zan8acna2zvcs: {
    overviewEn:
      "An early practice portfolio website built with React.js to explore responsive UI layouts, smooth section navigation, and modular component architecture. (Note: Experience metrics and testimonials shown are placeholder data for UI demonstration.)",
    overviewJa:
      "レスポンシブUIレイアウトやコンポーネント設計の基礎を学ぶために、React.jsを用いて制作した初期の練習用ポートフォリオサイトです。（※掲載されている経歴数値やクライアントの声はUIデモ用のダミーデータです）",
    techStack: [
      "React.js",
      "JavaScript",
      "Vite",
      "Sass (SCSS)",
      "Framer Motion",
      "HTML5",
      "CSS3",
      "Responsive Web Design",
    ],
    features: {
      en: [
        {
          title: "Clean Hero & Personal Branding Section",
          text: "Features a warm, high-readability hero layout with personal introduction, contact CTA, and profile presentation.",
        },
        {
          title: "Multi-Section Single-Page Navigation",
          text: "Smoothly structured sections covering Services, Experience, Portfolio Showcase, and Testimonials.",
        },
        {
          title: "Modular Component Architecture",
          text: "Built reusable UI blocks for service cards, experience timelines, and testimonial sliders to practice clean frontend separation.",
        },
        {
          title: "Mobile-First Responsive Layout",
          text: "Adapts navigation menus, grids, and typography cleanly across mobile, tablet, and desktop viewports.",
        },
      ],
      ja: [
        {
          title: "親しみやすいヒーローセクション設計",
          text: "温かみのある配色と視認性の高いタイポグラフィで、自己紹介・連絡先・プロフィールをわかりやすく配置。",
        },
        {
          title: "シングルページ構成のセクションナビゲーション",
          text: "Services（提供スキル）、Experience（経歴）、Portfolio（制作実績）、Testimonials（お客様の声）を整理した構成。",
        },
        {
          title: "再利用可能なコンポーネント設計",
          text: "カードUIやセクションブロックをコンポーネント単位で分割し、保守性の高いフロントエンド構造を実践。",
        },
        {
          title: "マルチデバイス対応のレスポンシブデザイン",
          text: "スマートフォン・タブレット・PCの各画面サイズに合わせてレイアウトとナビゲーションが自動調整。",
        },
      ],
    },
    highlights: {
      en: "Served as a foundational milestone in mastering component-based frontend development, translating a static visual mockup into interactive React components with clean spacing and responsive breakpoints.",
      ja: "コンポーネント指向のフロントエンド開発の基礎を固める第一歩として、デザインカンプから余白バランスやレスポンシブブレークポイントを意識しながらReactコンポーネントへ落とし込みました。",
    },
    githubUrl: "https://github.com/khinkyaw1011/portfolio",
  },

  // ProStore
  g8zuktdl2vdtutsfdrq882l4: {
    overviewEn:
      "A full-stack clothing e-commerce store with product search, a shopping cart, a complete checkout flow with PayPal and Stripe payments, order tracking, and an admin dashboard for managing products, orders, and users.",
    overviewJa:
      "商品検索、ショッピングカート、PayPal・Stripe 決済に対応した購入フロー、注文履歴、そして商品・注文・ユーザーを管理できる管理者ダッシュボードを備えた、フルスタックのアパレル EC サイトです。",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Prisma",
      "PostgreSQL",
      "NextAuth.js",
      "Stripe",
      "PayPal",
      "UploadThing",
      "Resend",
      "Zod",
      "Recharts",
      "Jest",
    ],
    features: {
      en: [
        {
          title: "Product Catalog & Search",
          text: "Browse products, open detail pages by slug, and search and filter the catalog to find items quickly.",
        },
        {
          title: "Cart & Step-by-Step Checkout",
          text: "Add items to the cart, then move through shipping address, payment method, and order review before placing the order.",
        },
        {
          title: "PayPal & Stripe Payments",
          text: "Pay with PayPal or a card through Stripe. A Stripe webhook confirms each payment and marks the order as paid.",
        },
        {
          title: "Admin Dashboard",
          text: "Admins see a sales overview with charts, create and edit products with image uploads, and manage orders and users.",
        },
        {
          title: "User Accounts & Order History",
          text: "Sign up and sign in, update the profile, and check past orders and their status at any time.",
        },
        {
          title: "Order Emails",
          text: "Customers receive an email receipt after a successful purchase, built with React Email and sent through Resend.",
        },
      ],
      ja: [
        {
          title: "商品一覧・検索",
          text: "商品一覧や商品詳細ページを閲覧でき、検索・絞り込みで目的の商品をすばやく見つけられます。",
        },
        {
          title: "カートとステップ形式の購入手続き",
          text: "カートに商品を追加し、配送先住所、支払い方法、注文内容の確認を順番に進めて注文を確定できます。",
        },
        {
          title: "PayPal・Stripe 決済",
          text: "PayPal または Stripe によるカード決済に対応。Stripe の Webhook で支払いを確認し、注文を支払い済みに更新します。",
        },
        {
          title: "管理者ダッシュボード",
          text: "売上の概要をグラフで確認でき、画像アップロード付きの商品登録・編集、注文やユーザーの管理ができます。",
        },
        {
          title: "ユーザーアカウント・注文履歴",
          text: "会員登録・ログイン、プロフィールの編集、過去の注文とそのステータスの確認ができます。",
        },
        {
          title: "注文確認メール",
          text: "購入完了後、React Email で作成したレシートメールを Resend 経由でお客様に送信します。",
        },
      ],
    },
    highlights: {
      en: "The hardest part was making payments reliable. Instead of trusting the browser after checkout, the order is marked as paid only when PayPal confirms the capture or Stripe's webhook reports a successful payment. Checkout forms are validated with Zod and React Hook Form, routes are protected by role with NextAuth.js so only admins can open the dashboard, and the data layer is built with Prisma on PostgreSQL. This project taught me how a real online store fits together, from cart to payment to the admin side.",
      ja: "最も苦労したのは決済の信頼性です。購入後にブラウザの情報をそのまま信用するのではなく、PayPal の決済確定や Stripe の Webhook で支払い成功を確認できた場合にのみ、注文を支払い済みにしています。購入フォームは Zod と React Hook Form で検証し、NextAuth.js のロール管理で管理者だけがダッシュボードにアクセスできるようにしました。データ層は Prisma と PostgreSQL で構築しています。このプロジェクトを通じて、カートから決済、管理画面まで、実際の EC サイトがどのように成り立っているかを学びました。",
    },
    githubUrl: "https://github.com/khinkyaw1011/prostore-Market",
  },
};
