import { useEffect } from 'react';
import { Eye, Target, Check, Quote } from 'lucide-react';
import PageBanner from '../components/common/PageBanner';
import { directors, chairman, vision, mission } from '../data/directors';
import { siteConfig } from '../data/siteConfig';
import { useLang } from '../lib/i18n';

const initials = (name) => name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();

function Avatar({ person, size }) {
  return person.photo
    ? <img className="avatar" src={person.photo} alt="" width={size} height={size} />
    : <span className="avatar" style={{ width: size, height: size }} aria-hidden="true">{initials(person.name)}</span>;
}

// One page with three sections; #about-vision, #about-board, #about-chairman scroll to them.
export default function About({ section }) {
  const { t, tx } = useLang();

  useEffect(() => {
    const el = section && document.getElementById('sec-' + section);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [section]);

  const sub = { vision: 'nav.vision', board: 'nav.board', chairman: 'nav.chairman' }[section];
  const crumbs = sub ? [{ label: t('nav.about'), href: '#about' }, { label: t(sub) }] : [{ label: t('nav.about') }];

  return (
    <>
      <PageBanner title={t('nav.about')} intro={t('about.intro', { y: siteConfig.established })} crumbs={crumbs}>
        <div className="tabs-links">
          <a href="#about-vision">{t('nav.vision')}</a>
          <a href="#about-board">{t('nav.board')}</a>
          <a href="#about-chairman">{t('nav.chairman')}</a>
        </div>
      </PageBanner>

      <section className="section" id="sec-vision">
        <div className="wrap vm-grid">
          <div className="vm-card">
            <span className="vm-icon"><Eye size={26} aria-hidden="true" /></span>
            <h2>{t('about.vision')}</h2>
            <p className="lead">{tx(vision)}</p>
          </div>
          <div className="vm-card">
            <span className="vm-icon"><Target size={26} aria-hidden="true" /></span>
            <h2>{t('about.mission')}</h2>
            <ul className="ticks">
              {tx(mission).map((m) => <li key={m}><Check size={18} aria-hidden="true" />{m}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section tint" id="sec-board">
        <div className="wrap">
          <h2 className="h-sm">{t('nav.board')}</h2>
          <div className="board-grid">
            {directors.map((d, i) => (
              <div className={`person${i === 0 ? ' lead-person' : ''}`} key={i}>
                <Avatar person={d} size={i === 0 ? 96 : 80} />
                <strong>{d.name}</strong>
                <span>{tx(d.role)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="sec-chairman">
        <div className="wrap chairman">
          <div className="chairman-side">
            <Avatar person={chairman} size={160} />
            <strong>{chairman.name}</strong>
            <span>{tx(directors[0].role)}</span>
          </div>
          <div>
            <h2>{t('nav.chairman')}</h2>
            <blockquote>
              <Quote size={28} aria-hidden="true" />
              {tx(chairman.quote)}
            </blockquote>
            {tx(chairman.message).map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>
    </>
  );
}
