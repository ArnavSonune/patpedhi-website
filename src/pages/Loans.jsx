import PageBanner from '../components/common/PageBanner';
import { SchemeCard } from '../components/common/Card';
import { loans } from '../data/loans';
import { useLang } from '../lib/i18n';

export default function Loans() {
  const { t } = useLang();
  return (
    <>
      <PageBanner title={t('nav.loans')} intro={t('loans.intro')} />
      <section className="section">
        <div className="wrap card-grid">
          {loans.map((s) => <SchemeCard key={s.slug} scheme={s} kind="loan" />)}
        </div>
      </section>
    </>
  );
}
