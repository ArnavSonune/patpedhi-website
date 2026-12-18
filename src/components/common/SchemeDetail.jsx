import { Check, Calculator, MessageCircle } from 'lucide-react';
import PageBanner from './PageBanner';
import Button from './Button';
import Icon from './Icon';
import { SchemeCard, RateText } from './Card';
import RateTable from './RateTable';
import { useLang } from '../../lib/i18n';
import { inr } from '../../lib/format';
import { siteConfig } from '../../data/siteConfig';

// One template for every deposit and loan page. kind: 'deposit' | 'loan'
export default function SchemeDetail({ scheme, kind, all, commonDocs }) {
  const { t, tx } = useLang();
  const isDep = kind === 'deposit';
  const others = all.filter((s) => s.slug !== scheme.slug).slice(0, 3);
  const docs = isDep ? commonDocs : [...(scheme.documents || []), ...commonDocs];

  const facts = isDep
    ? [[t('common.minAmount'), inr(scheme.minAmount)], [t('common.tenure'), scheme.tenure]]
    : [[t('common.maxAmount'), scheme.maxAmount], [t('common.tenure'), scheme.tenure], [t('common.interest'), scheme.rateText]];

  return (
    <>
      <PageBanner
        title={tx(scheme.name)}
        intro={tx(scheme.short)}
        crumbs={[{ label: t(isDep ? 'nav.deposits' : 'nav.loans'), href: isDep ? '#deposits' : '#loans' }, { label: tx(scheme.name) }]}
      />
      <section className="section">
        <div className="wrap detail">
          <div className="detail-main">
            <h2>{t('common.features')}</h2>
            <ul className="ticks">
              {scheme.features.map((f) => <li key={f}><Check size={18} aria-hidden="true" />{f}</li>)}
            </ul>

            {scheme.showSlabs && (
              <>
                <h2>{t('common.fdSlabs')}</h2>
                <RateTable />
              </>
            )}

            {scheme.eligibility && (
              <>
                <h2>{t('common.eligibility')}</h2>
                <ul className="ticks">
                  {scheme.eligibility.map((f) => <li key={f}><Check size={18} aria-hidden="true" />{f}</li>)}
                </ul>
              </>
            )}

            <h2>{t('common.documents')}</h2>
            <ol className="docs">
              {docs.map((d) => <li key={d}>{d}</li>)}
            </ol>
          </div>

          <aside className="detail-side">
            <div className="side-card">
              <span className="scheme-icon big"><Icon name={scheme.icon} size={30} /></span>
              <span className="calc-label">{t('common.interest')}</span>
              <div className="side-rate"><RateText scheme={scheme} kind={kind} /></div>
              {isDep && scheme.rate != null && (
                <p className="side-note">{t('common.seniorNote', { x: siteConfig.seniorExtra.toFixed(2) })}</p>
              )}
              <dl className="facts">
                {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <Button href="#contact" variant="secondary"><MessageCircle size={18} aria-hidden="true" /> {t('btn.enquire')}</Button>
              <Button href={isDep ? '#calc-fd' : '#calc-emi'} variant="outline">
                <Calculator size={18} aria-hidden="true" /> {t(isDep ? 'btn.checkFd' : 'btn.checkEmi')}
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2 className="h-sm">{t(isDep ? 'common.otherDeposits' : 'common.otherLoans')}</h2>
          <div className="card-grid">
            {others.map((s) => <SchemeCard key={s.slug} scheme={s} kind={kind} />)}
          </div>
        </div>
      </section>
    </>
  );
}
