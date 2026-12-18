import Field from './Field';
import { usePersist } from '../../lib/persist';
import { useLang } from '../../lib/i18n';
import { inr } from '../../lib/format';
import { siteConfig } from '../../data/siteConfig';

// Quarterly compounding: A = P (1 + r/4)^(4t)
export function fdMaturity(P, annualRate, months) {
  return P * (1 + annualRate / 400) ** ((4 * months) / 12);
}

export default function FdCalc() {
  const { t } = useLang();
  const [amount, setAmount] = usePersist('fd.amount', 100000);
  const [rate, setRate] = usePersist('fd.rate', 9);
  const [months, setMonths] = usePersist('fd.months', 36);
  const [senior, setSenior] = usePersist('fd.senior', false);

  const P = Number(amount) || 0;
  const R = (Number(rate) || 0) + (senior ? siteConfig.seniorExtra : 0);
  const N = Number(months) || 0;
  const A = fdMaturity(P, R, N);
  const interest = A - P;
  const share = A ? (P / A) * 100 : 100;

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field id="fd-amount" label={t('calc.deposit')} value={amount} onChange={setAmount} min={1000} max={5000000} step={1000} prefix="₹" />
        <Field id="fd-rate" label={t('calc.rate')} value={rate} onChange={setRate} min={1} max={15} step={0.25} suffix="%" />
        <Field id="fd-months" label={t('calc.months')} value={months} onChange={setMonths} min={2} max={120} step={1} />
        <label className="check">
          <input id="fd-senior" type="checkbox" checked={senior} onChange={(e) => setSenior(e.target.checked)} />
          {t('calc.senior', { x: siteConfig.seniorExtra.toFixed(2) })}
        </label>
      </div>
      <div className="calc-result">
        <span className="calc-label">{t('calc.maturity')}</span>
        <strong className="calc-big">{inr(A)}</strong>
        <div className="split" role="img" aria-label={`${t('calc.principal')} ${share.toFixed(0)}%`}>
          <span style={{ width: share + '%' }} />
        </div>
        <dl>
          <div><dt><i className="dot p" />{t('calc.deposit')}</dt><dd>{inr(P)}</dd></div>
          <div><dt><i className="dot i" />{t('calc.interestEarned')}</dt><dd>{inr(interest)}</dd></div>
          <div className="sum"><dt>{t('calc.rate')}</dt><dd>{R.toFixed(2)}%</dd></div>
        </dl>
      </div>
    </div>
  );
}
