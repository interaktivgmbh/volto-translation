import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { Button, Input } from 'semantic-ui-react';
import FormFieldWrapper from '@plone/volto/components/manage/Widgets/FormFieldWrapper';
import { fetchStyleRules } from '../../../helpers/translateApi';
import { languageName } from '../../../helpers/languages';
import { languageCodes } from '../../../helpers/metadataMapping';
import { useSiteLanguages } from '../../../helpers/siteLanguages';
import type { StyleRuleList, StyleRulesResult } from '../../../types';
import type { InputData } from '../MetadataMapping/utils';
import { CODE_MESSAGES } from '../ApiKey/messages';
import messages from './messages';

type StyleIds = Record<string, string>;

interface StyleIdsWidgetProps {
  id: string;
  value?: unknown;
  onChange: (id: string, value: StyleIds) => void;
  formData?: {
    target_languages?: unknown;
    target_variants?: unknown;
    provider?: unknown;
    api_key?: unknown;
    api_url?: unknown;
  };
  [key: string]: unknown;
}

type ListState =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'done'; result: StyleRulesResult }
  | { kind: 'failed'; message: string };

function normalisedStyles(value: unknown): StyleIds {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as StyleIds)
    : {};
}

function baseCode(code: string): string {
  return code.toLowerCase().split('-')[0];
}

// One DeepL style rule list per offered target language, as the form holds
// them; it counts whatever language is translated from. IDs of languages no
// longer offered stay stored, untouched. On demand, the lists of the account
// are shown, with the settings of the form, to take an ID over from.
const StyleIdsWidget = (props: StyleIdsWidgetProps) => {
  const { id, value, onChange, formData } = props;
  const intl = useIntl();
  const { source, available: siteLanguages } = useSiteLanguages();
  const [list, setList] = useState<ListState>({ kind: 'idle' });

  const offered = languageCodes(formData?.target_languages);
  // an empty choice offers every site language
  const targets = (offered.length ? offered : siteLanguages).filter(
    (code) => code !== source,
  );
  const variants = languageCodes(formData?.target_variants).map((code) =>
    code.toLowerCase(),
  );
  const styles = normalisedStyles(value);
  const name = (code: string) => languageName(code, intl.locale);

  // a list says nothing about a key or a service changed since
  useEffect(() => {
    setList({ kind: 'idle' });
  }, [formData?.provider, formData?.api_key, formData?.api_url]);

  const change = (target: string, text: string) => {
    const next = { ...styles };
    if (text.trim()) {
      next[target] = text.trim();
    } else {
      delete next[target];
    }
    onChange(id, next);
  };

  const loadList = () => {
    setList({ kind: 'loading' });
    fetchStyleRules({
      provider: formData?.provider,
      api_key: formData?.api_key,
      api_url: formData?.api_url,
    })
      .then((result) => setList({ kind: 'done', result }))
      .catch((error: Error) =>
        setList({ kind: 'failed', message: String(error?.message || error) }),
      );
  };

  const listed: StyleRuleList[] | null =
    list.kind === 'done' && list.result.ok
      ? list.result.style_rules || []
      : null;

  // the variant a target language is translated into, if one is named
  const variantOf = (target: string) =>
    target.includes('-')
      ? target.toLowerCase()
      : variants.find((variant) => baseCode(variant) === baseCode(target));

  // a list of a language serves its variants; a list of a variant only that one
  const fits = (rules: StyleRuleList, target: string) => {
    if (baseCode(rules.language) !== baseCode(target)) {
      return false;
    }
    const variant = variantOf(target);

    return !rules.language.includes('-') || !variant
      ? true
      : rules.language === variant;
  };

  // what the list tells of an entered ID
  const rowHint = (target: string) => {
    const entered = styles[target];
    if (!listed || !entered) {
      return null;
    }
    const rules = listed.find((entry) => entry.id === entered);
    if (!rules) {
      return { kind: 'problem', text: intl.formatMessage(messages.unknown) };
    }
    if (!fits(rules, target)) {
      return {
        kind: 'problem',
        text: intl.formatMessage(messages.otherLanguage, {
          name: rules.name,
          language: name(rules.language),
        }),
      };
    }

    return { kind: 'ok', text: `✓ ${rules.name}` };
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

  const listId = `${id}-style-rules-list`;

  return (
    <FormFieldWrapper {...props} className="translation-glossary-ids">
      {targets.length === 0 && <p>{intl.formatMessage(messages.noTargets)}</p>}
      {targets.map((target) => {
        const inputId = `${id}-${target}`;
        const hint = rowHint(target);

        return (
          <div key={target} className="translation-glossary-row">
            <label htmlFor={inputId}>{name(target)}</label>
            <Input
              id={inputId}
              value={styles[target] || ''}
              placeholder={intl.formatMessage(messages.noStyleRules)}
              aria-describedby={hint ? `${inputId}-hint` : undefined}
              onChange={(_event: React.SyntheticEvent, data: InputData) =>
                change(target, String(data.value))
              }
            />
            {hint && (
              <span
                id={`${inputId}-hint`}
                className={`translation-glossary-hint ${hint.kind}`}
              >
                {hint.text}
              </span>
            )}
          </div>
        );
      })}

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
                  {intl.formatMessage(messages.columnLanguage)}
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
              {listed.map((rules) => (
                <tr key={rules.id}>
                  <td>{rules.name}</td>
                  <td>{name(rules.language)}</td>
                  <td>
                    <code>{rules.id}</code>
                  </td>
                  <td>
                    {targets
                      .filter((target) => fits(rules, target))
                      .map((target) =>
                        styles[target] === rules.id ? (
                          <span
                            key={target}
                            className="translation-glossary-hint ok"
                          >
                            {intl.formatMessage(messages.taken, {
                              language: name(target),
                            })}
                          </span>
                        ) : (
                          <Button
                            key={target}
                            type="button"
                            basic
                            size="small"
                            className="translation-connection-button"
                            onClick={() => change(target, rules.id)}
                          >
                            {intl.formatMessage(messages.take, {
                              language: name(target),
                            })}
                          </Button>
                        ),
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

export default StyleIdsWidget;
