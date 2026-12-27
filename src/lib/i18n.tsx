import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { Check, Languages } from "lucide-react";

export type Lang = "en" | "it";
const STORAGE_KEY = "archivio-lang";

type Dict = {
  nav: { plugins: string; about: string; collateral: string; github: string; blog: string };
  badge: { stableSuffix: string };
  home: {
    eyebrow: string;
    title: string;
    subtitle: string;
    availableCount: (n: number) => string;
    allRepos: string;
    explore: string;
    collateralTitle: string;
    collateralSubtitle: string;
    statPlugins: string;
    statCategories: string;
  };
  card: { explore: string; comingSoon: string };
  distribution: {
    wporg: string;
    github: string;
    wporgTitle: string;
    githubTitle: string;
    filterLabel: string;
    filterAll: string;
    filterWporg: string;
    filterGithub: string;
  };
  detail: {
    back: string;
    overview: string;
    features: string;
    repo: string;
    download: string;
    changelog: string;
    openRelease: string;
    others: string;
    quickInstall: string;
    wpMin: string;
    phpCompat: string;
    releasedOn: string;
    notFoundTitle: string;
    notFoundBody: string;
    backHome: string;
    errorTitle: string;
    sshTitle: string;
    sshIntro: string;
    sshAlt: string;
    wporg: string;
    comingSoon: string;
    comingSoonNote: string;
  };
  about: {
    eyebrow: string;
    title: string;
    p1Pre: string;
    p1Mid: string;
    p1Post: string;
    p2: string;
    p3: string;
    github: string;
    contact: string;
    contactNote: string;
  };
  footer: {
    tagline: string;
    support: string;
    disclaimer: string;
    about: string;
    community: string;
    sourceCode: string;
  };
  theme: { label: string; light: string; dark: string; system: string };
  language: { label: string };
};

