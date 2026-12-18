import PageBanner from '../components/common/PageBanner';
import RateTable from '../components/common/RateTable';
import { RateText } from '../components/common/Card';
import { deposits } from '../data/deposits';
import { loans } from '../data/loans';
import { ratesEffectiveFrom } from '../data/rates';
import { useLang } from '../lib/i18n';

export default function InterestRates() {
  const { t, tx } = useLang();
  const otherDeposits = deposits.filter((d) => !d.showSlabs);
  return (
    <>
      <PageBanner title={t('nav.rates')} intro={t('rates.intro')} />
      <section className="section">
        <div className="wrap rates-grid">
          <div>
            <h2 className="h-sm">{t('common.depositRates')}</h2>
            <h3 className="h-xs">{t('common.fdSlabs')}</h3>
            <RateTable />
            <h3 className="h-xs">{t('common.otherDepositRates')}</h3>
            <div className="table-wrap">
              <table className="rates">
                <thead><tr><th>{t('common.scheme')}</th><th>{t('common.rate')}</th></tr></thead>
                <tbody>
                  {otherDeposits.map((d) => (
                    <tr key={d.slug}>
                      <td><a href={`#deposit-${d.slug}`}>{tx(d.name)}</a></td>
                      <td><RateText scheme={d} kind="deposit" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h2 className="h-sm">{t('common.loanRates')}</h2>
            <div className="table-wrap">
              <table className="rates">
                <thead><tr><th>{t('common.scheme')}</th><th>{t('common.rate')}</th></tr></thead>
                <tbody>
                  {loans.map((l) => (
                    <tr key={l.slug}>
                      <td><a href={`#loan-${l.slug}`}>{tx(l.name)}</a></td>
                      <td>{l.rateText}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <p className="wrap fine">{t('common.effective', { d: ratesEffectiveFrom })}</p>
      </section>
    </>
  );
}
