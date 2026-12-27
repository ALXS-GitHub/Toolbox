import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import ColorModeToggle from '@theme-original/ColorModeToggle';
import type {Props} from '@theme/ColorModeToggle';

export default function ColorModeToggleWrapper(props: Props): ReactNode {
  return (
    <ColorModeToggle
      {...props}
      className={clsx(props.className, 'tb-icon-item')}
      buttonClassName={clsx(props.buttonClassName, 'zn-btn zn-btn-secondary zn-btn-icon')}
    />
  );
}
