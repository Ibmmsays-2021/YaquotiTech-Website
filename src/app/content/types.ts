// Content model. Every user-facing string is `{ en, ar }`.

/** Languages the content is written in. */
export type Lang = 'en' | 'ar';
/**
 * Languages the site publishes: English only. The Arabic text stays in the content so it can be
 * switched back on by adding 'ar' here; old /ar URLs redirect to English (see app.routes.ts).
 */
export const LANGS: readonly Lang[] = ['en'];

/** A value in both languages. */
export type Tr<T = string> = Readonly<Record<Lang, T>>;
export type Text = Tr<string>;
export type TextList = Tr<readonly string[]>;
/** Question/answer or setting/description pairs. */
export type Pairs = Tr<readonly (readonly [string, string])[]>;

export type IconName =
  | 'activity'
  | 'arrow'
  | 'arrow-left'
  | 'book'
  | 'briefcase'
  | 'chart'
  | 'check'
  | 'chevron'
  | 'clock'
  | 'code'
  | 'compass'
  | 'copy'
  | 'database'
  | 'external'
  | 'eye'
  | 'file'
  | 'globe'
  | 'hdd'
  | 'image'
  | 'inbox'
  | 'key'
  | 'layers'
  | 'lock'
  | 'mail'
  | 'menu'
  | 'plug'
  | 'refresh'
  | 'search'
  | 'shield'
  | 'sliders'
  | 'tag'
  | 'target'
  | 'users'
  | 'workflow'
  | 'x'
  | 'zap'
  | 'bell'
  | 'phone'
  | 'palette'
  | 'login'
  | 'droplet'
  | 'type'
  | 'grid'
  | 'layout'
  | 'printer'
  | 'smartphone'
  | 'video'
  | 'paperclip'
  | 'message'
  | 'link';

export interface Item {
  readonly icon: IconName;
  readonly title: Text;
  readonly desc: Text;
}

export interface Step {
  readonly title: Text;
  readonly desc: Text;
}

// ---------- company ----------

export interface Service {
  readonly id: string;
  readonly seoTitle: Text;
  readonly seoDescription: Text;
  readonly icon: IconName;
  readonly title: Text;
  readonly summary: Text;
  readonly lead: Text;
  readonly coverHead: Text;
  readonly cover: readonly Item[];
  readonly phasesHead: Text;
  readonly phases: readonly Step[];
  readonly deliversHead: Text;
  readonly delivers: TextList;
  /** The extra words of the customization page; services without it use the shared layout. */
  readonly custom?: ServiceCustom;
  /** The extra words of the integration page. */
  readonly integration?: ServiceIntegration;
  /** The extra words of the consultation page. */
  readonly consultation?: ServiceConsultation;
}

export interface ServiceConsultation {
  readonly heading: Text;
  readonly action: Text;
  readonly kit: {
    readonly ours: Text;
    readonly theirs: Text;
    readonly leads: Text;
    readonly together: Text;
    /** One for each phase of the service. */
    readonly stages: readonly {
      /** The part of the client's team, out of 100. */
      readonly share: number;
      readonly lead: 'ours' | 'together' | 'theirs';
      readonly theirs: Text;
      readonly ours: Text;
    }[];
  };
  readonly what: ServiceCustom['what'];
  readonly method: { readonly title: Text; readonly items: readonly Item[] };
  readonly starts: Step & { readonly items: readonly Step[] };
  readonly cta: Step;
}

export interface ServiceIntegration {
  readonly heading: Text;
  readonly lead: Text;
  readonly action: Text;
  readonly kit: {
    readonly label: Text;
    readonly from: Text;
    readonly to: Text;
    readonly byHand: Text;
    readonly connected: Text;
    readonly manual: TextList;
    readonly automatic: TextList;
    readonly count: Text;
  };
  readonly what: ServiceCustom['what'];
  readonly method: { readonly title: Text; readonly items: readonly Item[] };
  readonly cases: {
    readonly title: Text;
    readonly problem: Text;
    readonly solution: Text;
    readonly flow: Text;
    readonly system: Text;
    readonly people: Text;
    readonly result: Text;
    readonly items: readonly {
      readonly id: string;
      readonly kind: Text;
      readonly title: Text;
      readonly problem: Text;
      readonly solution: Text;
      readonly steps: readonly { readonly by: 'system' | 'people'; readonly text: Text }[];
      readonly results: TextList;
    }[];
  };
  readonly cta: Step;
  readonly note: Text;
}

