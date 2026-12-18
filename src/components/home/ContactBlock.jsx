import { MapPin, Phone, Clock, Mail, Navigation } from 'lucide-react';
import Button from '../common/Button';
import { branches } from '../../data/branches';
import { siteConfig } from '../../data/siteConfig';
import { useLang } from '../../lib/i18n';

const mapLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// Branch locator teaser + contact block (navy band)
export default function ContactBlock() {
  const { t, tx } = useLang();
  return (
    <section className="section navy">
      <div className="wrap contact-block">
        <div>
          <h2>{t('home.branchTitle')}</h2>
          <p className="lead">{t('home.branchSub')}</p>
          <ul className="branch-mini">
            {branches.map((b) => (
              <li key={b.id}>
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <strong>{tx(b.name)}</strong>
                  <span>{b.address}</span>
                </div>
                <a href={mapLink(b.mapQuery)} target="_blank" rel="noopener" aria-label={`${t('btn.directions')}: ${tx(b.name)}`}>
                  <Navigation size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <Button href="#branches" variant="light">{t('btn.allBranches')}</Button>
        </div>
        <div className="contact-card">
          <h3>{t('home.talk')}</h3>
          <p><Phone size={18} aria-hidden="true" /> <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a></p>
          <p><Mail size={18} aria-hidden="true" /> <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>
          <p><Clock size={18} aria-hidden="true" /> {tx(siteConfig.hours)}</p>
          <p><MapPin size={18} aria-hidden="true" /> {tx(siteConfig.address)}</p>
          <Button href="#contact" variant="secondary">{t('btn.contactUs')}</Button>
        </div>
      </div>
    </section>
  );
}
