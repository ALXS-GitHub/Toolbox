import React, {type ComponentProps, type ReactNode} from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import Diagram from '@site/src/components/Diagram';
import SectionCards from '@site/src/components/SectionCards';

/** Zinc's table, in a frame that scrolls sideways when the screen is too narrow. */
function Table(props: ComponentProps<'table'>): ReactNode {
  return (
    <div className="zn-table-wrap">
      <table {...props} className="zn-table" />
    </div>
  );
}

// Components available in every Markdown page without an import.
export default {
  ...MDXComponents,
  table: Table,
  Diagram,
  SectionCards,
};