export interface ServiceCustom {
  readonly heading: Text;
  readonly action: Text;
  readonly kit: {
    readonly label: Text;
    readonly colours: Text;
    readonly type: Text;
  };
  readonly what: {
    readonly title: Text;
    readonly desc: Text;
    readonly changesHead: Text;
    readonly changes: TextList;
    readonly staysHead: Text;
    readonly stays: TextList;
  };
  readonly works: { readonly title: Text; readonly items: readonly Item[] };
  readonly care: { readonly title: Text; readonly desc: Text; readonly items: TextList };
  readonly cta: Step;
  readonly note: Text;
}

// ---------- products ----------

export interface LogoAsset {
  readonly src: string;
  readonly src2x: string;
  readonly width: number;
  readonly height: number;
}

/** A picture of the product. */
export interface Screenshot {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: Text;
  /** Widths of its WebP copies, named `<picture>-<width>.webp`. */
  readonly webp?: readonly number[];
}

interface DocModuleBase {
  readonly id: string;
  readonly icon: IconName;
  readonly title: Text;
  readonly summary: Text;
}

/** A module described by short structured sections (overview, capabilities, steps…). */
export interface SectionDocModule extends DocModuleBase {
  readonly overview: Text;
  readonly features: TextList;
  readonly steps: TextList;
  readonly config: Pairs;
  readonly faq: Pairs;
}

/** What a guide page is for (Diátaxis): landing page, explanation, how-to, reference or help. */
export type GuidePageKind = 'overview' | 'concepts' | 'tasks' | 'reference' | 'help' | 'glossary';

/** One page of a user guide. The module's landing page has the empty id. */
export interface GuidePage {
  readonly id: string;
  readonly kind: GuidePageKind;
  readonly title: string;
  readonly summary: string;
  /** The summary as trusted HTML, when it has links. */
  readonly lead?: string;
  /** The page's main headings, e.g. its tasks; shown on the module's landing cards. */
  readonly items: readonly string[];
  readonly toc: readonly { readonly id: string; readonly label: string; readonly level: number }[];
  /** Trusted HTML from our own Markdown; links start with __DOCS__ (the docs root in the current language). */
  readonly html: string;
}

/** A full user guide converted from Markdown by scripts/guides.mjs and split into pages. */
export interface GuideContent {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly pages: readonly GuidePage[];
}

/** A module documented by a full user guide. Guides are written in English only for now. */
export interface GuideDocModule extends DocModuleBase {
  readonly guide: GuideContent;
}

export type DocModule = SectionDocModule | GuideDocModule;

export const isGuideModule = (m: DocModule): m is GuideDocModule => 'guide' in m;

/** A link inside the product's site, e.g. `docs/employees` or `apis`. */
export interface StartLink {
  readonly label: Text;
  readonly to: string;
}

