
// "use client";

// import { useState } from "react";
// import Button from "./Button";
// import Reveal from "./Reveal";
// import { useLocale } from "./LocaleProvider";

// const destinations = {
//   fa: [
//     {
//       number: "01",
//       title: "جشن‌هایی با اصالت ایرانی",
//       subtitle: "IRAN",
//       description:
//         "از باغ‌های سرسبز و عمارت‌های باشکوه تا فضاهای خاص و منحصربه‌فرد؛ ایران مقصدی برای خلق جشن‌هایی با هویت و زیبایی ماندگار است. ژیوار با شناخت سلیقه شما و ویژگی‌های هر مکان، فضایی هماهنگ با داستان مراسمتان طراحی می‌کند.",
//       details: ["باغ‌ها و عمارت‌های منتخب", "مراسم سنتی و مدرن", "طراحی و اجرای اختصاصی"],
//       image: "/images/destinations/iran.webp",
//       imageAlt: "مراسم عروسی لوکس در باغی ایرانی",
//       reverse: false,
//     },
//     {
//       number: "02",
//       title: "زیبایی در قلب ترکیه",
//       subtitle: "TÜRKİYE · ISTANBUL & IZMIR",
//       description:
//         "ترکیه با ترکیبی از معماری تاریخی، چشم‌اندازهای ساحلی و فضاهای مجلل، انتخابی جذاب برای برگزاری مراسم مقصد است. از شکوه عمارت‌های استانبول در کنار بسفر تا حال‌وهوای آرام و مدیترانه‌ای ازمیر، هر شهر تجربه‌ای متفاوت پیش روی شما می‌گذارد.",
//       details: ["عمارت‌ها و چشم‌انداز بسفر در استانبول", "فضاهای ساحلی و مدیترانه‌ای ازمیر", "هماهنگی کامل مراسم در ترکیه"],
//       image: "/images/destinations/turkey.webp",
//       imageAlt: "مراسم عروسی لوکس در کنار بسفر استانبول",
//       reverse: true,
//     },
//     {
//       number: "03",
//       title: "آرامش مدیترانه‌ای",
//       subtitle: "NORTH CYPRUS",
//       description:
//         "قبرس شمالی با سواحل زیبا، ویلاهای خصوصی و چشم‌اندازهای چشم‌نواز دریا، فضایی متفاوت برای جشن‌هایی صمیمی و باشکوه فراهم می‌کند. مقصدی برای کسانی که به دنبال ترکیبی از آرامش، زیبایی و تجربه‌ای خاص هستند.",
//       details: ["مراسم ساحلی و فضای باز", "ویلاها و هتل‌های منتخب", "جشن‌های خصوصی و اختصاصی"],
//       image: "/images/destinations/north-cyprus.webp",
//       imageAlt: "مراسم عروسی ساحلی در قبرس شمالی",
//       reverse: false,
//     },
//   ],
//   en: [
//     {
//       number: "01",
//       title: "Celebrations Rooted in Heritage",
//       subtitle: "IRAN",
//       description:
//         "From lush gardens and grand historic mansions to distinctive private venues, Iran offers a beautiful setting for celebrations with character. Zhivar brings together your personal vision and the unique qualities of each location to create an occasion that feels truly yours.",
//       details: ["Selected gardens and mansions", "Traditional and contemporary ceremonies", "Personalized event design and production"],
//       image: "/images/destinations/iran.webp",
//       imageAlt: "Luxury wedding celebration in an Iranian garden",
//       reverse: false,
//     },
//     {
//       number: "02",
//       title: "The Beauty of Türkiye",
//       subtitle: "TÜRKİYE · ISTANBUL & IZMIR",
//       description:
//         "With its historic architecture, waterfront views and elegant venues, Türkiye offers an inspiring setting for destination celebrations. From the grandeur of Istanbul's Bosphorus mansions to the relaxed Mediterranean atmosphere of Izmir, each city brings its own character.",
//       details: ["Bosphorus mansions and waterfront venues in Istanbul", "Coastal and Mediterranean settings in Izmir", "Complete event coordination across Türkiye"],
//       image: "/images/destinations/turkey.webp",
//       imageAlt: "Luxury wedding reception overlooking the Bosphorus",
//       reverse: true,
//     },
//     {
//       number: "03",
//       title: "Mediterranean Serenity",
//       subtitle: "NORTH CYPRUS",
//       description:
//         "With beautiful coastlines, private villas and captivating sea views, Northern Cyprus offers a distinctive setting for intimate and elegant celebrations. A destination for those seeking a thoughtful balance of beauty, privacy and relaxation.",
//       details: ["Seaside and outdoor celebrations", "Selected villas and hotels", "Private and bespoke occasions"],
//       image: "/images/destinations/north-cyprus.webp",
//       imageAlt: "Luxury seaside wedding in Northern Cyprus",
//       reverse: false,
//     },
//   ],
// };

