import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import DocSidebarNavbarItem from '@theme-original/NavbarItem/DocSidebarNavbarItem';
import type {Props} from '@theme/NavbarItem/DocSidebarNavbarItem';

/** A section: a tab in the navbar, a nav item in the mobile menu. */
export default function DocSidebarNavbarItemWrapper(props: Props): ReactNode {
  return <DocSidebarNavbarItem {...props} className={clsx(props.className, props.mobile ? 'zn-nav' : 'zn-tab')} />;
}
