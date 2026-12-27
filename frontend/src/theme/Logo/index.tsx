import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Logo from '@theme-original/Logo';
import type {Props} from '@theme/Logo';

/** The toolbox and its name, each cut out like a sticker: in the navbar, the mobile menu and the sidebar. */
export default function LogoWrapper(props: Props): ReactNode {
  return (
    <Logo
      {...props}
      className={clsx(props.className, 'tb-brand')}
      imageClassName="tb-brand-logo"
      titleClassName="zn-brand"
    />
  );
}