// const faq = {
//   fa: [
//     {
//       question: "آیا امکان برنامه‌ریزی مراسم از راه دور وجود دارد؟",
//       answer:
//         "بله. بخش مهمی از هماهنگی‌ها می‌تواند از راه دور و از طریق گفت‌وگوهای آنلاین انجام شود. ژیوار در طول مسیر، جزئیات و مراحل برنامه‌ریزی را با شما هماهنگ می‌کند.",
//     },
//     {
//       question: "آیا ژیوار در انتخاب محل برگزاری کمک می‌کند؟",
//       answer:
//         "بله. متناسب با سبک مراسم، تعداد مهمانان و بودجه شما، گزینه‌های مناسب بررسی و برای انتخاب محل برگزاری هماهنگی‌های لازم انجام می‌شود.",
//     },
//     {
//       question: "آیا امکان برگزاری مراسم در چند مقصد وجود دارد؟",
//       answer:
//         "امکان بررسی و برنامه‌ریزی برای مراسم در مقصدهای مختلف وجود دارد. جزئیات اجرا به شرایط، زمان‌بندی و نیازهای هر پروژه بستگی دارد.",
//     },
//     {
//       question: "چه زمانی باید برنامه‌ریزی مراسم را شروع کنیم؟",
//       answer:
//         "بهتر است پس از مشخص شدن مقصد و تاریخ تقریبی، هرچه زودتر گفت‌وگو را آغاز کنید تا فرصت کافی برای بررسی مکان‌ها و هماهنگی جزئیات وجود داشته باشد.",
//     },
//   ],
//   en: [
//     {
//       question: "Can we plan our celebration remotely?",
//       answer:
//         "Yes. Much of the planning and coordination can take place remotely through online consultations. Zhivar keeps you informed and involved throughout the process.",
//     },
//     {
//       question: "Can Zhivar help us choose a venue?",
//       answer:
//         "Yes. We review suitable venues based on your celebration style, guest count and budget, and help coordinate the selection process.",
//     },
//     {
//       question: "Can we arrange celebrations in more than one destination?",
//       answer:
//         "We can explore and plan celebrations across multiple destinations. The arrangements depend on the project's requirements, schedule and scope.",
//     },
//     {
//       question: "When should we start planning?",
//       answer:
//         "It is best to get in touch once you have an approximate date and destination in mind. This allows enough time to explore venues and coordinate the details.",
//     },
//   ],
// };

// const features = {
//   fa: [
//     {
//       title: "انتخاب مکان",
//       text: "بررسی و انتخاب فضایی متناسب با سبک و چشم‌انداز مراسم شما.",
//     },
//     {
//       title: "طراحی و دیزاین",
//       text: "خلق فضایی هماهنگ با سلیقه شما، از گل‌آرایی تا جزئیات میزها.",
//     },
//     {
//       title: "برنامه‌ریزی و هماهنگی",
//       text: "مدیریت جزئیات، عوامل اجرایی و برنامه زمانی مراسم.",
//     },
//     {
//       title: "اجرا و نظارت",
//       text: "همراهی و نظارت بر مراحل اجرا برای شکل‌گیری تجربه‌ای منسجم.",
//     },
//   ],
//   en: [
//     {
//       title: "Venue Selection",
//       text: "Finding a setting that reflects the style and vision of your celebration.",
//     },
//     {
//       title: "Event Design",
//       text: "Creating a cohesive atmosphere, from floral styling to table details.",
//     },
//     {
//       title: "Planning & Coordination",
//       text: "Managing the details, suppliers and schedule behind your event.",
//     },
//     {
//       title: "Production & Oversight",
//       text: "Overseeing the execution to bring every element together seamlessly.",
//     },
//   ],
// };

// export default function DestinationsPage() {
//   const { locale } = useLocale();
//   const isFa = locale === "fa";
//   const [openFaq, setOpenFaq] = useState<number | null>(null);
//   const direction = isFa ? "rtl" : "ltr";

//   const content = destinations[locale];
//   const questions = faq[locale];
//   const services = features[locale];

