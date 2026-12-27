import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import LocaleDropdownNavbarItem from '@theme-original/NavbarItem/LocaleDropdownNavbarItem';
import type {Props} from '@theme/NavbarItem/LocaleDropdownNavbarItem';

export default function LocaleDropdownNavbarItemWrapper(props: Props): ReactNode {
  return (
    <LocaleDropdownNavbarItem
      {...props}
      className={clsx(props.className, props.mobile ? 'zn-nav' : 'zn-btn zn-btn-secondary')}
    />
  );
}
