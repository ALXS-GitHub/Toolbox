import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {LuArrowLeft, LuArrowRight} from 'react-icons/lu';
import type {Props} from '@theme/PaginatorNavLink';

/** Previous / next page: two clickable Zinc cards. */
export default function PaginatorNavLink({permalink, title, subLabel, isNext}: Props): ReactNode {
  return (
    <Link className={clsx('zn-card is-clickable tb-page-link', isNext && 'is-next')} to={permalink}>
      {subLabel && (
        <span className="tb-page-label">
          {!isNext && <LuArrowLeft aria-hidden />}
          {subLabel}
          {isNext && <LuArrowRight aria-hidden />}
        </span>
      )}
      <span className="zn-card-title">{title}</span>
    </Link>
  );
}
