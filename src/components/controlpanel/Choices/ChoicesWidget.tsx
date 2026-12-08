import React from 'react';
import ArrayWidget from '@plone/volto/components/manage/Widgets/ArrayWidget';

// Volto's choice of several, without the focus of the form. Volto mounts that
// widget anew on every rendering of the form, and it takes the focus when the
// form says it has it. A project whose form says so on every rendering (an
// override with an older form) lost the focus of the field typed into.
const ChoicesWidget = (props: Record<string, unknown>) => (
  <ArrayWidget {...props} focus={false} />
);

export default ChoicesWidget;
