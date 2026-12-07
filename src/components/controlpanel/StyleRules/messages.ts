import { defineMessages } from 'react-intl';

const messages = defineMessages({
  noStyleRules: {
    id: 'volto-translation-style-rules-none',
    defaultMessage: 'without style rules',
  },
  noTargets: {
    id: 'volto-translation-style-rules-no-targets',
    defaultMessage: 'There is no target language to translate into.',
  },
  list: {
    id: 'volto-translation-style-rules-list',
    defaultMessage: 'Show available style rules',
  },
  loading: {
    id: 'volto-translation-style-rules-loading',
    defaultMessage: 'Loading the style rules …',
  },
  count: {
    id: 'volto-translation-style-rules-count',
    defaultMessage:
      '{count, plural, =0 {The account has no style rule lists.} one {The account has one style rule list.} other {The account has # style rule lists.}}',
  },
  notListed: {
    id: 'volto-translation-style-rules-not-listed',
    defaultMessage: 'The style rules could not be loaded: {message}',
  },
  columnName: {
    id: 'volto-translation-style-rules-column-name',
    defaultMessage: 'Name',
  },
  columnLanguage: {
    id: 'volto-translation-style-rules-column-language',
    defaultMessage: 'Language',
  },
  columnId: {
    id: 'volto-translation-style-rules-column-id',
    defaultMessage: 'ID',
  },
  columnAction: {
    id: 'volto-translation-style-rules-column-action',
    defaultMessage: 'Action',
  },
  take: {
    id: 'volto-translation-style-rules-take',
    defaultMessage: 'Use for {language}',
  },
  taken: {
    id: 'volto-translation-style-rules-taken',
    defaultMessage: '✓ Used for {language}',
  },
  unknown: {
    id: 'volto-translation-style-rules-unknown',
    defaultMessage: 'Not found in the account',
  },
  otherLanguage: {
    id: 'volto-translation-style-rules-other-language',
    defaultMessage: '“{name}” is for {language}',
  },
});

export default messages;
