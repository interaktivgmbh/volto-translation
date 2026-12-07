import { defineMessages } from 'react-intl';

const messages = defineMessages({
  noProfile: {
    id: 'volto-translation-style-profile-none',
    defaultMessage: 'without style profile',
  },
  replaces: {
    id: 'volto-translation-style-profile-replaces',
    defaultMessage:
      'With this profile, the glossary IDs and style rule IDs above are not sent.',
  },
  list: {
    id: 'volto-translation-style-profile-list',
    defaultMessage: 'Show available style profiles',
  },
  loading: {
    id: 'volto-translation-style-profile-loading',
    defaultMessage: 'Loading the style profiles …',
  },
  count: {
    id: 'volto-translation-style-profile-count',
    defaultMessage:
      '{count, plural, =0 {The account has no style profiles.} one {The account has one style profile.} other {The account has # style profiles.}}',
  },
  notListed: {
    id: 'volto-translation-style-profile-not-listed',
    defaultMessage: 'The style profiles could not be loaded: {message}',
  },
  columnName: {
    id: 'volto-translation-style-profile-column-name',
    defaultMessage: 'Name',
  },
  columnContent: {
    id: 'volto-translation-style-profile-column-content',
    defaultMessage: 'Bundles',
  },
  content: {
    id: 'volto-translation-style-profile-content',
    defaultMessage:
      'Glossaries: {glossaries}, style rule lists: {styleRules}, translation memories: {memories}',
  },
  columnId: {
    id: 'volto-translation-style-profile-column-id',
    defaultMessage: 'ID',
  },
  columnAction: {
    id: 'volto-translation-style-profile-column-action',
    defaultMessage: 'Action',
  },
  take: {
    id: 'volto-translation-style-profile-take',
    defaultMessage: 'Use',
  },
  taken: {
    id: 'volto-translation-style-profile-taken',
    defaultMessage: '✓ Used',
  },
  unknown: {
    id: 'volto-translation-style-profile-unknown',
    defaultMessage: 'Not found in the account',
  },
});

export default messages;
