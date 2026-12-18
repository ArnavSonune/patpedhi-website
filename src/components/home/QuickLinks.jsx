import { Percent, Calculator, PiggyBank, MapPin, Download } from 'lucide-react';
import { useLang } from '../../lib/i18n';

const links = [
  { key: 'nav.rates', href: '#rates', Icon: Percent },
  { key: 'nav.emi', href: '#calc-emi', Icon: Calculator },
  { key: 'nav.daily', href: '#calc-daily', Icon: PiggyBank },
  { key: 'nav.branches', href: '#branches', Icon: MapPin },
  { key: 'nav.downloads', href: '#download-forms', Icon: Download },
];

export default function QuickLinks() {
  const { t } = useLang();
  return (
    <section className="quick">
      <div className="wrap quick-row">
        {links.map(({ key, href, Icon }) => (
          <a key={href} href={href} className="quick-item">
            <span className="quick-icon"><Icon size={22} aria-hidden="true" /></span>
            {t(key)}
          </a>
        ))}
      </div>
    </section>
  );
}
