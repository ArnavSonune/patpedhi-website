import PageBanner from '../components/common/PageBanner';
import { SchemeCard } from '../components/common/Card';
import { deposits } from '../data/deposits';
import { useLang } from '../lib/i18n';

export default function Deposits() {
  const { t } = useLang();
  return (
    <>
      <PageBanner title={t('nav.deposits')} intro={t('deposits.intro')} />
      <section className="section">
        <div className="wrap card-grid">
          {deposits.map((s) => <SchemeCard key={s.slug} scheme={s} kind="deposit" />)}
        </div>
      </section>
    </>
  );
}