/** The words of a product's home page. */
export interface ProductHome {
  readonly seoTitle: Text;
  readonly seoDescription: Text;
  readonly heading: Text;
  readonly lead: Text;
  /** Shown in the hero, layered in this order; without them, the hero keeps a place for one. */
  readonly screenshots?: readonly Screenshot[];
  /** The mobile app, in front of the screenshots, and the phones it runs on. */
  readonly mobile?: {
    readonly picture: Screenshot;
    readonly platforms: readonly {
      readonly name: Text;
      readonly status: Text;
      readonly soon?: boolean;
    }[];
  };
  /** What the system does, in the words of this page (the product's capabilities are the short version). */
  readonly capabilities: { readonly title: Text; readonly items: readonly Item[] };
  /** One request followed from start to finish. */
  readonly story: { readonly title: Text; readonly desc: Text; readonly steps: readonly Step[] };
  /** The systems around the product, and what its rules do on their own. */
  readonly connect: {
    readonly title: Text;
    readonly desc: Text;
    readonly more: Text;
    readonly inLabel: Text;
    readonly incoming: readonly Item[];
    readonly outLabel: Text;
    readonly outgoing: readonly Item[];
    readonly rulesTitle: Text;
    readonly when: Text;
    readonly then: Text;
    /** Title = when, desc = then. */
    readonly rules: readonly Step[];
  };
  /** Heads the list of doc topics. */
  readonly topics: Step;
  readonly faq: { readonly title: Text; readonly desc: Text; readonly items: Pairs };
  readonly cta: Step;
}

/** A builder that fits every field: shown on the product's page on the company site. */
export interface ProductBuilder {
  readonly powers: {
    readonly title: Text;
    readonly desc: Text;
    readonly items: readonly {
      readonly id: 'fit' | 'connect' | 'automate';
      readonly title: Text;
      readonly desc: Text;
      readonly points: TextList;
    }[];
    /** The words of the small samples. */
    readonly sample: {
      readonly form: TextList;
      readonly steps: TextList;
      readonly systems: TextList;
      readonly when: Text;
      readonly then: Text;
      readonly rule: readonly [Text, Text];
      readonly rule2: readonly [Text, Text];
    };
    readonly ask: Text;
    readonly action: Text;
  };
  readonly wall: readonly TextList[];
}

/** The Centralized Request Hub: a product with one page. */
export interface RequestHub extends ProductMeta {
  readonly seoTitle: Text;
  readonly seoDescription: Text;
  readonly heading: Text;
  readonly invite: Text;
  readonly lead: Text;
  readonly action: Text;
  readonly chips: TextList;
  readonly kit: {
    readonly label: Text;
    readonly systemsHead: Text;
    readonly portalHead: Text;
    readonly live: Text;
    readonly hub: Text;
    readonly plug: Text;
    readonly identity: Text;
    readonly language: Text;
    readonly foot: Text;
    readonly systems: readonly Step[];
  };
  readonly problem: Step & {
    readonly quotes: readonly Step[];
    /** The picture of the problem. */
    readonly today: {
      readonly title: Text;
      readonly employee: Text;
      readonly systems: readonly Step[];
      readonly channels: TextList;
      readonly lost: Text;
    };
    readonly punch: readonly [Text, Text];
  };
  readonly solution: Step & {
    /** The picture of the solution. */
    readonly door: {
      readonly title: Text;
      readonly employee: Text;
      readonly login: Text;
      readonly hub: Text;
      readonly hubNote: Text;
      readonly lines: TextList;
      readonly live: Text;
      readonly systems: readonly Step[];
    };
    readonly items: readonly Item[];
  };
  readonly sources: Step & { readonly items: readonly (Item & { readonly names: TextList })[] };
  readonly works: Step & { readonly steps: readonly Step[]; readonly loop: Text };
  readonly compare: {
    readonly title: Text;
    readonly head: TextList;
    readonly rows: readonly TextList[];
  };
  readonly sentence: {
    readonly title: Text;
    readonly hooks: TextList;
    readonly pitchHead: Text;
    readonly pitch: TextList;
    readonly ask: Text;
    readonly pills: TextList;
  };
  readonly cta: Step;
  readonly note: Text;
}

