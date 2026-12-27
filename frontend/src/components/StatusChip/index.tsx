import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import {statusLabel, type Status} from '@site/src/lib/meta';

const CHIPS: Record<Status, string> = {
  active: 'zn-chip-done',
  playing: 'zn-chip-done',
  occasional: 'zn-chip-open',
  testing: 'zn-chip-progress',
  paused: 'zn-chip-progress',
  archived: '',
};

/** Do I still use it? Zinc's status chip: a symbol, a word and a colour. */
export default function StatusChip({status, className}: {status: Status; className?: string}): ReactNode {
  return <span className={clsx('zn-chip', CHIPS[status], className)}>{statusLabel(status)}</span>;
}
