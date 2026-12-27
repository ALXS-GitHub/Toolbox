import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import {isActiveSidebarItem} from '@docusaurus/plugin-content-docs/client';
import DocSidebarItemCategory from '@theme-original/DocSidebarItem/Category';
import type {Props} from '@theme/DocSidebarItem/Category';

/** Same as a link: the original component puts the `className` it receives on its anchor, in place of its own. */
export default function DocSidebarItemCategoryWrapper(props: Props): ReactNode {
  const {item, activePath} = props;
  const extra = {
    className: clsx('zn-nav', {
      'menu__link--sublist-caret': item.collapsible && !item.href,
      'is-open': isActiveSidebarItem(item, activePath),
    }),
  } as Partial<Props>;
  return <DocSidebarItemCategory {...props} {...extra} />;
}
