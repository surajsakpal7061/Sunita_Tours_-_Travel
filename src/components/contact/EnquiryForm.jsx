import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';
import { BUSINESS, ENQUIRY_OPTIONS } from '../../data/siteData.js';

const fieldClass =
  'mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-3 outline-none transition focus:border-navy focus:ring-4 focus:ring-navy-2/15';

export default function EnquiryForm() {
  const [form, setForm] = useState({ name: '', phone: '', need: ENQUIRY_OPTIONS[0], message: '' });

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const text = `Hello Sunita Tours, I am ${form.name} (${form.phone}). I need: ${form.need}. ${form.message}`;
    window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <Reveal direction="right">
      <form onSubmit={submit} className="rounded-3xl border border-line border-t-[6px] border-t-accent bg-white p-7 shadow-2xl shadow-navy/10">
        <h3 className="mb-5 text-2xl font-bold text-navy">Send an enquiry</h3>

        <label className="mb-4 block font-semibold">
          Your name
          <input className={fieldClass} name="name" value={form.name} onChange={update} required />
        </label>
        <label className="mb-4 block font-semibold">
          Phone
          <input className={fieldClass} name="phone" type="tel" value={form.phone} onChange={update} required />
        </label>
        <label className="mb-4 block font-semibold">
          I need
          <select className={fieldClass} name="need" value={form.need} onChange={update}>
            {ENQUIRY_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </label>
        <label className="mb-5 block font-semibold">
          Message
          <textarea className={fieldClass} name="message" rows={3} value={form.message} onChange={update} />
        </label>

        <Button type="submit">
          <MessageCircle size={18} /> Send on WhatsApp
        </Button>
      </form>
    </Reveal>
  );
}
