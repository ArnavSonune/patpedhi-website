import { Phone, Mail, Clock, Globe } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { useLang } from '../../lib/i18n';

export default function TopBar() {
  const { lang, setLang, t, tx } = useLang();
  return (
    <div className="topbar">
      <div className="wrap">
        <div className="topbar-info">
          <a href={`tel:${siteConfig.phoneHref}`}><Phone size={14} aria-hidden="true" /> {siteConfig.phone}</a>
          <a href={`mailto:${siteConfig.email}`} className="hide-sm"><Mail size={14} aria-hidden="true" /> {siteConfig.email}</a>
          <span className="hide-md"><Clock size={14} aria-hidden="true" /> {tx(siteConfig.hours)}</span>
        </div>
        <button className="lang-btn" onClick={() => setLang(lang === 'en' ? 'mr' : 'en')} lang={lang === 'en' ? 'mr' : 'en'}>
          <Globe size={14} aria-hidden="true" /> {t('lang.switch')}
        </button>
      </div>
    </div>
  );
}