//   return (
//     <main dir={direction} className="overflow-hidden pb-10 text-ink">
//       {/* HERO */}
//      <section className="px-[5vw] pb-20 pt-28 md:pb-28 md:pt-36">
//         <div className="mx-auto mb-12 h-px w-full max-w-[1500px] bg-blush/80" />
//         <Reveal slideUp>
//           <div className="mb-8 text-center">
//             <p className="mb-5 text-[10px] tracking-[0.35em] text-tan md:text-xs">
//               {isFa ? "مقاصد برگزاری مراسم" : "CELEBRATIONS AROUND THE WORLD"}
//             </p>

//             <h1 className="font-display text-4xl font-normal tracking-wide md:text-6xl">
//               {isFa ? "مقاصد" : "DESTINATIONS"}
//             </h1>

//             <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-ink/65 md:text-base">
//               {isFa
//                 ? "مکان‌هایی زیبا، برای جشن‌هایی فراموش‌نشدنی."
//                 : "Beautiful places. Unforgettable celebrations."}
//             </p>

//             <div className="mx-auto mt-7 h-px w-16 bg-tan/70" />
//           </div>
//         </Reveal>

//         <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-5">
//           <Reveal slideUp>
//             <div className="group relative aspect-[5/4] overflow-hidden rounded-xl md:aspect-[4/3]">
//               <img
//                 src="/images/destinations/hero-consultation.webp"
//                 alt={isFa ? "گفت‌وگوی عروس و داماد با برگزارکننده مراسم" : "Bride and groom meeting their wedding planner"}
//                 className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
//               />
//             </div>
//           </Reveal>

//           <Reveal slideUp delay={120}>
//             <div className="group relative aspect-[5/4] overflow-hidden rounded-xl md:aspect-[4/3]">
//               <img
//                 src="/images/destinations/hero-celebration.webp"
//                 alt={isFa ? "جشن و شادی عروس و داماد" : "A joyful wedding celebration"}
//                 className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
//               />
//             </div>
//           </Reveal>
//         </div>

//         <Reveal slideUp>
//           <p className="mx-auto mt-9 max-w-3xl text-center text-sm leading-9 text-ink/70 md:text-base">
//             {isFa
//               ? "از باغ‌های اصیل ایران تا چشم‌اندازهای مدیترانه‌ای؛ ژیوار در انتخاب مقصد، طراحی و اجرای مراسمی همراه شماست که بازتابی از داستان و سلیقه شما باشد."
//               : "From the gardens of Iran to Mediterranean horizons, Zhivar brings together destination, design and thoughtful planning to create a celebration that reflects your story."}
//           </p>
//         </Reveal>
//       </section>

//       {/* DESTINATIONS */}
//       <section className="space-y-24 px-[6vw] pb-24 md:space-y-36 md:pb-36">
//         {content.map((item, index) => {
//           const reverse = item.reverse;

//           return (
//             <article
//               key={item.number}
//               className="mx-auto grid max-w-[1300px] items-center gap-8 md:grid-cols-2 md:gap-14 lg:gap-20"
//             >
//               <Reveal
//                 slideUp
//                 className={reverse ? "md:order-2" : "md:order-1"}
//               >
//                 <div className="group relative aspect-[4/3] overflow-hidden rounded-xl">
//                   <img
//                     src={item.image}
//                     alt={item.imageAlt}
//                     className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
//                   />
//                 </div>
//               </Reveal>

//               <Reveal
//                 slideUp
//                 delay={100}
//                 className={reverse ? "md:order-1" : "md:order-2"}
//               >
//                 <div className="py-2 md:py-8">
//                   <p className="mb-5 text-[10px] tracking-[0.3em] text-tan md:text-xs">
//                     {item.number} — {item.subtitle}
//                   </p>

//                   <h2 className="mb-6 font-display text-3xl font-normal leading-relaxed md:text-4xl lg:text-5xl">
//                     {item.title}
//                   </h2>

//                   <div className="mb-7 h-px w-14 bg-tan/70" />

//                   <p className="text-sm leading-9 text-ink/70 md:text-base md:leading-10">
//                     {item.description}
//                   </p>

//                   <ul className="mt-7 space-y-3">
//                     {item.details.map((detail) => (
//                       <li
//                         key={detail}
//                         className="flex items-start gap-3 text-sm text-ink/75"
//                       >
//                         <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-tan" />
//                         <span className="leading-7">{detail}</span>
//                       </li>
//                     ))}
//                   </ul>

//                   <div className="mt-9">
//                     <Button href="/contact">
//                       {isFa ? "درخواست مشاوره" : "INQUIRE NOW"}
//                     </Button>
//                   </div>
//                 </div>
//               </Reveal>
//             </article>
//           );
//         })}
//       </section>

