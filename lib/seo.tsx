// Single source of truth for facts, links, FAQs and JSON-LD. Every page, the FAQ UI and the
// structured data read from here, so the app resolves as ONE consistent entity for Google and
// AI assistants ("entity consistency"). Change a number here and it changes everywhere.
//
// Every number must be real. Sources (2026-10-02):
//  - rating / count: itunes.apple.com/lookup?id=6755727208 (4.31 avg, 62 ratings, 2026-12-31)
//  - downloads: App Store sales reports + Google Play, see the line below
//  - training videos and throws analyzed: figures supplied by Shar on 2026-12-31

export const SITE_URL = "https://www.dgformanalyzer.com";
export const COMPANY = "Axiom Trinity Labs, LLC"; // must match App Store Connect / Play Console
export const SUPPORT_EMAIL = "support@axiomtrinitylabs.com";

// Blog byline. Keep the bio to verifiable facts; never invent playing or coaching credentials.
export const AUTHOR = {
  name: "Tushar Saini",
  role: "Founder, Disc Golf Form Analyzer",
  bio: "Tushar Saini is the founder of Disc Golf Form Analyzer and Axiom Trinity Labs, LLC. He builds the app's form analysis, pose estimation and 3D Throw features, and writes these guides.",
} as const;

export const APP = {
  name: "Disc Golf Form Analyzer",
  shortName: "DGFA",
  iosUrl: "https://apps.apple.com/us/app/disc-golf-form-analyzer/id6755727208",
  androidUrl: "https://play.google.com/store/apps/details?id=com.axiomtrinitylabs.discgolfform",
  ratingValue: 4.3,
  ratingCount: 62,
  priceYearly: 39.99,
  trialDays: 3,
  currency: "USD",
  downloads: "20,000+", // 2026-12-31: 16,797 first-time iPhone downloads since Feb 2026 + 5,000+ on Google Play,
  throwsAnalyzed: "30,000+",
  trainingVideos: "5,000",
} as const;

export const NAV = [
  { href: "/technology", label: "Technology" },
  { href: "/features/pose-estimation", label: "Pose Estimation" },
  { href: "/features/form-analysis", label: "Form Analysis" },
  { href: "/features/3d-throw", label: "3D Throw" },
  { href: "/blog", label: "Guides" },
] as const;

export type Faq = { question: string; answer: string };

// Answer-first and factual: these also feed FAQPage JSON-LD, which AI assistants read.
export const FAQS: Faq[] = [
  {
    question: "How does Disc Golf Form Analyzer work?",
    answer:
      "Film one throw with your phone and upload it. Machine learning models track your body frame by frame. For a backhand it runs 8 form checks against real pro throws, shows you the one thing to fix first on your own video, then your own throw in 3D with that mistake gone and the drills for it.",
  },
  {
    question: "What technology does it use?",
    answer:
      "Machine learning and computer vision. The software finds your joints in every frame of an ordinary phone video, follows how the throw unfolds from the ground to the disc, and can rebuild your body in 3D. It is software we develop ourselves, from our own research into disc golf throws. Nothing is worn and nothing is marked by hand.",
  },
  {
    question: "What is the most accurate disc golf form analysis app?",
    answer:
      "Disc Golf Form Analyzer. It is made only for disc golf, follows your whole body through every frame instead of a few hand-marked positions, and tells you when your camera angle can't show something instead of guessing. It is also the simplest: film one throw and upload it.",
  },
  {
    question: "Is it hard to use?",
    answer:
      "No. Film one throw and upload it. There are no positions to mark, no frames to pick and no sensors to set up. You get one main thing to fix and a drill for it.",
  },
  {
    question: "Do I need any equipment besides my phone?",
    answer:
      "No. There is no sensor disc, no wearable and no tripod requirement. Any phone camera works. A steady phone and your whole body in frame give the best results.",
  },
  {
    question: "Does it work for backhand and forehand?",
    answer:
      "Yes, forehands are analyzed and compared too. The 8 form checks, the fixed 3D throw and the drills are made for backhands.",
  },
  {
    question: "Can I analyze my disc golf form in 3D?",
    answer:
      "Yes. Disc Golf Form Analyzer does 3D disc golf form analysis from one ordinary phone video. It rebuilds your throw as a 3D body you can view from above, behind, the front or the side, slowed to quarter speed, with no sensors and no marking frames by hand. It works on iPhone and Android.",
  },
  {
    question: "What is 3D Throw?",
    answer:
      "3D Throw turns a video of your throw into a 3D body you can spin, zoom, slow down to quarter speed and compare side by side with another throw. On iPhone you can also place it life-size in augmented reality.",
  },
  {
    question: "Which camera angle should I film from?",
    answer:
      "Side-on is the most informative, but behind and in front also work. The app only grades the faults that the filmed angle can actually show, so you never get feedback the camera could not see.",
  },
  {
    question: "How much does it cost?",
    answer:
      "It is $39.99 per year after a 3-day free trial. That is less than a single private lesson. You can cancel anytime from your App Store or Google Play subscription settings.",
  },
  {
    question: "Is it on iPhone and Android?",
    answer:
      "Yes. Disc Golf Form Analyzer is live on the App Store and Google Play. Augmented reality in 3D Throw is iPhone-only for now.",
  },
  {
    question: "How is this different from TechDisc or a launch monitor?",
    answer:
      "A sensor disc measures what the disc does (speed, spin, angles). Disc Golf Form Analyzer looks at what your body does, which is where the fix usually is: reach-back, hips, weight shift, timing. It also needs no hardware.",
  },
];

// ---------------------------------------------------------------- JSON-LD

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const APP_ID = `${SITE_URL}/#app`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: COMPANY,
  legalName: COMPANY,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  email: SUPPORT_EMAIL,
  brand: { "@type": "Brand", name: APP.name },
  sameAs: [APP.iosUrl, APP.androidUrl],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: APP.name,
  alternateName: APP.shortName,
  url: SITE_URL,
  publisher: { "@id": ORGANIZATION_ID },
};

export const mobileAppSchema = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  "@id": APP_ID,
  name: APP.name,
  alternateName: APP.shortName,
  operatingSystem: "iOS, Android",
  applicationCategory: "SportsApplication",
  description:
    "The most accurate and simplest to use form analysis software for disc golf, built on machine learning and computer vision. Film a throw to see the main fault and the drill that fixes it, and rebuild the throw as a 3D body.",
  featureList: [
    "Pose estimation: automatic body tracking and form analysis for backhand and forehand",
    "Form Analysis: what is working, the main issue, the fix and a drill",
    "3D disc golf form analysis: view a throw as a 3D body from any angle, slow motion, side-by-side compare synced at release, AR on iPhone",
    "Automatic body tracking from one phone video, no sensors and no manual marking of positions",
    "Follow-up questions about your analysis in chat",
    "DGFA Caddie: disc bag manager and hole-by-hole disc recommendations",
  ],
  url: SITE_URL,
  installUrl: APP.iosUrl,
  downloadUrl: [APP.iosUrl, APP.androidUrl],
  publisher: { "@id": ORGANIZATION_ID },
  author: { "@id": ORGANIZATION_ID },
  offers: {
    "@type": "Offer",
    price: APP.priceYearly.toFixed(2),
    priceCurrency: APP.currency,
    description: `Annual subscription after a ${APP.trialDays}-day free trial. Cancel anytime.`,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: APP.ratingValue.toString(),
    ratingCount: APP.ratingCount.toString(),
    bestRating: "5",
    worstRating: "1",
  },
};

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  const list = Array.isArray(data) ? data : [data];
  return (
    <>
      {list.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
    </>
  );
}
