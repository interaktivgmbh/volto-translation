import { defineMessages } from 'react-intl';

const messages = defineMessages({
  noMemory: {
    id: 'volto-translation-memory-none',
    defaultMessage: 'without translation memory',
  },
  noDirections: {
    id: 'volto-translation-memory-no-directions',
    defaultMessage: 'There is no target language to translate into.',
  },
  list: {
    id: 'volto-translation-memory-list',
    defaultMessage: 'Show available translation memories',
  },
  loading: {
    id: 'volto-translation-memory-loading',
    defaultMessage: 'Loading the translation memories …',
  },
  count: {
    id: 'volto-translation-memory-count',
    defaultMessage:
      '{count, plural, =0 {The account has no translation memories.} one {The account has one translation memory.} other {The account has # translation memories.}}',
  },
  notListed: {
    id: 'volto-translation-memory-not-listed',
    defaultMessage: 'The translation memories could not be loaded: {message}',
  },
  columnName: {
    id: 'volto-translation-memory-column-name',
    defaultMessage: 'Name',
  },
  columnDirection: {
    id: 'volto-translation-memory-column-direction',
    defaultMessage: 'Direction',
  },
  columnSegments: {
    id: 'volto-translation-memory-column-segments',
    defaultMessage: 'Segments',
  },
  columnId: {
    id: 'volto-translation-memory-column-id',
    defaultMessage: 'ID',
  },
  columnAction: {
    id: 'volto-translation-memory-column-action',
    defaultMessage: 'Action',
  },
  take: {
    id: 'volto-translation-memory-take',
    defaultMessage: 'Use for {language}',
  },
  taken: {
    id: 'volto-translation-memory-taken',
    defaultMessage: '✓ Used for {language}',
  },
  unknown: {
    id: 'volto-translation-memory-unknown',
    defaultMessage: 'Not found in the account',
  },
  otherDirection: {
    id: 'volto-translation-memory-other-direction',
    defaultMessage: '“{name}” is for {direction}',
  },
});

export default messages;
