import React, {type ReactNode} from 'react';
import type {Props} from '@theme/DocRoot/Layout/Main';

/**
 * The page, in the white panel cut out of the board.
 * Inside it the intensity is `doux`: what is read stays calm, the full effect is kept for the board around it.
 */
export default function DocRootLayoutMain({children}: Props): ReactNode {
  return (
    <main className="tb-panel" data-style="autocollant" data-intensity="doux">
      <div className="container tb-panel-inner">{children}</div>
    </main>
  );
}