//       {/* MORE THAN A DESTINATION */}
//       <section className="bg-blush/20 px-[6vw] py-20 md:py-28">
//         <div className="mx-auto grid max-w-[1300px] items-center gap-12 md:grid-cols-2 md:gap-16">
//           <Reveal slideUp>
//             <div className="group relative aspect-[4/3] overflow-hidden rounded-xl">
//               <img
//                 src="/images/destinations/event-design.webp"
//                 alt={isFa ? "طراحی و چیدمان میز مراسم" : "Elegant wedding event design and styling"}
//                 className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
//               />
//             </div>
//           </Reveal>

//           <Reveal slideUp delay={100}>
//             <div>
//               <p className="mb-5 text-[10px] tracking-[0.3em] text-tan md:text-xs">
//                 {isFa ? "فراتر از انتخاب مقصد" : "THE ZHIVAR EXPERIENCE"}
//               </p>

//               <h2 className="mb-6 font-display text-3xl font-normal leading-relaxed md:text-4xl lg:text-5xl">
//                 {isFa
//                   ? "فراتر از یک مقصد"
//                   : "More Than Just a Destination"}
//               </h2>

//               <div className="mb-7 h-px w-14 bg-tan/70" />

//               <p className="mb-9 text-sm leading-9 text-ink/70 md:text-base">
//                 {isFa
//                   ? "انتخاب مقصد تنها آغاز مسیر است. از نخستین ایده تا آخرین لحظه مراسم، ژیوار جزئیات را در کنار هم قرار می‌دهد تا تجربه‌ای هماهنگ، زیبا و متناسب با خواسته شما شکل بگیرد."
//                   : "Choosing a destination is only the beginning. From the first idea to the final moment, Zhivar brings every detail together to create a thoughtful and seamless celebration."}
//               </p>

//               <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
//                 {services.map((service, index) => (
//                   <div key={service.title}>
//                     <p className="mb-2 text-[10px] tracking-[0.2em] text-tan">
//                       0{index + 1}
//                     </p>
//                     <h3 className="mb-2 text-base font-medium">
//                       {service.title}
//                     </h3>
//                     <p className="text-sm leading-8 text-ink/65">
//                       {service.text}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* FAQ */}
//       <section className="px-[6vw] py-24 md:py-32">
//         <div className="mx-auto max-w-[850px]">
//           <Reveal slideUp>
//             <div className="mb-12 text-center">
//               <p className="mb-5 text-[10px] tracking-[0.3em] text-tan md:text-xs">
//                 FREQUENTLY ASKED QUESTIONS
//               </p>

//               <h2 className="font-display text-3xl font-normal md:text-4xl">
//                 {isFa ? "پرسش‌های متداول" : "A Few Questions"}
//               </h2>

//               <div className="mx-auto mt-6 h-px w-14 bg-tan/70" />
//             </div>
//           </Reveal>

//           <div className="border-t border-blush/80">
//             {questions.map((item, index) => {
//               const isOpen = openFaq === index;

//               return (
//                 <div
//                   key={item.question}
//                   className="border-b border-blush/80"
//                 >
//                   <button
//                     type="button"
//                     onClick={() =>
//                       setOpenFaq(isOpen ? null : index)
//                     }
//                     aria-expanded={isOpen}
//                     className="flex w-full items-center justify-between gap-5 py-6 text-start"
//                   >
//                     <span className="text-sm leading-8 md:text-base">
//                       {item.question}
//                     </span>

//                     <span
//                       className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blush text-lg text-tan transition-transform duration-300 ${
//                         isOpen ? "rotate-45" : ""
//                       }`}
//                     >
//                       +
//                     </span>
//                   </button>

//                   <div
//                     className={`grid transition-all duration-300 ${
//                       isOpen
//                         ? "grid-rows-[1fr] pb-6 opacity-100"
//                         : "grid-rows-[0fr] opacity-0"
//                     }`}
//                   >
//                     <div className="overflow-hidden">
//                       <p className="max-w-[720px] text-sm leading-9 text-ink/65">
//                         {item.answer}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* FINAL CTA */}
//       <section className="px-[6vw] pb-24 md:pb-32">
//         <div className="relative mx-auto max-w-[1500px] overflow-hidden rounded-xl">
//           <div className="relative aspect-[16/9] min-h-[340px] md:aspect-[21/8]">
//             <img
//               src="/images/destinations/closing.webp"
//               alt={isFa ? "فضای باشکوه یک مراسم عروسی" : "An elegant wedding celebration"}
//               className="absolute inset-0 h-full w-full object-cover"
//             />