const dicts: Record<Lang, Dict> = {
  en: {
    nav: {
      plugins: "Plugins",
      about: "About",
      collateral: "Tools",
      github: "GitHub",
      blog: "Blog",
    },
    badge: { stableSuffix: "stable" },
    home: {
      eyebrow: "Plugin Suite for WordPress",
      title: "Handcrafted plugins for your WordPress site.",
      subtitle:
        "A curated collection of open-source plugins that will allow you to customize and enhance your WordPress experience. Clean code, zero unnecessary dependencies, simple installation and intuitive usage.",
      availableCount: (n) => `Available plugins · ${n}`,
      allRepos: "All repositories →",
      explore: "Explore details",
      collateralTitle: "Side projects",
      collateralSubtitle: "Utilities and tooling around the WordPress ecosystem.",
      statPlugins: "plugins",
      statCategories: "categories",
    },
    card: { explore: "Explore details", comingSoon: "Coming soon" },
    distribution: {
      wporg: "WordPress.org",
      github: "GitHub only",
      wporgTitle: "Also listed in the official WordPress.org plugin directory",
      githubTitle: "Available on GitHub only, not in the WordPress.org directory",
      filterLabel: "Filter plugins by source",
      filterAll: "All",
      filterWporg: "On WordPress.org",
      filterGithub: "GitHub only",
    },
    detail: {
      back: "All plugins",
      overview: "Overview",
      features: "Key features",
      repo: "GitHub repository",
      download: "Download .zip",
      changelog: "Changelog",
      openRelease: "Open release on GitHub",
      others: "Other plugins",
      quickInstall: "Quick install",
      wpMin: "WordPress min",
      phpCompat: "PHP compat",
      releasedOn: "released",
      notFoundTitle: "Plugin not found",
      notFoundBody: "This plugin does not exist or has been removed.",
      backHome: "← Back to home",
      errorTitle: "Error",
      sshTitle: "Prefer a manual install?",
      sshIntro:
        "You can install this plugin manually over SSH — connect to your server and run these commands inside your wp-content/plugins directory:",
      sshAlt:
        "Alternatively, download the ZIP above and upload it from Plugins → Add New → Upload Plugin in your WordPress dashboard, or via FTP/SFTP.",
      wporg: "View on WordPress.org",
      comingSoon: "Coming soon",
      comingSoonNote:
        "This plugin is still in private development and isn't publicly available yet. Check back later for the GitHub repository and download.",
    },
    about: {
      eyebrow: "About",
      title: "Plugins meant as tools, not products.",
      p1Pre: "gioxx/WordPress is my personal gallery of plugins and side projects built for ",
      p1Mid: "WordPress",
      p1Post:
        ", the well-known open-source content management system. Every plugin is born from a real problem, solved in the simplest and most robust way possible.",
      p2: "All code is open-source, released under MIT license and hosted on GitHub. Helped by AI? Yes, but never on autopilot, with the goal of improving productivity and code quality. If this bothers you, feel free to look away, there's nothing shameful in using tools that help you do a better and more efficient job.",
      p3: "If one of these plugins is useful to you, leave a star on the repository or open an issue with feedback. Pull requests are always welcome.",
      github: "GitHub",
      contact: "Contact form",
      contactNote:
        "For support or questions about a specific plugin, open an issue directly on its GitHub repository. As a last resort, you can reach me via my contact form.",
    },
    footer: {
      tagline: "❤️ Lovingly developed by the usually-on-vacation brain cell of Gioxx.",
      support: "Donate",
      about: "About",
      community: "Community",
      sourceCode: "Source code",
      disclaimer:
        "All trademarks mentioned are the property of their respective owners. Third-party trademarks, product names, trade names, corporate names and companies mentioned may be trademarks of their respective owners or registered trademarks of other companies and have been used for explanatory purposes only and for the benefit of the owner, without any intent to infringe existing copyright.",
    },
    theme: { label: "Theme", light: "Light", dark: "Dark", system: "System" },
    language: { label: "Language" },
  },
  it: {
    nav: {
      plugins: "Plugin",
      about: "About",
      collateral: "Strumenti",
      github: "GitHub",
      blog: "Blog",
    },
    badge: { stableSuffix: "stabile" },
    home: {
      eyebrow: "Suite di plugin per WordPress",
      title: "Estensioni artigianali per il tuo sito WordPress.",
      subtitle:
        "Una collezione curata di plugin open-source che ti permetteranno di personalizzare e migliorare la tua esperienza d'uso di WordPress. Codice pulito, zero dipendenze inutili, installazione semplice e utilizzo intuitivo.",
      availableCount: (n) => `Plugin disponibili · ${n}`,
      allRepos: "Tutti i repository →",
      explore: "Esplora dettagli",
      collateralTitle: "Progetti collaterali",
      collateralSubtitle: "Utilità e strumenti attorno all'ecosistema WordPress.",
      statPlugins: "plugin",
      statCategories: "categorie",
    },
    card: { explore: "Esplora dettagli", comingSoon: "In arrivo" },
    distribution: {
      wporg: "WordPress.org",
      github: "Solo GitHub",
      wporgTitle: "Disponibile anche nella directory ufficiale dei plugin di WordPress.org",
      githubTitle: "Disponibile solo su GitHub, non nella directory di WordPress.org",
      filterLabel: "Filtra i plugin per provenienza",
      filterAll: "Tutti",
      filterWporg: "Su WordPress.org",
      filterGithub: "Solo GitHub",
    },
    detail: {
      back: "Tutti i plugin",
      overview: "Panoramica",
      features: "Caratteristiche principali",
      repo: "Repository GitHub",
      download: "Download .zip",
      changelog: "Changelog",
      openRelease: "Apri la release su GitHub",
      others: "Altri plugin",
      quickInstall: "Installazione rapida",
      wpMin: "WordPress minimo",
      phpCompat: "PHP compat",
      releasedOn: "rilasciato",
      notFoundTitle: "Plugin non trovato",
      notFoundBody: "Questo plugin non esiste o è stato rimosso.",
      backHome: "← Torna alla home",
      errorTitle: "Errore",
      sshTitle: "Preferisci un'installazione manuale?",
      sshIntro:
        "Puoi installare questo plugin manualmente via SSH — connettiti al tuo server ed esegui questi comandi all'interno della directory wp-content/plugins:",
      sshAlt:
        "In alternativa, scarica lo ZIP qui sopra e caricalo da Plugin → Aggiungi nuovo → Carica plugin nella tua bacheca WordPress, oppure via FTP/SFTP.",
      wporg: "Vedi su WordPress.org",
      comingSoon: "In arrivo",
      comingSoonNote:
        "Questo plugin è ancora in sviluppo privato e non è ancora disponibile pubblicamente. Torna più avanti per trovare il repository GitHub e il download.",
    },
    about: {
      eyebrow: "About",
      title: "Plugin pensati come strumenti, non come prodotti.",
      p1Pre:
        "gioxx/WordPress è la mia galleria personale di plugin e progetti collaterali sviluppati per ",
      p1Mid: "WordPress",
      p1Post:
        ", il celebre CMS open-source. Ogni plugin nasce da un problema reale, risolto nel modo più semplice e robusto possibile.",
      p2: "Tutto il codice è open-source, rilasciato sotto licenza MIT e ospitato su GitHub. Aiutato dall'intelligenza artificiale? Sì, ma mai con il pilota automatico, con l'obiettivo di migliorare produttività e qualità del codice. Se questo ti disturba, passa pure oltre, non c'è nulla di cui vergognarsi nell'usare strumenti che ti aiutano a fare un lavoro migliore e più efficiente.",
      p3: "Se uno di questi plugin ti è utile, lascia una stella sul repository o apri una issue con feedback. Le pull request sono sempre benvenute.",
      github: "GitHub",
      contact: "Modulo di contatto",
      contactNote:
        "Per supporto o domande su uno specifico plugin, apri una Issue direttamente nel suo repository GitHub. In ultima istanza, puoi contattarmi tramite il mio modulo di contatto.",
    },
    footer: {
      tagline:
        "❤️ Sviluppato con amore dall’unico neurone funzionante di Gioxx (quando non è in vacanza).",
      support: "Sostieni",
      about: "About",
      community: "Community",
      sourceCode: "Codice sorgente",
      disclaimer:
        "Tutti i marchi citati appartengono ai legittimi proprietari; marchi di terzi, nomi di prodotti, nomi commerciali, nomi corporativi e società citati possono essere marchi di proprietà dei rispettivi titolari o marchi registrati d'altre società e sono stati utilizzati a puro scopo esplicativo ed a beneficio del possessore, senza alcun fine di violazione dei diritti di Copyright vigenti.",
    },
    theme: { label: "Tema", light: "Chiaro", dark: "Scuro", system: "Sistema" },
    language: { label: "Lingua" },
  },
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict; locale: string };
const I18nCtx = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Lang | null;
    // The server cannot read localStorage: apply the stored value after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored === "en" || stored === "it") setLangState(stored);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    localStorage.setItem(STORAGE_KEY, l);
    setLangState(l);
  };

  return (
    <I18nCtx.Provider
      value={{ lang, setLang, t: dicts[lang], locale: lang === "it" ? "it-IT" : "en-US" }}
    >
      {children}
    </I18nCtx.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

const LANGUAGE_NAMES: Record<Lang, string> = { en: "English", it: "Italiano" };

export function LanguageToggle() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const langs = Object.keys(LANGUAGE_NAMES) as Lang[];

  useEffect(() => {
    if (!open) return;
    // Focus the active language when the menu opens.
    itemRefs.current[langs.indexOf(lang)]?.focus();
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const onMenuKey = (e: ReactKeyboardEvent, i: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      itemRefs.current[(i + step + langs.length) % langs.length]?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${t.language.label}: ${LANGUAGE_NAMES[lang]}`}
        title={t.language.label}
        className="size-8 grid place-items-center rounded-lg ring-1 ring-border hover:bg-foreground/5 transition-colors text-muted-foreground hover:text-foreground"
      >
        <Languages className="size-4" aria-hidden="true" />
      </button>
      {open && (
        <div
          role="menu"
          aria-label={t.language.label}
          className="absolute right-0 top-full mt-2 min-w-40 rounded-xl bg-background ring-1 ring-border shadow-lg p-1 z-50"
        >
          {langs.map((code, i) => {
            const active = code === lang;
            return (
              <button
                key={code}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                lang={code}
                onKeyDown={(e) => onMenuKey(e, i)}
                onClick={() => {
                  setLang(code);
                  setOpen(false);
                  buttonRef.current?.focus();
                }}
                className={`w-full flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm text-left transition-colors hover:bg-foreground/5 focus:bg-foreground/5 focus:outline-none ${
                  active
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>{LANGUAGE_NAMES[code]}</span>
                <Check
                  className={`size-4 shrink-0 ${active ? "text-accent" : "invisible"}`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function pickLocalized<T>(value: T | Record<Lang, T>, lang: Lang): T {
  if (value && typeof value === "object" && !Array.isArray(value) && "en" in (value as object)) {
    return (value as Record<Lang, T>)[lang];
  }
  return value as T;
}
