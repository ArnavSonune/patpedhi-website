import { ArrowRight } from 'lucide-react';
import Icon from './Icon';
import { useLang } from '../../lib/i18n';
import { pct } from '../../lib/format';

// Rate line used on cards, menus and detail pages
export function RateText({ scheme, kind }) {
  const { t } = useLang();
  if (scheme.rate == null) return <span className="rate-none">{t('common.notApplicable')}</span>;
  if (scheme.rateIsMargin)
    return <><b>+{pct(scheme.rate)}</b> <small>{t('common.marginAbove')}</small></>;
  return (
    <>
      {kind === 'loan' && <small>{t('common.from')} </small>}
      <b>{pct(scheme.rate)}</b> <small>{t('common.pa')}</small>
    </>
  );
}

// Card for a deposit or loan scheme. kind: 'deposit' | 'loan'
export function SchemeCard({ scheme, kind }) {
  const { t, tx } = useLang();
  const href = `#${kind}-${scheme.slug}`;
  return (
    <article className={`scheme-card ${kind}`}>
      <div className="scheme-top">
        <span className="scheme-icon"><Icon name={scheme.icon} /></span>
        <div className="scheme-rate"><RateText scheme={scheme} kind={kind} /></div>
      </div>
      <h3><a href={href}>{tx(scheme.name)}</a></h3>
      <p>{tx(scheme.short)}</p>
      <a className="scheme-link" href={href}>
        {t('btn.viewDetails')} <ArrowRight size={16} aria-hidden="true" />
      </a>
    </article>
  );
}