//             <div className="absolute inset-0 bg-black/35" />
// <div className="absolute inset-0 flex flex-col items-center justify-center px-6 pt-16 text-center text-white md:pt-24">
//               <Reveal slideUp>
//                 <p className="mb-5 text-[10px] tracking-[0.3em] text-white/80 md:text-xs">
//                   {isFa ? "آغاز یک تجربه متفاوت" : "LET THE JOURNEY BEGIN"}
//                 </p>

//                 <h2 className="font-display text-3xl font-normal leading-relaxed md:text-5xl">
//                   {isFa
//                     ? "جشن شما از اینجا آغاز می‌شود"
//                     : "Your Celebration Begins Here"}
//                 </h2>

//                 <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/85">
//                   {isFa
//                     ? "از ایده‌هایتان برای ما بگویید تا در کنار هم، مراسمی شایسته داستان شما خلق کنیم."
//                     : "Tell us what you envision, and let us bring your celebration to life."}
//                 </p>

//                 <div className="mt-10">
//                   <Button
//                     href="/contact"
//                     className="border-white text-white hover:bg-white hover:text-ink"
//                   >
//                     {isFa ? "درخواست مشاوره" : "INQUIRE NOW"}
//                   </Button>
//                 </div>
//               </Reveal>
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }


"use client";

import { useState } from "react";
import Button from "./Button";
import Reveal from "./Reveal";
import { useLocale } from "./LocaleProvider";

const destinations = {
  fa: [
    {
      number: "01",
      title: "جشن‌هایی با اصالت ایرانی",
      subtitle: "IRAN",
      description:
        "از باغ‌های سرسبز و عمارت‌های باشکوه تا فضاهای خاص و منحصربه‌فرد؛ ایران مقصدی برای خلق جشن‌هایی با هویت و زیبایی ماندگار است. ژیوار با شناخت سلیقه شما و ویژگی‌های هر مکان، فضایی هماهنگ با داستان مراسمتان طراحی می‌کند.",
      details: ["باغ‌ها و عمارت‌های منتخب", "مراسم سنتی و مدرن", "طراحی و اجرای اختصاصی"],
      image: "/images/destinations/iran.webp",
      imageAlt: "مراسم عروسی لوکس در باغی ایرانی",
      reverse: false,
    },
    {
      number: "02",
      title: "زیبایی در قلب ترکیه",
      subtitle: "TÜRKİYE · ISTANBUL & IZMIR",
      description:
        "ترکیه با ترکیبی از معماری تاریخی، چشم‌اندازهای ساحلی و فضاهای مجلل، انتخابی جذاب برای برگزاری مراسم مقصد است. از شکوه عمارت‌های استانبول در کنار بسفر تا حال‌وهوای آرام و مدیترانه‌ای ازمیر، هر شهر تجربه‌ای متفاوت پیش روی شما می‌گذارد.",
      details: ["عمارت‌ها و چشم‌انداز بسفر در استانبول", "فضاهای ساحلی و مدیترانه‌ای ازمیر", "هماهنگی کامل مراسم در ترکیه"],
      image: "/images/destinations/turkey.webp",
      imageAlt: "مراسم عروسی لوکس در کنار بسفر استانبول",
      reverse: true,
    },
    {
      number: "03",
      title: "آرامش مدیترانه‌ای",
      subtitle: "NORTH CYPRUS",
      description:
        "قبرس شمالی با سواحل زیبا، ویلاهای خصوصی و چشم‌اندازهای چشم‌نواز دریا، فضایی متفاوت برای جشن‌هایی صمیمی و باشکوه فراهم می‌کند. مقصدی برای کسانی که به دنبال ترکیبی از آرامش، زیبایی و تجربه‌ای خاص هستند.",
      details: ["مراسم ساحلی و فضای باز", "ویلاها و هتل‌های منتخب", "جشن‌های خصوصی و اختصاصی"],
      image: "/images/destinations/north-cyprus.webp",
      imageAlt: "مراسم عروسی ساحلی در قبرس شمالی",
      reverse: false,
    },
  ],
  en: [
    {
      number: "01",
      title: "Celebrations Rooted in Heritage",
      subtitle: "IRAN",
      description:
        "From lush gardens and grand historic mansions to distinctive private venues, Iran offers a beautiful setting for celebrations with character. Zhivar brings together your personal vision and the unique qualities of each location to create an occasion that feels truly yours.",
      details: ["Selected gardens and mansions", "Traditional and contemporary ceremonies", "Personalized event design and production"],
      image: "/images/destinations/iran.webp",
      imageAlt: "Luxury wedding celebration in an Iranian garden",
      reverse: false,
    },
    {
      number: "02",
      title: "The Beauty of Türkiye",
      subtitle: "TÜRKİYE · ISTANBUL & IZMIR",
      description:
        "With its historic architecture, waterfront views and elegant venues, Türkiye offers an inspiring setting for destination celebrations. From the grandeur of Istanbul's Bosphorus mansions to the relaxed Mediterranean atmosphere of Izmir, each city brings its own character.",
      details: ["Bosphorus mansions and waterfront venues in Istanbul", "Coastal and Mediterranean settings in Izmir", "Complete event coordination across Türkiye"],
      image: "/images/destinations/turkey.webp",
      imageAlt: "Luxury wedding reception overlooking the Bosphorus",
      reverse: true,
    },
    {
      number: "03",
      title: "Mediterranean Serenity",
      subtitle: "NORTH CYPRUS",
      description:
        "With beautiful coastlines, private villas and captivating sea views, Northern Cyprus offers a distinctive setting for intimate and elegant celebrations. A destination for those seeking a thoughtful balance of beauty, privacy and relaxation.",
      details: ["Seaside and outdoor celebrations", "Selected villas and hotels", "Private and bespoke occasions"],
      image: "/images/destinations/north-cyprus.webp",
      imageAlt: "Luxury seaside wedding in Northern Cyprus",
      reverse: false,
    },
  ],
};

