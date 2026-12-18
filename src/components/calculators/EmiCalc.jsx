import Field from './Field';
import { usePersist } from '../../lib/persist';
import { useLang } from '../../lib/i18n';
import { inr } from '../../lib/format';

export function emi(P, annualRate, months) {
  const r = annualRate / 12 / 100;
  if (!P || !months) return 0;
  if (!r) return P / months;
  return (P * r * (1 + r) ** months) / ((1 + r) ** months - 1);
}

export default function EmiCalc() {
  const { t } = useLang();
  const [amount, setAmount] = usePersist('emi.amount', 500000);
  const [rate, setRate] = usePersist('emi.rate', 12);
  const [months, setMonths] = usePersist('emi.months', 60);

  const P = Number(amount) || 0, R = Number(rate) || 0, N = Number(months) || 0;
  const m = emi(P, R, N);
  const total = m * N;
  const interest = Math.max(0, total - P);
  const share = total ? (P / total) * 100 : 100;

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field id="emi-amount" label={t('calc.loanAmount')} value={amount} onChange={setAmount} min={10000} max={5000000} step={10000} prefix="₹" />
        <Field id="emi-rate" label={t('calc.rate')} value={rate} onChange={setRate} min={1} max={24} step={0.25} suffix="%" />
        <Field id="emi-months" label={t('calc.months')} value={months} onChange={setMonths} min={3} max={240} step={1} />
      </div>
      <div className="calc-result">
        <span className="calc-label">{t('calc.emi')}</span>
        <strong className="calc-big">{inr(m)}</strong>
        <div className="split" role="img" aria-label={`${t('calc.principal')} ${share.toFixed(0)}%`}>
          <span style={{ width: share + '%' }} />
        </div>
        <dl>
          <div><dt><i className="dot p" />{t('calc.principal')}</dt><dd>{inr(P)}</dd></div>
          <div><dt><i className="dot i" />{t('calc.totalInterest')}</dt><dd>{inr(interest)}</dd></div>
          <div className="sum"><dt>{t('calc.totalPayment')}</dt><dd>{inr(total)}</dd></div>
        </dl>
      </div>
    </div>
  );
}