/** The page of a product that moves data from one service desk to another. */
export interface ProductMigration {
  readonly seoTitle: Text;
  readonly seoDescription: Text;
  readonly heading: Text;
  readonly lead: Text;
  /** Leads to the comparison. */
  readonly second: Text;
  /** A sample ticket, shown after both kinds of move. */
  readonly sample: {
    readonly label: Text;
    readonly note: Text;
    readonly number: Text;
    readonly subject: Text;
    readonly fields: TextList;
    readonly dates: Text;
    readonly reset: Text;
    readonly replies: TextList;
    readonly files: TextList;
    readonly video: Text;
    readonly image: Text;
    readonly links: TextList;
  };
  readonly claim: Step;
  /** What moves: every module of the old system. */
  readonly modules: Step & { readonly items: readonly Item[] };
  readonly problem: Step & {
    readonly sheet: { readonly head: Text; readonly columns: TextList; readonly row: TextList };
    readonly head: Text;
    readonly items: readonly Item[];
    readonly resultHead: Text;
    readonly results: TextList;
  };
  readonly solution: Step & {
    readonly steps: readonly Item[];
    readonly report: {
      readonly title: Text;
      readonly note: Text;
      readonly head: TextList;
      readonly rows: readonly TextList[];
      readonly result: Text;
    };
  };
  /** Headings for the product's capabilities, three to a group. */
  readonly capabilities: { readonly title: Text; readonly groups: readonly Step[] };
  readonly how: Step & {
    readonly gets: Text;
    readonly steps: readonly (Item & { readonly get: Text })[];
  };
  readonly compare: {
    readonly title: Text;
    readonly what: Text;
    readonly standard: Text;
    readonly tool: Text;
    readonly rows: Record<
      'fields' | 'files' | 'videos' | 'images' | 'talk' | 'dates' | 'links' | 'proof' | 'cutover',
      { readonly what: Text; readonly standard: Text; readonly tool: Text }
    >;
  };
  readonly who: { readonly title: Text; readonly items: readonly Item[] };
  readonly gain: { readonly title: Text; readonly items: TextList };
  readonly faq: Step & { readonly items: Pairs };
  readonly cta: Step;
  readonly note: Text;
}

/** The words and pictures of a product's page on the company site. */
export interface ProductPitch {
  readonly seoTitle: Text;
  readonly seoDescription: Text;
  readonly heading: Text;
  readonly lead: Text;
  /** The main button; it opens the contact dialog for a demo. */
  readonly action: Text;
  readonly picture: Screenshot;
  readonly claim: Step;
  /** Questions people ask today, each answered in a sentence and a picture. */
  readonly questions: {
    readonly title: Text;
    readonly items: readonly {
      readonly question: Text;
      readonly answer: Text;
      readonly picture: Screenshot;
    }[];
  };
  /** Who gains: the person, and what changes for them. */
  readonly gains: {
    readonly title: Text;
    readonly items: readonly {
      readonly icon: IconName;
      readonly who: Text;
      readonly title: Text;
      readonly desc: Text;
    }[];
  };
  /** One line on each part of the product's own site; the figures are counted from the content. */
  readonly inside: {
    readonly title: Text;
    readonly desc: Text;
    readonly docs: Text;
    readonly useCases: Text;
    readonly upcoming: Text;
    readonly apis: Text;
    readonly pricing: Text;
  };
  readonly cta: Step;
}

/** The content of a product's "Getting started" page. */
export interface DocsStart {
  readonly title: Text;
  readonly lead: Text;
  readonly how: {
    readonly title: Text;
    readonly steps: readonly {
      readonly title: Text;
      readonly desc: Text;
      readonly link: StartLink;
    }[];
  };
  readonly roles: {
    readonly title: Text;
    readonly lead: Text;
    readonly items: readonly (Item & { readonly links: readonly StartLink[] })[];
  };
  readonly setup: {
    readonly title: Text;
    readonly lead: Text;
    readonly steps: readonly {
      readonly title: Text;
      readonly desc: Text;
      readonly links: readonly StartLink[];
    }[];
  };
  readonly benefits: {
    readonly title: Text;
    readonly items: readonly (Item & { readonly to: string })[];
  };
  readonly topics: Text;
}

export interface DocGroup {
  readonly label: Text;
  readonly modules: readonly string[];
}

export interface UseCase {
  readonly icon: IconName;
  readonly title: Text;
  readonly desc: Text;
  readonly outcomes: TextList;
}

export interface UseCaseCategory {
  readonly id: string;
  readonly icon: IconName;
  readonly title: string;
}

