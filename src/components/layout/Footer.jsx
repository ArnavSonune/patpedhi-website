import { MapPin, Phone, Mail } from 'lucide-react';
import Logo from './Logo';
import { Facebook, Instagram, Youtube } from '../common/Icon';
import { siteConfig } from '../../data/siteConfig';
import { useLang } from '../../lib/i18n';

// Slim footer: address, contact, social links, sitemap link, registration note
export default function Footer() {
  const { t, tx } = useLang();
  const s = siteConfig.social;
  const links = [
    ['nav.about', '#about'], ['nav.deposits', '#deposits'], ['nav.loans', '#loans'],
    ['nav.rates', '#rates'], ['nav.branches', '#branches'], ['nav.contact', '#contact'], ['nav.sitemap', '#sitemap'],
  ];
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo light />
          <p className="footer-addr"><MapPin size={16} aria-hidden="true" /> {tx(siteConfig.address)}</p>
        </div>
        <div>
          <h3>{t('footer.quick')}</h3>
          <ul className="footer-links">
            {links.map(([k, h]) => <li key={h}><a href={h}>{t(k)}</a></li>)}
          </ul>
        </div>
        <div>
          <h3>{t('footer.contact')}</h3>
          <p><a href={`tel:${siteConfig.phoneHref}`}><Phone size={15} aria-hidden="true" /> {siteConfig.phone}</a></p>
          <p><a href={`mailto:${siteConfig.email}`}><Mail size={15} aria-hidden="true" /> {siteConfig.email}</a></p>
          <h3 className="mt">{t('footer.follow')}</h3>
          <div className="social">
            <a href={s.facebook} target="_blank" rel="noopener" aria-label="Facebook"><Facebook /></a>
            <a href={s.instagram} target="_blank" rel="noopener" aria-label="Instagram"><Instagram /></a>
            <a href={s.youtube} target="_blank" rel="noopener" aria-label="YouTube"><Youtube /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="wrap">
          <p>{tx(siteConfig.registration)}</p>
          <p>© {new Date().getFullYear()} {tx(siteConfig.name)}. {t('footer.rights')}</p>
          {siteConfig.demoNote && <p className="demo-note">{tx(siteConfig.demoNote)}</p>}
        </div>
      </div>
    </footer>
  );
}
