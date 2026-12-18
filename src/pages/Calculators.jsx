import { useEffect } from 'react';
import { Calculator, PiggyBank } from 'lucide-react';
import PageBanner from '../components/common/PageBanner';
import EmiCalc from '../components/calculators/EmiCalc';
import FdCalc from '../components/calculators/FdCalc';
import { useLang } from '../lib/i18n';

// #calculators shows both; #calc-emi / #calc-fd scroll to one.
export default function Calculators({ which }) {
  const { t } = useLang();

  useEffect(() => {
    const el = which && document.getElementById('sec-' + which);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [which]);

  const sub = { emi: 'nav.emi', fd: 'nav.fd' }[which];
  const crumbs = sub ? [{ label: t('nav.calculators'), href: '#calculators' }, { label: t(sub) }] : [{ label: t('nav.calculators') }];

  return (
    <>
      <PageBanner title={t('nav.calculators')} crumbs={crumbs}>
        <div className="tabs-links">
          <a href="#calc-emi">{t('nav.emi')}</a>
          <a href="#calc-fd">{t('nav.fd')}</a>
        </div>
      </PageBanner>
      <section className="section" id="sec-emi">
        <div className="wrap">
          <h2 className="h-sm with-icon"><Calculator aria-hidden="true" /> {t('nav.emi')}</h2>
          <p className="lead">{t('calc.emiIntro')}</p>
          <EmiCalc />
        </div>
      </section>
      <section className="section tint" id="sec-fd">
        <div className="wrap">
          <h2 className="h-sm with-icon"><PiggyBank aria-hidden="true" /> {t('nav.fd')}</h2>
          <p className="lead">{t('calc.fdIntro')}</p>
          <FdCalc />
          <p className="fine">{t('calc.note')}</p>
        </div>
      </section>
    </>
  );
}
