import React, {type ReactNode} from 'react';
import MDXContent from '@theme-original/MDXContent';
import type {Props} from '@theme/MDXContent';

/** Everything written in Markdown takes Zinc's writing sheet (@zinc/ui/ecrit.css). */
export default function MDXContentWrapper(props: Props): ReactNode {
  return (
    <div className="zn-prose">
      <MDXContent {...props} />
    </div>
  );
}
