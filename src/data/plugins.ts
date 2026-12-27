import {
  Hash,
  CodeXml,
  UserMinus,
  Radio,
  MessageCircle,
  Share2,
  ShieldCheck,
  FileX2,
  FileCode2,
  Tags,
  type LucideIcon,
} from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { siteConfig } from "@/config/site";

export type Localized<T> = Record<Lang, T>;

export type Plugin = {
  slug: string;
  name: string;
  tagline: Localized<string>;
  description: Localized<string>;
  icon: LucideIcon;
  tags: string[];
  stars: string;
  version: string;
  status: "stable" | "beta" | "coming-soon";
  wpMin: string;
  phpCompat: string;
  github: string;
  /** Folder inside wp-content/plugins, as in the release zip (and on WordPress.org). Defaults to slug. */
  folder?: string;
  download: string;
  features: Localized<string[]>;
  install: string[];
  featured?: boolean;
  /** Official WordPress.org plugin directory listing, if published there. */
  wporg?: string;
};

const repo = (name: string) => `https://github.com/${siteConfig.githubUser}/${name}`;
const dl = (name: string) =>
  `https://github.com/${siteConfig.githubUser}/${name}/archive/refs/heads/main.zip`;

export const plugins: Plugin[] = [
  // Ordine alfabetico
  {
    slug: "anchorline",
    name: "Anchorline",
    tagline: {
      en: "Menu items that link to a section of a page (like /#contact) stop looking like the current page, with an optional highlight while the section is on screen.",
      it: "Le voci di menu che puntano a una sezione della pagina (come /#contatti) smettono di sembrare la pagina corrente, con un'evidenziazione opzionale mentre la sezione è sullo schermo.",
    },
    description: {
      en: "WordPress ignores the part after # when it decides which menu item is current, so every anchor item on a page (like /#services or /#contact) is highlighted as the current page at the same time, together with its dropdown parent. Anchorline fixes that with no settings: anchor items never get current-menu-item or aria-current, and their parents lose the state they got only because of them. Optionally, it highlights an anchor item while its section is on screen (scroll spy), with a top offset for sticky headers and the theme's own current-item styling. Born on gioxx.org, where the 'Software' menu item links to a section of the home page.",
      it: "WordPress ignora la parte dopo il # quando decide quale voce di menu è quella corrente, quindi tutte le voci-ancora di una pagina (come /#servizi o /#contatti) risultano evidenziate come pagina corrente insieme, con la loro voce padre della tendina. Anchorline risolve il problema senza impostazioni: le voci-ancora non ricevono mai current-menu-item né aria-current, e i genitori perdono lo stato ricevuto solo per colpa loro. In più, se vuoi, evidenzia la voce-ancora mentre la sua sezione è sullo schermo (scroll spy), con un offset per gli header sticky e lo stile del tema per la voce corrente. Nato su gioxx.org, dove la voce di menu 'Software' punta a una sezione della home.",
    },
    icon: Hash,
    tags: ["Menu", "Navigation", "Anchors"],
    stars: "—",
    version: "1.0.1",
    status: "stable",
    wpMin: "6.3+",
    phpCompat: "7.4+",
    github: repo("wp-anchorline"),
    download: dl("wp-anchorline"),
    wporg: "https://wordpress.org/plugins/anchorline/",
    features: {
      en: [
        'Anchor menu items are never marked as the current page (no current-menu-item, no aria-current="page").',
        "Dropdown parents lose the current-menu-parent / current-menu-ancestor state that came only from an anchor child.",
        "A bare # (placeholder for dropdown parents) is not treated as an anchor; the anchorline_is_anchor_item filter changes the rule.",
        'Optional scroll highlight: anchorline-active and aria-current="location" on the item whose section is on screen.',
        "Optional current-menu-item while highlighted, so the theme styles it like the current page; the page's own item steps aside.",
        "Top offset for fixed or sticky headers; about 2 KB of vanilla JavaScript, loaded only when the option is on.",
        "Works with classic menus; the scroll highlight also works with the Navigation block.",
      ],
      it: [
        'Le voci di menu con ancora non vengono mai segnate come pagina corrente (niente current-menu-item, niente aria-current="page").',
        "Le voci padre delle tendine perdono lo stato current-menu-parent / current-menu-ancestor ricevuto solo da un figlio-ancora.",
        "Un # da solo (segnaposto per le voci padre) non è considerato un'ancora; il filtro anchorline_is_anchor_item cambia la regola.",
        'Evidenziazione opzionale durante lo scroll: anchorline-active e aria-current="location" sulla voce la cui sezione è sullo schermo.',
        "current-menu-item opzionale durante l'evidenziazione, così il tema la colora come la pagina corrente; la voce della pagina si fa da parte.",
        "Offset per header fissi o sticky; circa 2 KB di JavaScript senza dipendenze, caricato solo quando l'opzione è attiva.",
        "Funziona con i menu classici; l'evidenziazione durante lo scroll funziona anche con il blocco Navigazione.",
      ],
    },
    install: [
      "cd wp-content/plugins",
      "git clone https://github.com/gioxx/wp-anchorline anchorline",
      "# Activate 'Anchorline - Menu Anchor Links': the fix works right away (also available on the official WordPress.org directory)",
      "# Optional: Settings > Reading > 'Menu anchor links (Anchorline)' to highlight items on scroll",
    ],
  },
  {
    slug: "disqus-recent-comments",
    name: "Disqus Recent Comments",
    tagline: {
      en: "A widget that displays your latest Disqus comments, powered by the Disqus API.",
      it: "Un widget che mostra gli ultimi commenti Disqus del tuo sito, tramite le API di Disqus.",
    },
    description: {
      en: "Disqus Recent Comments is a simple widget that pulls the latest comments from your Disqus forum using the Disqus API 3.0 (JSON) and displays them anywhere widgets are supported. A self-hosted update checker keeps it in sync with new releases published on GitHub.",
      it: "Disqus Recent Comments è un widget semplice che recupera gli ultimi commenti dal tuo forum Disqus tramite le API 3.0 di Disqus (JSON) e li mostra ovunque siano supportati i widget. Un update checker self-hosted lo mantiene allineato alle nuove release pubblicate su GitHub.",
    },
    icon: MessageCircle,
    tags: ["Disqus", "Widget", "Comments"],
    stars: "—",
    version: "0.3",
    status: "stable",
    wpMin: "—",
    phpCompat: "—",
    github: repo("disqus-recent-comments"),
    download: dl("disqus-recent-comments"),
    features: {
      en: [
        "Fetches latest comments from Disqus via API 3.0 (JSON).",
        "Drop-in widget for any widget-ready area.",
        "Self-hosted update checker, updates directly from GitHub releases.",
        "No database bloat — no local storage of comment data.",
      ],
      it: [
        "Recupera gli ultimi commenti da Disqus tramite API 3.0 (JSON).",
        "Widget pronto all'uso per qualsiasi area widget.",
        "Update checker self-hosted, aggiornamenti direttamente dalle release GitHub.",
        "Nessun appesantimento del database — nessun dato salvato in locale.",
      ],
    },
    install: [
      "cd wp-content/plugins",
      "git clone https://github.com/gioxx/disqus-recent-comments",
      "# Activate 'Disqus Recent Comments' and add the widget from Appearance > Widgets",
    ],
  },
  {
    slug: "email-user-cleaner",
    name: "E-mail User Cleaner",
    tagline: {
      en: "Export, review and delete WordPress users by email — including duplicate detection.",
      it: "Esporta, controlla ed elimina gli utenti WordPress tramite email — inclusa la rilevazione dei duplicati.",
    },
    description: {
      en: "E-mail User Cleaner adds a dedicated maintenance page to the WordPress admin. Export a CSV of every registered user, delete users by pasting a list of email addresses, or find duplicate accounts (matched on first name, last name and email) and remove them with an eye on their last login date. The account matching the site administrator's email is always protected from deletion.",
      it: "E-mail User Cleaner aggiunge una pagina di manutenzione dedicata nell'admin di WordPress. Esporta un CSV con tutti gli utenti registrati, elimina utenti incollando un elenco di indirizzi email, oppure individua account duplicati (per nome, cognome ed email) e rimuovili tenendo conto della data dell'ultimo accesso. L'account corrispondente all'email dell'amministratore è sempre protetto dall'eliminazione.",
    },
    icon: UserMinus,
    tags: ["Maintenance", "Users", "CSV"],
    stars: "—",
    version: "1.7.2",
    status: "stable",
    wpMin: "6.0+",
    phpCompat: "7.4+",
    github: repo("email-user-cleaner"),
    download: dl("email-user-cleaner"),
    wporg: "https://wordpress.org/plugins/email-user-cleaner/",
    features: {
      en: [
        "Export a CSV with the complete list of registered users.",
        "Delete users by pasting one email address per line.",
        "Detect duplicate users by first name, last name and email.",
        "Reference the last login date when choosing which duplicates to remove.",
        "The administrator's own account is never deleted.",
      ],
      it: [
        "Esporta un CSV con l'elenco completo degli utenti registrati.",
        "Elimina utenti incollando un indirizzo email per riga.",
        "Rileva utenti duplicati per nome, cognome ed email.",
        "Fa riferimento alla data dell'ultimo accesso per scegliere quali duplicati rimuovere.",
        "L'account dell'amministratore non viene mai eliminato.",
      ],
    },
    install: [
      "cd wp-content/plugins",
      "git clone https://github.com/gioxx/email-user-cleaner",
      "# Activate 'E-mail User Cleaner' — also available on the official WordPress.org directory",
    ],
  },
  {
    slug: "gistful-for-github",
    name: "Gistful for GitHub",
    tagline: {
      en: "Embed GitHub Gists with a block, the [gistful] shortcode or a pasted URL — cached, sanitized, with dark mode.",
      it: "Incorpora i GitHub Gist con un blocco, lo shortcode [gistful] o un URL incollato — in cache, sanificati, con dark mode.",
    },
    description: {
      en: "Gistful for GitHub is a modern replacement for the abandoned GistPress. Gists are fetched on the server, cached and sanitized, then styled with the plugin's own CSS: no scripts and no browser requests to GitHub from the plugin's assets. It understands the same [gist] shortcode and pasted URLs as GistPress, so existing posts keep working, and adds its own [gistful] shortcode, a native block, dark mode and a migration tool that imports GistPress's backups and cleans up its data.",
      it: "Gistful for GitHub è un sostituto moderno di GistPress, ormai abbandonato. I gist vengono scaricati dal server, messi in cache e sanificati, poi mostrati con il CSS del plugin: nessuno script e nessuna richiesta del browser verso GitHub da parte delle risorse del plugin. Riconosce lo stesso shortcode [gist] e gli URL incollati di GistPress, quindi gli articoli esistenti continuano a funzionare, e aggiunge un suo shortcode [gistful], un blocco nativo, la dark mode e uno strumento di migrazione che importa le copie di riserva di GistPress e ne ripulisce i dati.",
    },
    icon: CodeXml,
    tags: ["GitHub", "Gist", "Code"],
    stars: "—",
    version: "0.3.1",
    status: "stable",
    wpMin: "6.5+",
    phpCompat: "8.1+",
    github: repo("wp-gistful"),
    folder: "gistful",
    download: dl("wp-gistful"),
    wporg: "https://wordpress.org/plugins/gistful-for-github/",
    features: {
      en: [
        "Gutenberg block, [gistful] shortcode (including [gistful]URL[/gistful]) and gist URLs pasted on their own line.",
        "Drop-in replacement for GistPress: [gist] still works as an alias with the same attributes and file anchors; an opt-in setting lets Gistful take over [gist] from GistPress or Jetpack.",
        "Line ranges (including open-ended ones like 5-), highlighted lines, line numbers and multi-file gists.",
        "Dark mode: automatic (follows the visitor's system) or forced light or dark, with syntax colours for every token GitHub emits.",
        "Server-side fetching with caching, a per-post backup copy for outages and a short-lived fallback through the GitHub API.",
        "Hardened HTML sanitizing, GitHub-only hosts, size and time limits; optional API token from a wp-config.php constant only.",
        "Markdown and CSV gists render inline; notebooks, maps and 3D models get a link to GitHub.",
        "GistPress migration page: scan, import backups, clean up, and convert block-editor embeds to Gistful blocks.",
        "WP-CLI command to clear the cache, and a clean uninstall.",
      ],
      it: [
        "Blocco Gutenberg, shortcode [gistful] (anche nella forma [gistful]URL[/gistful]) e URL dei gist incollati su una riga.",
        "Sostituto diretto di GistPress: [gist] funziona ancora come alias con gli stessi attributi e le stesse ancore dei file; un'opzione facoltativa permette a Gistful di prendere in carico [gist] al posto di GistPress o Jetpack.",
        "Intervalli di righe (anche aperti come 5-), righe evidenziate, numeri di riga e gist con più file.",
        "Dark mode: automatica (segue il sistema del visitatore) o forzata chiara o scura, con i colori della sintassi per ogni token di GitHub.",
        "Download lato server con cache, una copia di riserva per articolo in caso di interruzioni e un ripiego temporaneo tramite le API di GitHub.",
        "Sanificazione HTML rigorosa, solo host di GitHub, limiti di dimensione e di tempo; token API opzionale solo da una costante in wp-config.php.",
        "I gist Markdown e CSV vengono mostrati nella pagina; notebook, mappe e modelli 3D hanno un link a GitHub.",
        "Pagina di migrazione da GistPress: scansione, importazione delle copie di riserva, pulizia e conversione degli embed dell'editor a blocchi in blocchi Gistful.",
        "Comando WP-CLI per svuotare la cache e disinstallazione pulita.",
      ],
    },
    install: [
      "cd wp-content/plugins",
      "git clone https://github.com/gioxx/wp-gistful gistful",
      "# Activate 'Gistful for GitHub' — also available on the official WordPress.org directory",
      "# Settings → Gistful: enable the [gist] takeover if GistPress or Jetpack also handles [gist]",
      "# Optional: Tools → Gistful Migration to import GistPress backups and clean up its data",
    ],
  },
  {
    slug: "posts-to-github-md",
    name: "Posts to GitHub",
    tagline: {
      en: "Exports published posts as Markdown files, with YAML front matter, to a GitHub repository.",
      it: "Esporta gli articoli pubblicati come file Markdown, con front matter YAML, verso un repository GitHub.",
    },
    description: {
      en: "Posts to GitHub exports published posts as Markdown files complete with YAML front matter and pushes them to a GitHub repository, keeping a version-controlled mirror of your content outside WordPress.",
      it: "Posts to GitHub esporta gli articoli pubblicati come file Markdown completi di front matter YAML e li invia a un repository GitHub, mantenendo una copia versionata dei tuoi contenuti al di fuori di WordPress.",
    },
    icon: FileCode2,
    tags: ["GitHub", "Markdown", "Export"],
    stars: "—",
    version: "1.5.5",
    status: "stable",
    wpMin: "6.0+",
    phpCompat: "7.4+",
    github: repo("wp-posts-to-github"),
    download: dl("wp-posts-to-github"),
    features: {
      en: [
        "Exports published posts as Markdown with YAML front matter.",
        "Pushes exported files directly to a GitHub repository.",
        "Keeps a version-controlled mirror of your content.",
      ],
      it: [
        "Esporta gli articoli pubblicati in Markdown con front matter YAML.",
        "Invia i file esportati direttamente a un repository GitHub.",
        "Mantiene una copia versionata dei tuoi contenuti.",
      ],
    },
    install: [
      "cd wp-content/plugins",
      "git clone https://github.com/gioxx/wp-posts-to-github posts-to-github-md",
      "# Activate 'Posts to GitHub' and configure your repository under Settings",
    ],
    wporg: "https://wordpress.org/plugins/posts-to-github-md/",
  },
  {
    slug: "reloaded-social-icons",
    name: "Reloaded Social Icons",
    tagline: {
      en: "Lightweight social icon widget, an independent and modernized fork of Lightweight Social Icons, with Bluesky, Threads, Mastodon and more.",
      it: "Widget leggero di icone social, fork indipendente e modernizzato di Lightweight Social Icons, con Bluesky, Threads, Mastodon e altro.",
    },
    description: {
      en: "The original Lightweight Social Icons plugin hasn't seen any development in years. Reloaded Social Icons is a full, standalone relaunch: it fixes long-standing bugs, refreshes the icon set with the platforms people use today (Bluesky, Threads, Discord, Signal, Ko-fi, Patreon, Substack, the fediverse and more) and drops defunct ones, and no longer depends on the original plugin's files. Install it, activate it, then deactivate the original — your widget instance, configured icons, colors and sidebar placement carry over automatically.",
      it: "Il plugin originale Lightweight Social Icons non riceve sviluppo da anni. Reloaded Social Icons è un rilancio completo e indipendente: corregge bug storici, aggiorna il set di icone con le piattaforme usate oggi (Bluesky, Threads, Discord, Signal, Ko-fi, Patreon, Substack, il fediverso e altro) e rimuove quelle defunte, senza più dipendere dai file del plugin originale. Installalo, attivalo, poi disattiva l'originale — l'istanza del widget, le icone configurate, i colori e la posizione nella sidebar vengono mantenuti automaticamente.",
    },
    icon: Share2,
    tags: ["Social", "Icons", "Widget"],
    stars: "—",
    version: "1.1.1",
    status: "stable",
    wpMin: "6.0+",
    phpCompat: "7.4+",
    github: repo("wp-lsi-reloaded"),
    folder: "lightweight-social-icons-reloaded",
    download: dl("wp-lsi-reloaded"),
    wporg: "https://wordpress.org/plugins/reloaded-social-icons/",
    features: {
      en: [
        "Independent fork — no longer requires the original plugin's files.",
        "Modern icon set: Bluesky, Threads, Discord, WhatsApp, TikTok, Signal, Ko-fi, Patreon, Substack, Mastodon, Pixelfed, PeerTube, Lemmy and many more.",
        "Defunct platforms removed; outdated brands (Twitter, Foursquare, iTunes, AngelList) switch to their current icons automatically.",
        "Customizable size, border radius, colors and hover colors, alignment and tooltips.",
        "Drag and drop ordering and one-click removal in the widget form, also in the Customizer.",
        "Existing widget configuration (icons, colors, sidebar placement) carries over automatically from the original plugin.",
      ],
      it: [
        "Fork indipendente — non richiede più i file del plugin originale.",
        "Set di icone moderno: Bluesky, Threads, Discord, WhatsApp, TikTok, Signal, Ko-fi, Patreon, Substack, Mastodon, Pixelfed, PeerTube, Lemmy e molte altre.",
        "Piattaforme defunte rimosse; i marchi superati (Twitter, Foursquare, iTunes, AngelList) passano automaticamente alle icone attuali.",
        "Dimensione, arrotondamento, colori e colori in hover, allineamento e tooltip personalizzabili.",
        "Ordinamento drag and drop e rimozione con un clic nel form del widget, anche nel Customizer.",
        "La configurazione esistente del widget (icone, colori, posizione in sidebar) viene ereditata automaticamente dal plugin originale.",
      ],
    },
    install: [
      "cd wp-content/plugins",
      "git clone https://github.com/gioxx/wp-lsi-reloaded lightweight-social-icons-reloaded",
      "# Activate 'Reloaded Social Icons' — also available on the official WordPress.org directory",
      "# Then deactivate the original plugin: your existing widget configuration is preserved automatically",
    ],
  },
  {
    slug: "silent-consent-clarity",
    name: "Silent Consent Clarity",
    tagline: {
      en: "Automatically grants Microsoft Clarity consent on internal and corporate sites.",
      it: "Concede automaticamente il consenso per Microsoft Clarity sui siti interni e aziendali.",
    },
    description: {
      en: "Silent Consent Clarity is a lightweight consent layer that sits on top of the official Microsoft Clarity plugin. It automatically applies Ad Storage and Analytics Storage consent without touching Clarity's own configuration — meant for protected, corporate sites where cookie acceptance isn't strictly required under GDPR. It is not a replacement for Microsoft Clarity: both plugins need to be installed and active.",
      it: "Silent Consent Clarity è un layer di consenso leggero che si appoggia al plugin ufficiale Microsoft Clarity. Applica automaticamente il consenso su Ad Storage e Analytics Storage senza toccare la configurazione di Clarity — pensato per siti protetti e aziendali dove l'accettazione dei cookie non è strettamente richiesta dal GDPR. Non sostituisce Microsoft Clarity: entrambi i plugin devono essere installati e attivi.",
    },
    icon: ShieldCheck,
    tags: ["Clarity", "GDPR", "Privacy"],
    stars: "—",
    version: "2.0.1",
    status: "beta",
    wpMin: "6.0+",
    phpCompat: "7.4+",
    github: repo("silent-consent-clarity"),
    download: dl("silent-consent-clarity"),
    features: {
      en: [
        "Automatic consent management for Microsoft Clarity.",
        "Works as a layer on top of the official Microsoft Clarity plugin.",
        "Configurable Ad Storage and Analytics Storage consent.",
        "Automatic Project ID detection from an existing Clarity installation.",
        "Multi-language support (English and Italian included).",
        "Zero interference with Microsoft Clarity's own functionality.",
      ],
      it: [
        "Gestione automatica del consenso per Microsoft Clarity.",
        "Funziona come layer sopra il plugin ufficiale Microsoft Clarity.",
        "Consenso configurabile per Ad Storage e Analytics Storage.",
        "Rilevazione automatica del Project ID da un'installazione Clarity esistente.",
        "Supporto multilingua (Inglese e Italiano inclusi).",
        "Zero interferenza con le funzionalità di Microsoft Clarity.",
      ],
    },
    install: [
      "# Requires the official Microsoft Clarity plugin, installed and configured",
      "cd wp-content/plugins",
      "git clone https://github.com/gioxx/silent-consent-clarity",
      "# Activate 'Silent Consent Clarity' and set your consent preferences under Settings > Clarity Consent",
    ],
  },
  {
    slug: "simple-alexa-news-briefing",
    name: "Simple Alexa News Briefing",
    tagline: {
      en: "Turn your latest posts into an Alexa Flash Briefing feed via a REST endpoint.",
      it: "Trasforma i tuoi ultimi articoli in un feed Alexa Flash Briefing tramite REST endpoint.",
    },
    description: {
      en: "Simple Alexa News Briefing exposes your latest WordPress posts as an Alexa Flash Briefing feed through a REST API endpoint (/wp-json/simplealexa/v1/briefing). Set a default number of items from the dashboard, or override it per request with a count query parameter.",
      it: "Simple Alexa News Briefing espone i tuoi ultimi articoli WordPress come feed Alexa Flash Briefing tramite un endpoint REST API (/wp-json/simplealexa/v1/briefing). Imposta un numero predefinito di elementi dalla bacheca, oppure sovrascrivilo per singola richiesta con il parametro count.",
    },
    icon: Radio,
    tags: ["Alexa", "REST API", "Briefing"],
    stars: "—",
    version: "1.2.2",
    status: "stable",
    wpMin: "6.0+",
    phpCompat: "7.4+",
    github: repo("wp-simplealexa"),
    folder: "wp-simplealexa",
    download: dl("wp-simplealexa"),
    features: {
      en: [
        "Exposes the feed via WP REST API (/wp-json/simplealexa/v1/briefing).",
        "Admin setting for the default number of items.",
        "Optional ?count= query parameter to override the default.",
        "Internationalization ready — bring your own .po/.mo files.",
        "Git Updater compatible for updates straight from GitHub.",
      ],
      it: [
        "Espone il feed tramite WP REST API (/wp-json/simplealexa/v1/briefing).",
        "Impostazione admin per il numero predefinito di elementi.",
        "Parametro opzionale ?count= per sovrascrivere il valore predefinito.",
        "Pronto per l'internazionalizzazione — porta i tuoi file .po/.mo.",
        "Compatibile con Git Updater per aggiornamenti diretti da GitHub.",
      ],
    },
    install: [
      "cd wp-content/plugins",
      "git clone https://github.com/gioxx/wp-simplealexa",
      "# Activate 'Simple Alexa News Briefing', then set the default count under Settings > Alexa Briefing",
    ],
  },
  {
    slug: "stray-draft-guard",
    name: "Stray Draft Guard",
    tagline: {
      en: "Keeps unpublished posts that share a slug with a published one off your public pages, and lists them in Site Health.",
      it: "Tiene i contenuti non pubblicati che condividono lo slug con un post pubblicato lontani dalle pagine pubbliche, e li elenca in Salute del sito.",
    },
    description: {
      en: "WordPress does not make the slug of a draft unique, and for a single post or page it loads every post with that slug but checks the status of the first one only. So when a draft, a pending or a scheduled post shares the slug of a published post, the draft gets printed below it, readable by anyone, or the published post turns into a 404. Stray Draft Guard fixes it with no settings: unpublished posts are dropped from single views whenever a published post with the same slug is there, previews keep working, and a Site Health check lists the posts to fix. A common source is a Rewrite & Republish copy made with Yoast Duplicate Post.",
      it: "WordPress non rende unico lo slug di una bozza e, per un singolo post o pagina, carica tutti i contenuti con quello slug controllando lo stato solo del primo. Così, quando una bozza, un post in revisione o programmato ha lo stesso slug di un post pubblicato, la bozza finisce stampata sotto di lui, leggibile da chiunque, oppure il post pubblicato diventa un 404. Stray Draft Guard risolve senza impostazioni: i contenuti non pubblicati spariscono dalle viste singole quando c'è un post pubblicato con lo stesso slug, le anteprime continuano a funzionare e un controllo in Salute del sito elenca i contenuti da sistemare. Una causa tipica è una copia Rewrite & Republish fatta con Yoast Duplicate Post.",
    },
    icon: FileX2,
    tags: ["Drafts", "Slug", "Site Health"],
    stars: "—",
    version: "1.0.1",
    status: "stable",
    wpMin: "5.2+",
    phpCompat: "7.4+",
    github: repo("wp-stray-draft-guard"),
    download: dl("wp-stray-draft-guard"),
    wporg: "https://wordpress.org/plugins/stray-draft-guard/",
    features: {
      en: [
        "Unpublished posts (draft, pending, scheduled) that share a published post's slug are dropped from single views.",
        "No more drafts printed below the published post, and no more 404s when the draft has a newer date.",
        "Previews are not touched: drafts can still be previewed as usual.",
        "Site Health check listing the unpublished posts that share a slug with a published one.",
        "Works with Yoast Duplicate Post's Rewrite & Republish copies.",
        "No settings, no stored data, no content changes; stray_draft_guard_enabled filter for developers.",
      ],
      it: [
        "I contenuti non pubblicati (bozze, in revisione, programmati) con lo slug di un post pubblicato spariscono dalle viste singole.",
        "Niente più bozze stampate sotto il post pubblicato, e niente più 404 quando la bozza ha una data più recente.",
        "Le anteprime non vengono toccate: le bozze si vedono in anteprima come sempre.",
        "Controllo in Salute del sito che elenca i contenuti non pubblicati che condividono lo slug con un post pubblicato.",
        "Funziona con le copie Rewrite & Republish di Yoast Duplicate Post.",
        "Nessuna impostazione, nessun dato salvato, nessuna modifica ai contenuti; filtro stray_draft_guard_enabled per gli sviluppatori.",
      ],
    },
    install: [
      "cd wp-content/plugins",
      "git clone https://github.com/gioxx/wp-stray-draft-guard stray-draft-guard",
      "# Activate 'Stray Draft Guard': the fix works right away (also available on the official WordPress.org directory)",
      "# Tools > Site Health lists the unpublished posts that share a slug with a published one",
    ],
  },
  {
    slug: "tag-loom",
    name: "Tag Loom",
    tagline: {
      en: "Manage WordPress tags and taxonomy terms manually or with AI suggestions — always with manual approval.",
      it: "Gestisci i tag e i termini di tassonomia di WordPress manualmente o con suggerimenti IA — sempre con approvazione manuale.",
    },
    description: {
      en: "Tag Loom sends your post tags in batches to whichever AI provider the site owner has configured in WordPress core's AI Client, and asks it to spot near-duplicates, semantic overlaps, and low-usage tags that could be merged into a broader existing tag. Nothing is changed automatically: every suggestion is queued for review and only applied when you approve it. The plugin ships no AI integration of its own and stores no API key. Alongside the AI analysis, a 'Manage Tags' tab covers manual, non-AI tag housekeeping: usage statistics, search, merge, and delete.",
      it: "Tag Loom invia i tag dei tuoi articoli in batch al provider IA che il proprietario del sito ha configurato nell'AI Client di WordPress core, chiedendo di individuare quasi-duplicati, sovrapposizioni semantiche e tag poco usati che potrebbero essere uniti a un tag più generale già esistente. Nulla viene modificato automaticamente: ogni suggerimento viene messo in coda per la revisione e applicato solo dopo la tua approvazione. Il plugin non include alcuna integrazione IA propria e non memorizza nessuna API key. Oltre all'analisi IA, una scheda 'Manage Tags' copre la manutenzione manuale, non-IA, dei tag: statistiche d'uso, ricerca, unione ed eliminazione.",
    },
    icon: Tags,
    tags: ["AI", "Tags", "Taxonomy"],
    stars: "—",
    version: "0.24.2",
    status: "stable",
    wpMin: "7.0+",
    phpCompat: "7.4+",
    github: repo("wp-tag-loom"),
    download: dl("wp-tag-loom"),
    wporg: "https://wordpress.org/plugins/tag-loom/",
    features: {
      en: [
        "Batch analysis of all tags through WordPress core's AI Client, with a live processing log, progress tracking, and a stop button.",
        "Works with any provider configured in core (Anthropic, OpenAI, Google, ...); no API key stored by the plugin.",
        "Merge suggestions grouped by type: near-duplicates, semantic overlaps, low-usage tags.",
        "Per-suggestion Approve/Reject/Restore, plus multi-select bulk actions on each suggestions table.",
        "Rejected suggestions are kept, not discarded, and can be restored to pending at any time.",
        "A 'Manage Tags' tab for non-AI housekeeping: usage histogram, searchable/sortable/paginated tag table, individual or bulk deletion, and a manual merge tool.",
        "Unused tag detection (0 posts) with bulk delete and a tool to recount drifted tag counts.",
        "Optional model preference, configurable batch size, and response language for the suggestion text.",
        "Git Updater compatible for updates straight from GitHub.",
      ],
      it: [
        "Analisi in batch di tutti i tag tramite l'AI Client di WordPress core, con log di elaborazione in tempo reale, avanzamento e pulsante di stop.",
        "Funziona con qualsiasi provider configurato in core (Anthropic, OpenAI, Google, ...); nessuna API key memorizzata dal plugin.",
        "Suggerimenti di unione raggruppati per tipo: quasi-duplicati, sovrapposizioni semantiche, tag poco usati.",
        "Approvazione/rifiuto/ripristino per singolo suggerimento, più azioni bulk multi-selezione su ogni tabella.",
        "I suggerimenti rifiutati vengono conservati, non scartati, e possono essere ripristinati in sospeso in qualsiasi momento.",
        "Una scheda 'Manage Tags' per la manutenzione non-IA: istogramma d'uso, tabella tag ricercabile/ordinabile/paginata, eliminazione singola o bulk e uno strumento di unione manuale.",
        "Rilevazione tag non utilizzati (0 articoli) con eliminazione bulk e uno strumento per ricalcolare i conteggi disallineati.",
        "Preferenza di modello opzionale, dimensione batch e lingua delle risposte configurabili per il testo dei suggerimenti.",
        "Compatibile con Git Updater per aggiornamenti diretti da GitHub.",
      ],
    },
    install: [
      "cd wp-content/plugins",
      "git clone https://github.com/gioxx/wp-tag-loom tag-loom",
      "# Activate 'Tag Loom' — also available on the official WordPress.org directory",
      "# Configure an AI provider in the WordPress settings (only needed for the 'AI Analysis' tab)",
    ],
  },
];

export const getPlugin = (slug: string) => plugins.find((p) => p.slug === slug);
