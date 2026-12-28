"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { WHATSAPP } from "@/lib/content";
import { btnCls } from "./Button";
import { useLocale } from "./LocaleProvider";
import Photo from "./Photo";
import { PageHead } from "./SectionPage";

type Fields = { name: string; type: string; place: string; date: string; guests: string };
const field = "w-full border border-blush bg-cream p-3 text-base outline-none focus:border-tan";

export default function ContactPage() {
  const { t } = useLocale();
  const f = t.form;
  const [v, setV] = useState<Fields>({ name: "", type: "", place: "", date: "", guests: "" });
  const on = (k: keyof Fields) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setV({ ...v, [k]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const msg = [`${f.name}: ${v.name}`, `${f.type}: ${v.type || f.options[0]}`, `${f.place}: ${v.place}`, `${f.date}: ${v.date}`, `${f.guests}: ${v.guests}`].join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <>
      <PageHead label="05" title={t.contact.title} text={t.contact.text} />
      <Photo tone={5} />
      <form onSubmit={submit} className="mx-auto grid max-w-[560px] gap-3.5 px-[6vw] py-[8vh]">
        <input required placeholder={f.name} value={v.name} onChange={on("name")} className={field} />
        <select value={v.type} onChange={on("type")} className={field}>
          {f.options.map((o) => <option key={o}>{o}</option>)}
        </select>
        <input placeholder={f.place} value={v.place} onChange={on("place")} className={field} />
        <input placeholder={f.date} value={v.date} onChange={on("date")} className={field} />
        <input placeholder={f.guests} value={v.guests} onChange={on("guests")} className={field} />
        <button type="submit" className={btnCls}>{f.send}</button>
      </form>
    </>
  );
}
