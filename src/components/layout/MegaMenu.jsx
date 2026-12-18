import { ArrowRight } from 'lucide-react';
import Icon from '../common/Icon';
import { RateText } from '../common/Card';
import { useLang } from '../../lib/i18n';

// Dropdown panel for one menu item: a grid of schemes ('mega') or a short list ('drop')
export default function MegaMenu({ item, id }) {
  const { t, tx } = useLang();

  if (item.type === 'drop') {
    return (
      <div className="dropdown" id={id}>
        {item.children.map((c) => (
          <a key={c.href} href={c.href}>{t(c.key)}</a>
        ))}
      </div>
    );
  }

  return (
    <div className="mega" id={id}>
      <div className="mega-grid">
        {item.schemes.map((s) => (
          <a key={s.slug} href={`#${item.kind}-${s.slug}`} className="mega-item">
            <span className="mega-icon"><Icon name={s.icon} size={20} /></span>
            <span>
              <strong>{tx(s.name)}</strong>
              <small><RateText scheme={s} kind={item.kind} /></small>
            </span>
          </a>
        ))}
      </div>
      <a className="mega-all" href={item.href}>
        {t(item.allKey)} <ArrowRight size={16} aria-hidden="true" />
      </a>
    </div>
  );
}
