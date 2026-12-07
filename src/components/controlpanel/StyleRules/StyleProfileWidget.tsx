import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { Button, Input } from 'semantic-ui-react';
import FormFieldWrapper from '@plone/volto/components/manage/Widgets/FormFieldWrapper';
import { fetchStyleProfiles } from '../../../helpers/translateApi';
import type { StyleProfile, StyleProfilesResult } from '../../../types';
import type { InputData } from '../MetadataMapping/utils';
import { CODE_MESSAGES } from '../ApiKey/messages';
import messages from './profileMessages';

interface StyleProfileWidgetProps {
  id: string;
  value?: unknown;
  onChange: (id: string, value: string) => void;
  formData?: {
    provider?: unknown;
    api_key?: unknown;
    api_url?: unknown;
  };
  [key: string]: unknown;
}

type ListState =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'done'; result: StyleProfilesResult }
  | { kind: 'failed'; message: string };

// The DeepL style profile of the site, as the form holds it: one ID that
// takes the place of the glossary and style rule IDs. On demand, the profiles
// of the account are shown, with the settings of the form, to take an ID over.
const StyleProfileWidget = (props: StyleProfileWidgetProps) => {
  const { id, value, onChange, formData } = props;
  const intl = useIntl();
  const [list, setList] = useState<ListState>({ kind: 'idle' });
  const entered = typeof value === 'string' ? value : '';

  // a list says nothing about a key or a service changed since
  useEffect(() => {
    setList({ kind: 'idle' });
  }, [formData?.provider, formData?.api_key, formData?.api_url]);

  const change = (text: string) => onChange(id, text.trim());

  const loadList = () => {
    setList({ kind: 'loading' });
    fetchStyleProfiles({
      provider: formData?.provider,
      api_key: formData?.api_key,
      api_url: formData?.api_url,
    })
      .then((result) => setList({ kind: 'done', result }))
      .catch((error: Error) =>
        setList({ kind: 'failed', message: String(error?.message || error) }),
      );
  };

  const listed: StyleProfile[] | null =
    list.kind === 'done' && list.result.ok
      ? list.result.style_profiles || []
      : null;

  // what the list tells of the entered ID
  const hint = () => {
    if (!listed || !entered) {
      return null;
    }
    const profile = listed.find((entry) => entry.id === entered);

    return profile
      ? { kind: 'ok', text: `✓ ${profile.name}` }
      : { kind: 'problem', text: intl.formatMessage(messages.unknown) };
  };

  const status = () => {
    if (list.kind === 'loading') {
      return intl.formatMessage(messages.loading);
    }
    if (list.kind === 'failed') {
      return `✗ ${intl.formatMessage(messages.notListed, { message: list.message })}`;
    }
    if (list.kind === 'done' && !list.result.ok) {
      const known = list.result.code && CODE_MESSAGES[list.result.code];
      return `✗ ${
        known
          ? intl.formatMessage(known)
          : intl.formatMessage(messages.notListed, {
              message: list.result.message || '',
            })
      }`;
    }
    if (listed) {
      return intl.formatMessage(messages.count, { count: listed.length });
    }

    return '';
  };

  // the label of the field wrapper points here
  const inputId = `field-${id}`;
  const listId = `${id}-style-profile-list`;
  const entryHint = hint();

  return (
    <FormFieldWrapper {...props} className="translation-glossary-ids">
      <div className="translation-glossary-row">
        <Input
          id={inputId}
          value={entered}
          placeholder={intl.formatMessage(messages.noProfile)}
          aria-describedby={
            entered ? `${inputId}-replaces ${inputId}-hint` : undefined
          }
          onChange={(_event: React.SyntheticEvent, data: InputData) =>
            change(String(data.value))
          }
        />
        {entryHint && (
          <span
            id={`${inputId}-hint`}
            className={`translation-glossary-hint ${entryHint.kind}`}
          >
            {entryHint.text}
          </span>
        )}
      </div>
      {entered && (
        <p id={`${inputId}-replaces`}>
          {intl.formatMessage(messages.replaces)}
        </p>
      )}

      <div className="translation-glossary-list">
        <Button
          type="button"
          basic
          className="translation-connection-button"
          loading={list.kind === 'loading'}
          disabled={list.kind === 'loading'}
          aria-describedby={`${listId}-status`}
          onClick={loadList}
        >
          {intl.formatMessage(messages.list)}
        </Button>
        {/* read out when the list arrives */}
        <span
          id={`${listId}-status`}
          className={`translation-connection-result ${
            list.kind === 'failed' || (list.kind === 'done' && !list.result.ok)
              ? 'problem'
              : ''
          }`}
          role="status"
          aria-live="polite"
        >
          {status()}
        </span>
        {listed && listed.length > 0 && (
          <table id={listId} className="ui very basic compact table">
            <thead>
              <tr>
                <th scope="col">{intl.formatMessage(messages.columnName)}</th>
                <th scope="col">
                  {intl.formatMessage(messages.columnContent)}
                </th>
                <th scope="col">{intl.formatMessage(messages.columnId)}</th>
                <th scope="col">
                  <span className="metadata-mapping-sr-only">
                    {intl.formatMessage(messages.columnAction)}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {listed.map((profile) => (
                <tr key={profile.id}>
                  <td>
                    {profile.name}
                    {profile.description && (
                      <>
                        <br />
                        <small>{profile.description}</small>
                      </>
                    )}
                  </td>
                  <td>
                    {intl.formatMessage(messages.content, {
                      glossaries: profile.glossaries,
                      styleRules: profile.style_rules,
                      memories: profile.translation_memories,
                    })}
                  </td>
                  <td>
                    <code>{profile.id}</code>
                  </td>
                  <td>
                    {entered === profile.id ? (
                      <span className="translation-glossary-hint ok">
                        {intl.formatMessage(messages.taken)}
                      </span>
                    ) : (
                      <Button
                        type="button"
                        basic
                        size="small"
                        className="translation-connection-button"
                        onClick={() => change(profile.id)}
                      >
                        {intl.formatMessage(messages.take)}
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </FormFieldWrapper>
  );
};

export default StyleProfileWidget;
