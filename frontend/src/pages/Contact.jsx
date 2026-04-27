import { useState } from 'react';
import { ContactAPI } from '../api/client.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setStatus(null);
    try {
      const res = await ContactAPI.create(form);
      setStatus({ ok: true, msg: res.message });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ ok: false, msg: err.response?.data?.message || 'Could not reach server.' });
    }
  };

  return (
    <>
      <header className="page-head">
        <div className="container">
          <span className="eyebrow">Say hello</span>
          <h1 data-gsap="page-title">Contact</h1>
        </div>
      </header>
      <section className="section">
        <div className="container grid grid-2" style={{ gap: 60 }}>
          <div className="anim-slide">
            <h2>Visit us</h2>
            <p style={{ marginTop: 16 }}>Ground Floor Titanium Square<br/>Thaltej, Ahmedabad</p>
            <p style={{ marginTop: 16 }}><strong>Phone:</strong> +91 79 2640 0148<br/><strong>Email:</strong> hello@marshall.kitchen</p>
            <h3 style={{ marginTop: 32 }}>Hours</h3>
            <p style={{ marginTop: 8 }}>Mon – Sat · 5pm – 10pm<br/>Sunday Lunch · 10am – 2pm<br/></p>
            <h3 style={{ marginTop: 32 }}>Parking</h3>
            <p style={{ marginTop: 8 }}>Pay and Park.Park Vehicle in C Block.</p>
            {/* <iframe title="Map" src="https://maps.app.goo.gl/fTSvE2H3YfmZjH6V7" style={{ width: '100%', height: 280, border: 0, borderRadius: 'var(--radius)', marginTop: 24 }}></iframe> */}
            <iframe  title="Map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.253630137491!2d72.51631627509275!3d23.05116127915375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b701695c397%3A0x37f7eac0feed6e52!2sTitanium%20square!5e0!3m2!1sen!2sin!4v1777267216035!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style={{ width: '100%', height: 280, border: 0, borderRadius: 'var(--radius)', marginTop: 24 }}></iframe>
          </div>
          <form onSubmit={submit} className="card anim-fade-up">
            {status && <div className={`notice ${status.ok ? '' : 'error'}`}>{status.msg}</div>}
            <div className="field"><label>Name</label><input required value={form.name} onChange={update('name')} /></div>
            <div className="field"><label>Email</label><input type="email" required value={form.email} onChange={update('email')} /></div>
            <div className="field"><label>Subject</label><input value={form.subject} onChange={update('subject')} /></div>
            <div className="field"><label>Message</label><textarea required rows="5" value={form.message} onChange={update('message')} /></div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Send Message</button>
          </form>
        </div>
      </section>
    </>
  );
}
