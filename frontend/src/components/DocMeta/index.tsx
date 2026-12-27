import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import {LuExternalLink, LuGithub} from 'react-icons/lu';
import StatusChip from '@site/src/components/StatusChip';
import {kindLabel, platformLabel, type PageMeta} from '@site/src/lib/meta';
import styles from './styles.module.scss';

function host(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/** The row under a page title: status (Zinc chip), kind (badge), platforms and stack (tags), links (buttons). */
export default function DocMeta({meta}: {meta: PageMeta}): ReactNode {
  const {status, kind, platforms, stack, url, repo, replaced_by} = meta;
  if (!status && !kind && !platforms?.length && !stack?.length && !url && !repo) return null;
  return (
    <div className={styles.meta}>
      {status && <StatusChip status={status} />}
      {replaced_by && (
        <span className="zn-badge zn-badge-accent">
          <Translate id="toolbox.meta.replacedBy" values={{tool: replaced_by}}>
            {'Replaced by {tool}'}
          </Translate>
        </span>
      )}
      {kind && <span className="zn-badge">{kindLabel(kind)}</span>}
      {platforms?.map((p) => (
        <span key={p} className="zn-tag">
          {platformLabel(p)}
        </span>
      ))}
      {stack?.map((s) => (
        <span key={s} className="zn-tag">
          {s}
        </span>
      ))}
      <span className="zn-spacer" />
      {url && (
        <Link className="zn-btn zn-btn-secondary zn-btn-sm" href={url}>
          <LuExternalLink aria-hidden /> {host(url)}
        </Link>
      )}
      {repo && (
        <Link className="zn-btn zn-btn-secondary zn-btn-sm" href={repo}>
          <LuGithub aria-hidden /> <Translate id="toolbox.meta.source">Source</Translate>
        </Link>
      )}
    </div>
  );
}
