import MachineTranslationBanner from './components/MachineTranslationBanner';
import ApiKeyWidget from './components/controlpanel/ApiKey/ApiKeyWidget';
import ChoicesWidget from './components/controlpanel/Choices/ChoicesWidget';
import GlossaryIdsWidget from './components/controlpanel/Glossary/GlossaryIdsWidget';
import MemoryIdsWidget from './components/controlpanel/TranslationMemory/MemoryIdsWidget';
import StyleIdsWidget from './components/controlpanel/StyleRules/StyleIdsWidget';
import StyleProfileWidget from './components/controlpanel/StyleRules/StyleProfileWidget';
import MetadataMappingWidget from './components/controlpanel/MetadataMapping/MetadataMappingWidget';
import MetadataSelectionWidget from './components/controlpanel/MetadataSelection/MetadataSelectionWidget';
import TranslateMenuItem from './components/TranslateMenuItem';
import TranslationsMenu from './components/TranslationsMenu';
import TranslateView from './components/TranslateView';
import TranslationLinksView from './components/TranslationLinksView';
import type { VoltoConfig } from './types';
import './theme/translations.css';
import './theme/controlpanel.css';

const applyConfig = (config: VoltoConfig): VoltoConfig => {
  config.settings.appExtras = [
    ...(config.settings.appExtras || []),
    { match: '/', component: TranslateMenuItem },
  ];

  config.registerSlotComponent({
    slot: 'aboveContent',
    name: 'machineTranslationBanner',
    component: MachineTranslationBanner,
  });

  config.settings.apiExpanders = [
    ...(config.settings.apiExpanders || []),
    { match: '', GET_CONTENT: ['machine_translation'] },
  ];

  config.settings.additionalToolbarComponents = {
    ...(config.settings.additionalToolbarComponents || {}),
    translations: { component: TranslationsMenu, wrapper: null },
  };

  // the control panel names these widgets for its metadata fields
  const widgets = config.widgets as { widget: Record<string, unknown> };
  widgets.widget.translation_metadata_mapping = MetadataMappingWidget;
  widgets.widget.translation_metadata_selection = MetadataSelectionWidget;
  widgets.widget.translation_api_key = ApiKeyWidget;
  widgets.widget.translation_choices = ChoicesWidget;
  widgets.widget.translation_glossary_ids = GlossaryIdsWidget;
  widgets.widget.translation_memory_ids = MemoryIdsWidget;
  widgets.widget.translation_style_ids = StyleIdsWidget;
  widgets.widget.translation_style_profile = StyleProfileWidget;

  config.addonRoutes = [
    ...(config.addonRoutes || []),
    { path: '/**/translate', component: TranslateView, exact: true },
    {
      path: '/**/translation-links',
      component: TranslationLinksView,
      exact: true,
    },
  ];

  config.settings.nonContentRoutes = [
    ...(config.settings.nonContentRoutes || []),
    '/translate',
    '/translation-links',
  ];

  return config;
};

export default applyConfig;
