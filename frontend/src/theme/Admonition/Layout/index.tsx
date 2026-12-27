import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import type {Props} from '@theme/Admonition/Layout';

const TONES: Record<string, string> = {
  tip: 'tip',
  success: 'tip',
  info: 'info',
  important: 'info',
  warning: 'warning',
  caution: 'warning',
  danger: 'danger',
};

/** `:::note`, `:::tip`, `:::info`, `:::warning`, `:::danger` as Zinc callouts (the icon comes from the sheet). */
export default function AdmonitionLayout({type, title, children, id}: Props): ReactNode {
  return (
    <div className={clsx('zn-callout', `zn-callout-${TONES[type] ?? 'note'}`, 'theme-admonition')} id={id}>
      {title ? <span className="zn-callout-title tb-callout-title">{title}</span> : null}
      {children}
    </div>
  );
}
