
"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import { WHATSAPP } from "@/lib/content";
import { btnCls } from "./Button";
import { useLocale } from "./LocaleProvider";
import { asset } from "@/lib/asset";

type Fields = {
  name: string;
  type: string;
  place: string;
  date: string;
  guests: string;
};

const field =
  "w-full border border-[#d9c9b7] bg-[#fffdf9]/80 px-4 py-3.5 text-sm text-[#51463e] outline-none transition-colors placeholder:text-[#9b8b7d] focus:border-[#aa8766]";

export default function ContactPage() {
  const { t, locale } = useLocale();
  const f = t.form;
  const isFa = locale === "fa";

  const [v, setV] = useState<Fields>({
    name: "",
    type: "",
    place: "",
    date: "",
    guests: "",
  });

  const on =
    (k: keyof Fields) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setV((prev) => ({ ...prev, [k]: e.target.value }));

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const msg = [
      `${f.name}: ${v.name}`,
      `${f.type}: ${v.type || f.options[0]}`,
      `${f.place}: ${v.place}`,
      `${f.date}: ${v.date}`,
      `${f.guests}: ${v.guests}`,
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="relative isolate min-h-[780px] overflow-hidden bg-[#f5eee4]">
      <Image
        src={asset("/images/contact/contact-hero.webp")}
        alt="Elegant luxury wedding reception venue"
        fill
        priority
        sizes="100vw"
        className={`object-cover object-center ${
          isFa ? "-scale-x-100" : ""
        }`}
      />

      <div
        className={`absolute inset-0 ${
          isFa
            ? "bg-gradient-to-l from-[#f5eee4]/25 via-transparent to-transparent"
            : "bg-gradient-to-r from-[#f5eee4]/25 via-transparent to-transparent"
        }`}
      />

      <div className="relative z-10 mx-auto flex min-h-[780px] max-w-[1600px] items-center px-[6vw] py-20">
        <section className="w-full max-w-[470px]">
          <div className="mb-8">
            <span className="mb-4 block text-[11px] tracking-[0.35em] text-[#a88969]">
              ZHIVAR EVENTS
            </span>

            <h1 className="mb-4 font-serif text-4xl font-light leading-tight text-[#55473b] md:text-5xl">
              {t.contact.title}
            </h1>

            <p className="max-w-[390px] text-sm leading-7 text-[#76675b]">
              {t.contact.text}
            </p>
          </div>

          <form onSubmit={submit} className="grid gap-3.5">
            <input
              required
              placeholder={f.name}
              value={v.name}
              onChange={on("name")}
              className={field}
            />

            <select
              value={v.type}
              onChange={on("type")}
              className={field}
            >
              {f.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>

            <input
              placeholder={f.place}
              value={v.place}
              onChange={on("place")}
              className={field}
            />

            <input
              placeholder={f.date}
              value={v.date}
              onChange={on("date")}
              className={field}
            />

            <input
              placeholder={f.guests}
              value={v.guests}
              onChange={on("guests")}
              className={field}
            />

            <button
              type="submit"
              className={`${btnCls} mt-2 w-full`}
            >
              {f.send}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
