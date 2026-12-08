# Changelog

## Unreleased

- Manage translations shows the status `machine_without_review` for content
  without a workflow.
- The translate page links an existing working copy instead of offering to
  overwrite it.
- The Translations menu has one entry per language; the translate page asks
  whether to translate by hand or by machine. Needs `languages` from
  `GET @translate`.
- The report shows links and metadata as separate sections with a summary.
- The banner on machine translated content has a title and a text per
  situation and names the source language. Needs `source_language` from the
  backend.
- Fix: the German title of Manage translations shows the page title again.
- Fix: prop type warning for `disabled` in Manage translations.
- Fix: the working copy hint and column of the translate page and Manage
  translations no longer share a message id.
- Disabled machine translate buttons in Manage translations show the reason
  on hover.
- Added widget for editing metadata-mapping in controlpanel providing xlsx
  import/export based on read-excel-file/write-excel-file
- Added widget for the glossary IDs per direction in the control panel; it
  lists the glossaries of the account on demand (`POST @translation-glossaries`)
  to take an ID over, and tells entered IDs that are not in the account or are
  for another direction.
- Fix: the metadata mapping shows its hint for a site without languages; it
  was hidden inside the form.
- Volto 16: the control panel widgets load the site languages from
  `GET @site` themselves; Volto 16 does not keep them in its state.
- The field selection explains references: taken over, pointing at the
  translation of their target. Needs `reason: reference` from the backend.
- The field selection explains link fields (`reason: link`), as the address
  of a link.
- A page with an open working copy is not offered for machine translation:
  the Translations menu and the translate page say to check it in or discard
  it first. Needs `working_copy_url` from `GET @translate`.
- Content without a language of its own is not offered for translation, by
  machine or by hand: the Translations menu, the translate page and Manage
  translations say why instead, in the words of the backend. Needs
  `manual_translatable` and `refusal` from `GET @translate`.
- The metadata mapping adds a field by choosing it from the fields of the
  site's content types that may be mapped, instead of typing its id. The
  field tabs show title and id; a mapped field no content type has is marked
  so. Needs `mappable` from `GET @translation-fields`.
- The working copy actions are back under "Manage content…" in the more menu,
  as Volto has them, and no longer in the Translations menu. Fix: the rule
  hiding Volto's own "Manage translations" there hid the whole list, the
  working copy actions with it; now only that entry goes. Volto 16: the
  add-on sets `hasWorkingCopySupport`, without which Volto 16 does not show
  them.
- New page "Link status" (`/translation-links` on a content, an entry in the
  Translations menu): the links of the content as it is now, grouped by how
  they stand to its language: a translation is available, target not found,
  without translation, external, in the language of the content, without a
  language of its own; images and files in a section of their own, as in the
  report. Read-only. Needs `GET @translation-links`.
- The report lists images and files in a section of their own instead of
  among the links: they are usually not translated. Needs `kind` in the link
  report of `POST @translate`; without it everything stays under the links.
- Fix: the translate page and the link status page no longer fail to
  hydrate when loaded directly; the toolbar is rendered once the page is
  mounted (`ToolbarPortal`). Fix: no prop type warning for the children of
  `Container` on these pages and in Manage translations.
- Fix: the Translations menu is offered in the contents view as well, for
  the folder shown, as Volto offers its own menus there.
- The Excel import of the metadata mapping takes all sheets of a file at
  once: it lists them and offers a field for each, chosen already where a
  sheet is named like one field, as the export names it. The field is chosen
  from the mapped fields and those that may be added; a sheet without a
  field is left out. The text input for the field is gone.
- The fields per content type choose in one place whether and how a field
  goes along: a choice in place of the checkbox, "Not selected", "Translate"
  or "Take over" for a text, "Not selected" or "Take over" for any other
  field. What always goes along, what the mapping translates and what cannot
  go along has no choice. The setting is saved as
  `{type: {field: "translate" | "copy"}}`. Needs `modes` from
  `GET @translation-fields` and the backend's upgrade step 1001 → 1002: a
  selection still saved as a list of fields is not shown.
- The Excel import of the metadata mapping tells what it changes before it
  is taken over: per sheet how many values are new, changed, dropped and
  unchanged in the chosen field, a row told by its value in the source
  language. A sheet without a row to import stays in the list with what is
  wrong with it, instead of being left out unseen; the import says why it is
  not offered yet, and a file that is no .xlsx gets a message of its own.
- After an Excel import the metadata mapping marks what it changed: new and
  changed values carry a bar and the word in their row, and a line above
  the table counts them and the dropped ones. The marks tell the table
  against the values before the import, so a value edited afterwards is
  marked as well; they go once the settings are saved.
- Fix: a project that lists "Translate to …" under "Manage content…" in the
  more menu keeps its other entries there, the working copy actions among
  them. The whole list went with those links; now only the links go, and
  the list with its heading where it holds nothing else.
- The Translations menu of a working copy no longer links to the original;
  the hint stays. Volto's toast on a working copy already leads there.
- The sections of the link status and of the report are easier to tell
  apart: the title of a section has the background of its hint, the two
  read as one head above the list.
- The Translations menu of content that cannot be translated at all, by
  machine or by hand, shows the reason of the backend only: no entries for
  Manage translations and Link status. That is content of a type without the
  behavior for multilingual content (`code: not_translatable`, new in the
  backend) and content without a language of its own.
- Added widget for the DeepL style rule IDs per target language in the control
  panel; it lists the style rule lists of the account on demand
  (`POST @translation-style-rules`) to take an ID over, and tells entered IDs
  that are not in the account or are for another language or variant.
- Added widget for the DeepL style profile ID in the control panel; it lists
  the style profiles of the account on demand
  (`POST @translation-style-profiles`) with what each bundles, to take an ID
  over, and says that a profile takes the place of the glossary and style
  rule IDs.
- Fix: in a project whose form gives the first field of a tab the focus on
  every rendering, typing into a field of the control panel jumped to
  "Offered target languages". The choices of several of the control panel
  (`translation_choices`) no longer take the focus of the form.
- Added widget for the DeepL translation memory IDs per direction in the
  control panel; it lists the translation memories of the account on demand
  (`POST @translation-memories`) to take an ID over, and tells entered IDs
  that are not in the account or are for another direction.

## 1.0.0-alpha.1 (2026-10-15)

- Initial public release.
