"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Locale = "en" | "mm";

type CopyMap = {
  announcement: string;
  announcementCta: string;
  nav: Record<string, string>;
  getInTouch: string;
  heroTitleTop: string;
  heroTitleBottom: string;
  heroEyebrow: string;
  heroLines: [string, string, string];
  heroHighlightTag: string;
  aerialEyebrow: string;
  aerialTitle: string;
  aerialSubtitle: string;
  aerialCta: string;
  missionHeadline: string;
  ctaHeading: string;
  ctaSubtitle: string;
  ctaButton: string;
};

const translations: Record<Locale, CopyMap> = {
  en: {
    announcement: "MIEPS Archives & Research Hub — Exploring Earth & Planetary Sciences",
    announcementCta: "Explore Conferences",
    nav: {
      "/": "Home",
      "/about": "About",
      "/research": "Research",
      "/education": "Education",
      "/conferences": "Conferences",
      "/earthquake-safety": "Safety",
      "/contact": "Contact",
    },
    getInTouch: "Get in Touch",
    heroTitleTop: "EARTH & PLANETARY",
    heroTitleBottom: "SCIENCES",
    heroEyebrow: "Explore the Earth",
    heroLines: [
      "Understanding our planet.",
      "Protecting Myanmar’s future.",
      "Science grounded in nature.",
    ],
    heroHighlightTag: "Featured Program",
    aerialEyebrow: "In the heart of Myanmar",
    aerialTitle: "From river basins to active faults.",
    aerialSubtitle: "Where tectonic memory meets living landscapes across Southeast Asia.",
    aerialCta: "Explore Our Research",
    missionHeadline: "Decoding the Earth, one layer at a time.",
    ctaHeading: "Join us in understanding the Earth.",
    ctaSubtitle:
      "Connect with Myanmar’s geoscience community, international advisors, educators, and students building resilient scientific knowledge.",
    ctaButton: "Get in Touch",
  },
  mm: {
    announcement: "MIEPS သုတေသနနှင့် ပညာရေးဗဟိုဌာန — ကမ္ဘာမြေနှင့် ဂြိုဟ်သိပ္ပံလေ့လာရေး",
    announcementCta: "ညီလာခံများ ကြည့်ရှုရန်",
    nav: {
      "/": "ပင်မ",
      "/about": "အကြောင်းအရာ",
      "/research": "သုတေသန",
      "/education": "ပညာရေး",
      "/conferences": "ညီလာခံများ",
      "/earthquake-safety": "ငလျင်ဘေးကင်းရေး",
      "/contact": "ဆက်သွယ်ရန်",
    },
    getInTouch: "ဆက်သွယ်ရန်",
    heroTitleTop: "ကမ္ဘာမြေနှင့် ဂြိုဟ်",
    heroTitleBottom: "သိပ္ပံပညာ",
    heroEyebrow: "ကမ္ဘာမြေကို စူးစမ်းလေ့လာပါ",
    heroLines: [
      "ကမ္ဘာမြေကို နက်နဲစွာ နားလည်ခြင်း။",
      "မြန်မာနိုင်ငံ၏ အနာဂတ်ကို ကာကွယ်ခြင်း။",
      "သဘာဝတရားအပေါ် အခြေခံသော သိပ္ပံပညာ။",
    ],
    heroHighlightTag: "အထူးသင်တန်းမှတ်တမ်း",
    aerialEyebrow: "မြန်မာနိုင်ငံ၏ နှလုံးသားမှ",
    aerialTitle: "မြစ်ဝှမ်းများမှ သက်ဝင်ပြတ်ရွေ့ကြောများအထိ။",
    aerialSubtitle: "အရှေ့တောင်အာရှတစ်ဝှမ်း ဘူမိဗေဒသမိုင်းနှင့် သဘာဝပတ်ဝန်းကျင် ဆုံဆည်းရာ။",
    aerialCta: "သုတေသနများ ကြည့်ရှုရန်",
    missionHeadline: "ကမ္ဘာမြေ၏ အလွှာတိုင်းကို သိပ္ပံနည်းကျ ဖော်ထုတ်ခြင်း။",
    ctaHeading: "ကမ္ဘာမြေကို နားလည်ရန် အတူပူးပေါင်းပါ။",
    ctaSubtitle:
      "မြန်မာ့ဘူမိသိပ္ပံအသိုက်အဝန်း၊ နိုင်ငံတကာအကြံပေးပညာရှင်များနှင့် ကျောင်းသားများနှင့် ချိတ်ဆက်ဆောင်ရွက်ပါ။",
    ctaButton: "ဆက်သွယ်ရန်",
  },
};

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: CopyMap;
};

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    document.documentElement.lang = locale === "mm" ? "my" : "en";
  }, [locale]);

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: translations[locale],
      }}
    >
      <div className={locale === "mm" ? "font-myanmar-active" : undefined}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
