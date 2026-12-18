import { fdSlabs } from '../../data/rates';
import { siteConfig } from '../../data/siteConfig';
import { useLang } from '../../lib/i18n';
import { pct } from '../../lib/format';

// Term deposit slabs: period · general · senior citizens
export default function RateTable() {
  const { t, tx } = useLang();
  return (
    <div className="table-wrap">
      <table className="rates">
        <thead>
          <tr><th>{t('common.period')}</th><th>{t('common.general')}</th><th>{t('common.senior')}</th></tr>
        </thead>
        <tbody>
          {fdSlabs.map((s, i) => (
            <tr key={i}>
              <td>{tx(s.period)}</td>
              <td>{pct(s.rate)}</td>
              <td className="hl">{pct(s.rate + siteConfig.seniorExtra)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