const faq = {
  fa: [
    {
      question: "آیا امکان برنامه‌ریزی مراسم از راه دور وجود دارد؟",
      answer:
        "بله. بخش مهمی از هماهنگی‌ها می‌تواند از راه دور و از طریق گفت‌وگوهای آنلاین انجام شود. ژیوار در طول مسیر، جزئیات و مراحل برنامه‌ریزی را با شما هماهنگ می‌کند.",
    },
    {
      question: "آیا ژیوار در انتخاب محل برگزاری کمک می‌کند؟",
      answer:
        "بله. متناسب با سبک مراسم، تعداد مهمانان و بودجه شما، گزینه‌های مناسب بررسی و برای انتخاب محل برگزاری هماهنگی‌های لازم انجام می‌شود.",
    },
    {
      question: "آیا امکان برگزاری مراسم در چند مقصد وجود دارد؟",
      answer:
        "امکان بررسی و برنامه‌ریزی برای مراسم در مقصدهای مختلف وجود دارد. جزئیات اجرا به شرایط، زمان‌بندی و نیازهای هر پروژه بستگی دارد.",
    },
    {
      question: "چه زمانی باید برنامه‌ریزی مراسم را شروع کنیم؟",
      answer:
        "بهتر است پس از مشخص شدن مقصد و تاریخ تقریبی، هرچه زودتر گفت‌وگو را آغاز کنید تا فرصت کافی برای بررسی مکان‌ها و هماهنگی جزئیات وجود داشته باشد.",
    },
  ],
  en: [
    {
      question: "Can we plan our celebration remotely?",
      answer:
        "Yes. Much of the planning and coordination can take place remotely through online consultations. Zhivar keeps you informed and involved throughout the process.",
    },
    {
      question: "Can Zhivar help us choose a venue?",
      answer:
        "Yes. We review suitable venues based on your celebration style, guest count and budget, and help coordinate the selection process.",
    },
    {
      question: "Can we arrange celebrations in more than one destination?",
      answer:
        "We can explore and plan celebrations across multiple destinations. The arrangements depend on the project's requirements, schedule and scope.",
    },
    {
      question: "When should we start planning?",
      answer:
        "It is best to get in touch once you have an approximate date and destination in mind. This allows enough time to explore venues and coordinate the details.",
    },
  ],
};

const features = {
  fa: [
    {
      title: "انتخاب مکان",
      text: "بررسی و انتخاب فضایی متناسب با سبک و چشم‌انداز مراسم شما.",
    },
    {
      title: "طراحی و دیزاین",
      text: "خلق فضایی هماهنگ با سلیقه شما، از گل‌آرایی تا جزئیات میزها.",
    },
    {
      title: "برنامه‌ریزی و هماهنگی",
      text: "مدیریت جزئیات، عوامل اجرایی و برنامه زمانی مراسم.",
    },
    {
      title: "اجرا و نظارت",
      text: "همراهی و نظارت بر مراحل اجرا برای شکل‌گیری تجربه‌ای منسجم.",
    },
  ],
  en: [
    {
      title: "Venue Selection",
      text: "Finding a setting that reflects the style and vision of your celebration.",
    },
    {
      title: "Event Design",
      text: "Creating a cohesive atmosphere, from floral styling to table details.",
    },
    {
      title: "Planning & Coordination",
      text: "Managing the details, suppliers and schedule behind your event.",
    },
    {
      title: "Production & Oversight",
      text: "Overseeing the execution to bring every element together seamlessly.",
    },
  ],
};

