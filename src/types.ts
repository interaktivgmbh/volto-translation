// The shapes of the `@translate` REST endpoint of interaktiv.translation, and
// the slices of Volto state this add-on reads. Only the fields we consume.
export interface TranslationLanguage {
  code: string;
  title?: string;
  // offered for machine translation; the others by hand only
  machine?: boolean;
}

export interface TranslationLanguageEntry {
  url?: string | null;
  status?: string | null;
  working_copy?: { url?: string; status?: string } | null;
}

export interface TranslationInfo {
  configured: boolean;
  provider?: string | null;
  languages?: TranslationLanguage[];
  working_copies_enabled?: boolean;
  translations?: Record<string, TranslationLanguageEntry>;
  is_working_copy?: boolean;
  baseline_url?: string | null;
  // the open working copy of the content itself, if it has one
  working_copy_url?: string | null;
  translatable?: boolean;
  // whether Plone's own form may translate it by hand: not without a language
  manual_translatable?: boolean;
  // why it is not translatable, said by the backend in the user's language
  refusal?: { code: string; message: string } | null;
}

export interface TranslationLinkReport {
  // what it points at; an older backend does not tell
  kind?: 'image' | 'file' | 'link';
  // an older backend does not tell
  status?: TranslationLinkStatus;
  text?: string;
  before?: string;
  after?: string | null;
}

// how a link stands to the language of the content that holds it
export type TranslationLinkStatus =
  | 'translated'
  | 'translatable'
  | 'untranslated'
  | 'independent'
  | 'broken'
  | 'external';

// GET @translation-links: one link of the content as it is now
export interface TranslationLink {
  text?: string | null;
  kind?: 'image' | 'file' | 'link';
  status: TranslationLinkStatus;
  url?: string | null;
  // where a translatable link could point instead
  translation?: string | null;
}

export interface TranslationLinks {
  language?: string | null;
  items: TranslationLink[];
  summary?: Partial<Record<TranslationLinkStatus, number>>;
}

export interface TranslationMetadataReport {
  field?: string;
  before?: string;
  after?: string | null;
}

export interface TranslationReport {
  source_language?: string | null;
  target_language: string;
  fields: string[];
  stored_as?: 'translation' | 'working_copy' | 'in_place' | null;
  created?: boolean;
  title?: string;
  '@id'?: string;
  links?: TranslationLinkReport[];
  metadata?: TranslationMetadataReport[];
  copied?: string[];
}

export interface TranslationResult {
  target_language: string;
  fields?: Record<string, unknown>;
  saved?: boolean;
  '@id'?: string;
  report?: TranslationReport;
}

export interface TranslationContent {
  '@id': string;
  '@type': string;
  title?: string;
  language?: string | { token?: string };
  '@components'?: {
    translations?: { items?: Array<{ language?: string; '@id'?: string }> };
  };
  working_copy?: { '@id'?: string };
  working_copy_of?: { '@id'?: string };
}

// The metadata mapping of the control panel: per field one row per value,
// with one entry per language. A missing language keeps the source value.
export type MetadataMappingRow = Record<string, string>;
export type MetadataMapping = Record<string, MetadataMappingRow[]>;

// GET @translation-fields: per content type its fields and how the
// translation treats them, as the backend suggests it.
export type FieldRole = 'always' | 'default' | 'impossible';
export type FieldMode = 'translate' | 'copy' | 'mapping';
// how a site may choose a field to go along
export type ChosenMode = 'translate' | 'copy';
export type FieldReason =
  | 'always'
  | 'primary'
  | 'field_name'
  | 'language_independent'
  | 'field_type'
  | 'reference'
  | 'link';

export interface TranslationField {
  id: string;
  title: string;
  fieldset: string;
  kind: string;
  role: FieldRole;
  // how the field goes along by its kind: what the choice suggests
  mode: FieldMode | null;
  // the modes a site may choose for the field; none where it has no choice
  modes?: ChosenMode[];
  reason: FieldReason;
  // the saved mapping has values for it; the control panel uses its own
  mapped: boolean;
  // may be added to the metadata mapping: a field of texts going along by its type
  mappable?: boolean;
}

// The control panel's choice: per content type the fields that go along, each
// translated or taken over. A type without an entry takes only what always
// goes along and what is mapped.
export type ChosenFields = Record<string, ChosenMode>;
export type MetadataSelection = Record<string, ChosenFields>;

export interface TranslationFieldsType {
  id: string;
  title: string;
  fields: TranslationField[];
}

// POST @translation-connection: does the translation service answer?
export interface ConnectionResult {
  ok: boolean;
  provider?: string;
  plan?: 'free' | 'pro' | null;
  character_count?: number | null;
  character_limit?: number | null;
  // why not, for the front end to say in its own words
  code?: string;
  message?: string;
}

// one glossary of the translation service's account
export interface Glossary {
  id: string;
  name: string;
  source: string;
  target: string;
  entries?: number | null;
}

// POST @translation-glossaries: the account's glossaries, or why not
export interface GlossariesResult {
  ok: boolean;
  provider?: string;
  glossaries?: Glossary[];
  code?: string;
  message?: string;
}

// one style rule list of the translation service's account
export interface StyleRuleList {
  id: string;
  name: string;
  // lower case, a language ("en") or a variant ("en-gb")
  language: string;
}

// POST @translation-style-rules: the account's style rule lists, or why not
export interface StyleRulesResult {
  ok: boolean;
  provider?: string;
  style_rules?: StyleRuleList[];
  code?: string;
  message?: string;
}

// one style profile of the translation service's account, with the number of
// glossaries, style rule lists and translation memories it bundles
export interface StyleProfile {
  id: string;
  name: string;
  description?: string;
  glossaries: number;
  style_rules: number;
  translation_memories: number;
}

// POST @translation-style-profiles: the account's style profiles, or why not
export interface StyleProfilesResult {
  ok: boolean;
  provider?: string;
  style_profiles?: StyleProfile[];
  code?: string;
  message?: string;
}

// one translation memory of the translation service's account: of one source
// language, for one or several target languages (lower case)
export interface TranslationMemory {
  id: string;
  name: string;
  source: string;
  targets: string[];
  segments?: number | null;
}

// POST @translation-memories: the account's translation memories, or why not
export interface TranslationMemoriesResult {
  ok: boolean;
  provider?: string;
  translation_memories?: TranslationMemory[];
  code?: string;
  message?: string;
}

// GET @translation-connection: how the stored API key is kept, never the key
export interface ApiKeyStatus {
  stored: boolean;
  encryption: 'environment' | 'site' | 'none' | null;
  readable: boolean;
}

export interface SiteData {
  'plone.default_language'?: string;
  'plone.available_languages'?: string[];
}

export interface TranslationState {
  content?: { data?: TranslationContent };
  site?: { data?: SiteData };
  userSession?: { token?: string };
  actions?: { actions?: { object_buttons?: Array<{ id?: string }> } };
}

export interface ApiError {
  message?: string;
  response?: {
    body?: {
      message?: string;
      type?: string;
      // what was refused, and the values its message names
      code?: string;
      values?: Record<string, string>;
    };
  };
}

export interface VoltoConfig {
  settings: {
    apiExpanders?: unknown[];
    appExtras?: unknown[];
    nonContentRoutes?: unknown[];
    [key: string]: unknown;
  };
  addonRoutes?: unknown[];
  registerSlotComponent: (options: {
    slot: string;
    name: string;
    component: unknown;
    predicates?: unknown[];
  }) => void;
  [key: string]: unknown;
}