/** A use case with a page of its own, made by scripts/use-cases.mjs. In English only, like the guides. */
export interface UseCaseStory {
  readonly id: string;
  readonly category: string;
  /** On its card. */
  readonly title: string;
  readonly desc: string;
  readonly kicker: string;
  /** May hold a line break. */
  readonly heading: string;
  readonly lead: string;
  /** The stages of the example request. */
  readonly stages: readonly string[];
  /** Trusted HTML, shown in the hero; links start with __ROOT__ (the product's root). */
  readonly extra: string;
  /** Trusted HTML: the rest of the page. Styled in styles/use-case.scss. */
  readonly html: string;
  readonly cta: { readonly title: string; readonly desc: string };
  readonly note?: string;
  /** Where this case can be seen in the system; without it, the product's `tryUrl`. */
  readonly url?: string;
}

export type RoadmapStatus = 'dev' | 'planned' | 'exploring';

export interface RoadmapItem {
  readonly status: RoadmapStatus;
  readonly icon: IconName;
  readonly title: Text;
  readonly desc: Text;
}

export interface PricingPlan {
  readonly id: string;
  readonly name: Text;
  readonly price: Text;
  readonly period: Text;
  readonly desc: Text;
  readonly features: TextList;
  readonly featured?: boolean;
}

export interface ComparisonRow {
  readonly label: Text;
  /** One value per plan, in plan order: included / not included / a short text. */
  readonly values: readonly (boolean | Text)[];
}

export interface Pricing {
  readonly lead: Text;
  readonly plans: readonly PricingPlan[];
  readonly comparison: readonly ComparisonRow[];
  readonly faq: Pairs;
  /** Plans that build on each other, from the smallest up; used in place of `plans` and `comparison`. */
  readonly tiers?: readonly PricingTier[];
  /** Every feature, in groups. */
  readonly groups?: readonly PricingGroup[];
  readonly words?: {
    readonly seoTitle: Text;
    readonly seoDescription: Text;
    readonly heading: Text;
    readonly price: Text;
    readonly all: Text;
    readonly has: Text;
    readonly custom: Text;
    readonly see: Text;
    readonly count: Text;
    readonly show: Text;
    readonly everything: Text;
    readonly only: Text;
    readonly new: Text;
    readonly tag: Text;
    readonly choose: Text;
    readonly compare: Text;
    readonly compareDesc: Text;
    readonly cta: Step;
  };
}

export interface PricingTier {
  readonly id: string;
  readonly icon: IconName;
  readonly name: Text;
  readonly line: Text;
  /** What it adds to the plan before it. */
  readonly highlights: TextList;
  readonly featured?: boolean;
  /** Any mix of the features, agreed with the customer. */
  readonly custom?: boolean;
}

