"use client";
import { useState } from "react";

type Labels = {
  name: string; phone: string; date: string; guests: string; occasion: string; message: string;
  sendWhatsapp: string; sendEmail: string; formNote: string; enquiryHeading: string;
};

/** No backend needed: composes the enquiry and opens WhatsApp or the visitor's email app. */
export function EnquiryForm({ labels, whatsapp, email }: { labels: Labels; whatsapp: string | null; email: string | null }) {
  const [f, setF] = useState({ name: "", phone: "", date: "", guests: "", occasion: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const body = [
    labels.enquiryHeading,
    `${labels.name}: ${f.name}`, `${labels.phone}: ${f.phone}`, `${labels.date}: ${f.date}`,
    `${labels.guests}: ${f.guests}`, `${labels.occasion}: ${f.occasion}`, f.message && `${labels.message} ${f.message}`,
  ].filter(Boolean).join("\n");
  const ready = f.name.trim() && (f.phone.trim() || f.date);
  const wa = whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(body)}` : null;
  const mail = email ? `mailto:${email}?subject=${encodeURIComponent(labels.enquiryHeading)}&body=${encodeURIComponent(body)}` : null;

  return (
    <form className="form" onSubmit={(e) => e.preventDefault()}>
      <label>{labels.name}<input required value={f.name} onChange={set("name")} autoComplete="name" /></label>
      <label>{labels.phone}<input type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" /></label>
      <label>{labels.date}<input type="date" value={f.date} onChange={set("date")} /></label>
      <label>{labels.guests}<input type="number" min={1} value={f.guests} onChange={set("guests")} /></label>
      <label className="full">{labels.occasion}<input value={f.occasion} onChange={set("occasion")} /></label>
      <label className="full">{labels.message}<textarea value={f.message} onChange={set("message")} /></label>
      <div className="actions">
        {wa && <a className="btn ink" href={wa} target="_blank" rel="noopener noreferrer" aria-disabled={!ready}>{labels.sendWhatsapp}</a>}
        {mail && <a className="btn ink" href={mail} aria-disabled={!ready}>{labels.sendEmail}</a>}
        {!wa && !mail && <span className="ph">needed: WhatsApp number or email to receive enquiries</span>}
      </div>
      <p className="hint">{labels.formNote}</p>
    </form>
  );
}
