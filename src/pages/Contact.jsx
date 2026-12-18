import { useState } from 'react';
import { Phone, Mail, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import PageBanner from '../components/common/PageBanner';
import Tbc from '../components/common/Tbc';
import { siteConfig } from '../data/siteConfig';
import { branches } from '../data/branches';
import { usePersist } from '../lib/persist';
import { useLang } from '../lib/i18n';

const empty = { name: '', phone: '', email: '', type: 'enquiry', branch: branches[0]?.id || '', message: '' };

export default function Contact() {
  const { t, tx } = useLang();
  const [form, setForm] = usePersist('contact.form', empty);
  const [status, setStatus] = useState(null); // null | 'error' | name of sender

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) { setStatus('error'); return; }
    // Demo only: nothing is sent. Connect this to your backend / email service when going live.
    setStatus(form.name.trim());
    setForm(empty);
  };

  return (
    <>
      <PageBanner title={t('nav.contactFull')} intro={t('contact.sub')} />
      <section className="section">
        <div className="wrap contact-page">
          <form className="form" onSubmit={submit} noValidate>
            <h2 className="h-sm">{t('contact.title')}</h2>
            <div className="form-row">
              <label>{t('contact.name')}<input id="c-name" value={form.name} onChange={set('name')} autoComplete="name" required /></label>
              <label>{t('contact.phone')}<input id="c-phone" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" required /></label>
            </div>
            <div className="form-row">
              <label>{t('contact.email')}<input id="c-email" type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
              <label>{t('contact.type')}
                <select id="c-type" value={form.type} onChange={set('type')}>
                  <option value="enquiry">{t('contact.enquiry')}</option>
                  <option value="feedback">{t('contact.feedback')}</option>
                  <option value="grievance">{t('contact.grievance')}</option>
                </select>
              </label>
            </div>
            <label>{t('contact.branch')}
              <select id="c-branch" value={form.branch} onChange={set('branch')}>
                {branches.map((b) => <option key={b.id} value={b.id}>{tx(b.name)}</option>)}
              </select>
            </label>
            <label>{t('contact.message')}<textarea id="c-message" rows={5} value={form.message} onChange={set('message')} required /></label>
            {form.type === 'grievance' && <p className="fine">{t('contact.grievanceNote')}</p>}
            {status === 'error' && <p className="form-msg err" role="alert">{t('contact.required')}</p>}
            {status && status !== 'error' && (
              <p className="form-msg ok" role="status"><CheckCircle2 size={18} aria-hidden="true" /> {t('contact.demoSent', { n: status })}</p>
            )}
            <button className="btn btn-primary" type="submit">{t('contact.submit')}</button>
          </form>

          <aside className="contact-card light">
            <h2 className="h-xs">{t('common.headOffice')}</h2>
            <p><MapPin size={18} aria-hidden="true" /> {siteConfig.address ? tx(siteConfig.address) : <Tbc />}</p>
            {siteConfig.phones.map((p) => (
              <p key={p.href}><Phone size={18} aria-hidden="true" /> <span><a href={`tel:${p.href}`}>{p.number}</a> <small className="ph-label">{tx(p.label)}</small></span></p>
            ))}
            <p><Mail size={18} aria-hidden="true" /> {siteConfig.email ? <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> : <Tbc />}</p>
            <p><Clock size={18} aria-hidden="true" /> {siteConfig.hours ? tx(siteConfig.hours) : <Tbc />}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
