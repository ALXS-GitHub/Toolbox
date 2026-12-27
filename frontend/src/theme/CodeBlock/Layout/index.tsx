import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import {useCodeBlockContext} from '@docusaurus/theme-common/internal';
import Content from '@theme/CodeBlock/Content';
import Buttons from '@theme/CodeBlock/Buttons';
import type {Props} from '@theme/CodeBlock/Layout';

const LANGUAGES: Record<string, string> = {
  powershell: 'PowerShell',
  bash: 'Bash',
  sh: 'Shell',
  json: 'JSON',
  toml: 'TOML',
  ini: 'INI',
  yaml: 'YAML',
  lua: 'Lua',
  rust: 'Rust',
  python: 'Python',
  go: 'Go',
  typst: 'Typst',
  tsx: 'TSX',
  ts: 'TypeScript',
  js: 'JavaScript',
};
const SHELLS = new Set(['powershell', 'bash', 'sh', 'shell', 'zsh']);

/** Zinc's code block: a title bar (icon, name, language, buttons), then the code. */
export default function CodeBlockLayout({className}: Props): ReactNode {
  const {metadata} = useCodeBlockContext();
  const language = LANGUAGES[metadata.language] ?? '';
  const term = SHELLS.has(metadata.language);
  const name = metadata.title ?? (term ? 'Terminal' : language);
  return (
    <div className={clsx('zn-code theme-code-block', term && 'zn-code-term', className, metadata.className)}>
      <div className="zn-code-bar">
        <span>{name}</span>
        {language && language !== name && <span className="zn-code-lang">{language}</span>}
        <Buttons className="tb-code-buttons" />
      </div>
      <Content />
    </div>
  );
}
