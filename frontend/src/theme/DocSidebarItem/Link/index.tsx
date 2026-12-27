import React, {type ReactNode} from 'react';
import DocSidebarItemLink from '@theme-original/DocSidebarItem/Link';
import type {Props} from '@theme/DocSidebarItem/Link';

/** Zinc's nav item; `aria-current="page"`, set by Docusaurus, is what makes it the active sticker. */
export default function DocSidebarItemLinkWrapper(props: Props): ReactNode {
  const extra = {className: 'zn-nav'} as Partial<Props>;
  return <DocSidebarItemLink {...props} {...extra} />;
}