export interface PricingGroup {
  readonly icon: IconName;
  readonly title: Text;
  /** The first plan that has it, by its place in `tiers`. */
  readonly level: number;
  readonly items: readonly {
    readonly label: Text;
    /** The page that explains it, inside the product's site. */
    readonly path: string;
  }[];
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/** Where a parameter is sent. Left out, it is listed under a plain "Parameters" heading. */
export type ApiParamIn = 'path' | 'query' | 'body' | 'form';

export interface ApiParam {
  readonly name: string;
  readonly type: string;
  readonly required: boolean;
  readonly desc: Text;
  readonly in?: ApiParamIn;
}

/** One field of a response body; nested fields are written as `parent.child` or `list[].child`. */
export interface ApiField {
  readonly name: string;
  readonly type: string;
  readonly desc: Text;
}

/** Another response the endpoint can give, shown as its own tab, e.g. "403". */
export interface ApiResponseExample {
  readonly label: string;
  readonly body: string;
}

export interface ApiEndpoint {
  readonly id: string;
  readonly method: HttpMethod;
  readonly path: string;
  /** Short name shown in the endpoint index, e.g. "Start a request". */
  readonly title: Text;
  readonly summary: Text;
  readonly params?: readonly ApiParam[];
  readonly request?: string;
  readonly response: string;
  /** Set to list the request headers and show a ready-to-run cURL tab. */
  readonly auth?: 'token' | 'none';
  /** System role permission the caller needs, e.g. "Users: Explore". */
  readonly permission?: Text;
  /** A rule worth knowing before calling, shown under the description. */
  readonly note?: Text;
  /** `path` with sample values and query string, for the cURL tab. Defaults to `path`. */
  readonly example?: string;
  /** Response body schema. */
  readonly fields?: readonly ApiField[];
  readonly otherResponses?: readonly ApiResponseExample[];
}

/** A resource group in the API reference (e.g. "Requests"), shown as a heading in the index. */
export interface ApiGroup {
  readonly id: string;
  /** Shown beside the group in the index. */
  readonly icon?: IconName;
  readonly title: Text;
  readonly endpoints: readonly ApiEndpoint[];
}

export interface ApiError {
  readonly status: string;
  readonly meaning: Text;
}

export interface ApiReference {
  readonly overview: Text;
  readonly baseUrl: string;
  /** Request/response format, e.g. "JSON over HTTPS". */
  readonly format: Text;
  readonly versioning: Text;
  readonly auth: Text;
  readonly authExample: string;
  /** Headers used across the API, listed under Authentication. */
  readonly headers?: readonly ApiParam[];
  readonly groups: readonly ApiGroup[];
  readonly errors: {
    readonly overview: Text;
    readonly codes: readonly ApiError[];
    readonly example: string;
  };
}

export type ReleaseTag = 'new' | 'improved' | 'fixed' | 'breaking';

export interface Release {
  readonly version: string;
  /** ISO date, e.g. 2026-10-01 */
  readonly date: string;
  readonly title: Text;
  readonly notes: readonly { readonly tag: ReleaseTag; readonly text: Text }[];
}

/** The light part of a product: enough for menus, footer, product rows and the contact dialog. */
export interface ProductMeta {
  readonly id: string;
  readonly icon: IconName;
  readonly name: Text;
  readonly full?: Text;
  readonly tagline: Text;
  readonly summary: Text;
  /** Real logo; when missing, ProductLogo renders the Yaquoti mark + name as a wordmark. */
  readonly logo?: LogoAsset;
  /** Where "Try it live" sends visitors (a trial or sign-up URL); when missing, it opens a demo request. */
  readonly tryUrl?: string;
  /** It has a page on the company site only: no docs, pricing or other pages of its own. */
  readonly onePage?: boolean;
}

/**
 * One product = one config object. Adding a product means adding a folder in
 * `content/products/` and one line in `content/products/index.ts`.
 */
export interface Product extends ProductMeta {
  /** Key capabilities shown on the overview and product home. */
  readonly capabilities: readonly Item[];
  /** "Who it's for" on the company overview page. */
  readonly audience: { readonly lead: Text; readonly items: readonly Item[] };
  readonly docs: {
    readonly gettingStarted: TextList;
    /** A full "Getting started" page; without it, the page lists the steps and all modules. */
    readonly start?: DocsStart;
    readonly groups: readonly DocGroup[];
    readonly modules: readonly DocModule[];
  };
  readonly useCases: {
    readonly lead: Text;
    readonly items: readonly UseCase[];
    /** With stories, the page starts from these, and `items` becomes a short list after them. */
    readonly categories?: readonly UseCaseCategory[];
    readonly stories?: readonly UseCaseStory[];
  };
  readonly upcoming: { readonly lead: Text; readonly items: readonly RoadmapItem[] };
  readonly pricing: Pricing;
  readonly api: ApiReference;
  readonly releases: readonly Release[];
  /** Words of its own for the home page; without them, it uses the tagline and the summary. */
  readonly home?: ProductHome;
  /** A page of its own on the company site; without it, the page lists the capabilities and the audience. */
  readonly pitch?: ProductPitch;
  readonly builder?: ProductBuilder;
  /** A page of its own on the company site, for a migration product. */
  readonly migration?: ProductMigration;
}
