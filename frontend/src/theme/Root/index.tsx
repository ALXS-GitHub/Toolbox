import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';

/** The Zinc style of the whole site (see src/css/zinc.css). Light and dark follow Docusaurus' own `data-theme`. */
export default function Root({children}: {children: ReactNode}): ReactNode {
  return (
    <>
      <Head>
        <html data-style="autocollant" />
      </Head>
      {children}
    </>
  );
}