export default function DestinationsPage() {
  const { locale } = useLocale();
  const isFa = locale === "fa";
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const direction = isFa ? "rtl" : "ltr";

  const content = destinations[locale];
  const questions = faq[locale];
  const services = features[locale];

  return (
    <main dir={direction} className="overflow-hidden pb-10 text-ink">
      {/* HERO */}
      <section className="px-[5vw] pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="mx-auto mb-12 h-px w-full max-w-[1500px] bg-blush/80" />

        <Reveal slideUp>
          <div className="mb-8 text-center">
            <p className="mb-5 text-[10px] tracking-[0.35em] text-tan md:text-xs">
              {isFa ? "مقاصد برگزاری مراسم" : "CELEBRATIONS AROUND THE WORLD"}
            </p>

            <h1 className="font-display text-4xl font-normal tracking-wide md:text-6xl">
              {isFa ? "مقاصد" : "DESTINATIONS"}
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-ink/65 md:text-base">
              {isFa
                ? "مکان‌هایی زیبا، برای جشن‌هایی فراموش‌نشدنی."
                : "Beautiful places. Unforgettable celebrations."}
            </p>

            <div className="mx-auto mt-7 h-px w-16 bg-tan/70" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-5">
          <Reveal slideUp>
            <div className="group relative aspect-[5/4] overflow-hidden rounded-xl md:aspect-[4/3]">
              <img
                src="/images/destinations/hero-consultation.webp"
                alt={isFa ? "گفت‌وگوی عروس و داماد با برگزارکننده مراسم" : "Bride and groom meeting their wedding planner"}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
              />
            </div>
          </Reveal>

          <Reveal slideUp delay={120}>
            <div className="group relative aspect-[5/4] overflow-hidden rounded-xl md:aspect-[4/3]">
              <img
                src="/images/destinations/hero-celebration.webp"
                alt={isFa ? "جشن و شادی عروس و داماد" : "A joyful wedding celebration"}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
              />
            </div>
          </Reveal>
        </div>

        <Reveal slideUp>
          <p className="mx-auto mt-9 max-w-3xl text-center text-sm leading-9 text-ink/70 md:text-base">
            {isFa
              ? "از باغ‌های اصیل ایران تا چشم‌اندازهای مدیترانه‌ای؛ ژیوار در انتخاب مقصد، طراحی و اجرای مراسمی همراه شماست که بازتابی از داستان و سلیقه شما باشد."
              : "From the gardens of Iran to Mediterranean horizons, Zhivar brings together destination, design and thoughtful planning to create a celebration that reflects your story."}
          </p>
        </Reveal>
      </section>

      {/* DESTINATIONS */}
      <section className="space-y-24 px-[6vw] pb-24 md:space-y-36 md:pb-36">
        {content.map((item) => {
          const reverse = item.reverse;

          return (
            <article
              key={item.number}
              className="mx-auto grid max-w-[1300px] items-center gap-8 md:grid-cols-2 md:gap-14 lg:gap-20"
            >
              <Reveal
                slideUp
                className={reverse ? "md:order-2" : "md:order-1"}
              >
                <div className="group relative aspect-[5/4] overflow-hidden rounded-xl md:aspect-[4/3]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />
                </div>
              </Reveal>

              <Reveal
                slideUp
                delay={100}
                className={reverse ? "md:order-1" : "md:order-2"}
              >
                <div className="py-2 text-center md:py-8 md:text-start">
                  <p className="mb-5 text-[10px] tracking-[0.3em] text-tan md:text-xs">
                    {item.number} — {item.subtitle}
                  </p>

                  <h2 className="mb-6 font-display text-3xl font-normal leading-relaxed md:text-4xl lg:text-5xl">
                    {item.title}
                  </h2>

                  <div className="mx-auto mb-7 h-px w-14 bg-tan/70 md:mx-0" />

                  <p className="text-sm leading-9 text-ink/70 md:text-base md:leading-10">
                    {item.description}
                  </p>

                  <ul className="mt-7 space-y-3">
                    {item.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-3 text-start text-sm text-ink/75"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-tan" />
                        <span className="leading-7">{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9">
                    <Button href="/contact">
                      {isFa ? "درخواست مشاوره" : "INQUIRE NOW"}
                    </Button>
                  </div>
                </div>
              </Reveal>
            </article>
          );
        })}
      </section>

      {/* MORE THAN A DESTINATION */}
      <section className="bg-blush/20 px-[6vw] py-20 md:py-28">
        <div className="mx-auto grid max-w-[1300px] items-center gap-12 md:grid-cols-2 md:gap-16">
          <Reveal slideUp>
            <div className="group relative aspect-[5/4] overflow-hidden rounded-xl md:aspect-[4/3]">
              <img
                src="/images/destinations/event-design.webp"
                alt={isFa ? "طراحی و چیدمان میز مراسم" : "Elegant wedding event design and styling"}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
              />
            </div>
          </Reveal>

          <Reveal slideUp delay={100}>
            <div className="text-center md:text-start">
              <p className="mb-5 text-[10px] tracking-[0.3em] text-tan md:text-xs">
                {isFa ? "فراتر از انتخاب مقصد" : "THE ZHIVAR EXPERIENCE"}
              </p>

              <h2 className="mb-6 font-display text-3xl font-normal leading-relaxed md:text-4xl lg:text-5xl">
                {isFa
                  ? "فراتر از یک مقصد"
                  : "More Than Just a Destination"}
              </h2>

              <div className="mx-auto mb-7 h-px w-14 bg-tan/70 md:mx-0" />

              <p className="mb-9 text-sm leading-9 text-ink/70 md:text-base">
                {isFa
                  ? "انتخاب مقصد تنها آغاز مسیر است. از نخستین ایده تا آخرین لحظه مراسم، ژیوار جزئیات را در کنار هم قرار می‌دهد تا تجربه‌ای هماهنگ، زیبا و متناسب با خواسته شما شکل بگیرد."
                  : "Choosing a destination is only the beginning. From the first idea to the final moment, Zhivar brings every detail together to create a thoughtful and seamless celebration."}
              </p>

              <div className="grid grid-cols-1 gap-x-8 gap-y-7 text-start sm:grid-cols-2">
                {services.map((service, index) => (
                  <div key={service.title}>
                    <p className="mb-2 text-[10px] tracking-[0.2em] text-tan">
                      0{index + 1}
                    </p>
                    <h3 className="mb-2 text-base font-medium">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-8 text-ink/65">
                      {service.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-[6vw] py-24 md:py-32">
        <div className="mx-auto max-w-[850px]">
          <Reveal slideUp>
            <div className="mb-12 text-center">
              <p className="mb-5 text-[10px] tracking-[0.3em] text-tan md:text-xs">
                FREQUENTLY ASKED QUESTIONS
              </p>

              <h2 className="font-display text-3xl font-normal md:text-4xl">
                {isFa ? "پرسش‌های متداول" : "A Few Questions"}
              </h2>

              <div className="mx-auto mt-6 h-px w-14 bg-tan/70" />
            </div>
          </Reveal>

          <div className="border-t border-blush/80">
            {questions.map((item, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={item.question}
                  className="border-b border-blush/80"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 py-6 text-start"
                  >
                    <span className="text-sm leading-8 md:text-base">
                      {item.question}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blush text-lg text-tan transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] pb-6 opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[720px] text-sm leading-9 text-ink/65">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
  {/* FINAL CTA */}
<section className="px-[6vw] pb-24 md:pb-32">
  <div className="relative mx-auto max-w-[1500px] overflow-hidden rounded-xl">

    <div className="relative min-h-[480px] md:aspect-[21/8] md:min-h-0">

      <img
        src="/images/destinations/closing.webp"
        alt={isFa ? "فضای باشکوه یک مراسم عروسی" : "An elegant wedding celebration"}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex min-h-[480px] flex-col items-center justify-center px-5 py-14 text-center text-white md:min-h-0 md:px-10 md:py-16">

        <Reveal slideUp>
          <p className="mb-5 text-[10px] tracking-[0.3em] text-white/80 md:text-xs">
            {isFa ? "آغاز یک تجربه متفاوت" : "LET THE JOURNEY BEGIN"}
          </p>

          <h2 className="mx-auto max-w-3xl font-display text-2xl font-normal leading-[1.8] md:text-5xl md:leading-relaxed">
            {isFa
              ? "جشن شما از اینجا آغاز می‌شود"
              : "Your Celebration Begins Here"}
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/85 md:text-base">
            {isFa
              ? "از ایده‌هایتان برای ما بگویید تا در کنار هم، مراسمی شایسته داستان شما خلق کنیم."
              : "Tell us what you envision, and let us bring your celebration to life."}
          </p>

          <div className="mt-8 md:mt-10">
            <Button
              href="/contact"
              className="border-white px-7 py-4 text-xs text-white hover:bg-white hover:text-ink md:px-11 md:py-5 md:text-sm"
            >
              {isFa ? "درخواست مشاوره" : "INQUIRE NOW"}
            </Button>
          </div>
        </Reveal>

      </div>
    </div>
  </div>
</section>
    </main>
  );
}
