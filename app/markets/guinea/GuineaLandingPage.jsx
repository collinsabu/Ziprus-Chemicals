import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle, FiFileText, FiMapPin, FiMessageCircle, FiPackage, FiPhone, FiMail, FiTruck } from "react-icons/fi";
import { FaSeedling, FaPaintRoller, FaIndustry, FaBoxes } from "react-icons/fa";
import { guineaContent, photos } from "./content";
import { GuineaQuoteLink, GuineaQuoteForm } from "./GuineaQuote";
import { guineaWhatsApp } from "../../lib/guineaMarket.mjs";
import StructuredData from "../../components/StructuredData";

const wrap = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10";
const primary = "inline-flex min-w-0 items-center justify-center gap-2 rounded-lg bg-base_text px-4 py-3 text-center text-sm font-bold text-base_color hover:bg-emerald-300 sm:px-5 sm:text-base";
const outline = "inline-flex min-w-0 items-center justify-center gap-2 rounded-lg border border-white/50 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-white/10 sm:px-5 sm:text-base";
const sectorIcons = [FaSeedling, FaPaintRoller, FaIndustry, FaBoxes];
const stepIcons = [FiFileText, FiPackage, FiTruck];

export default function GuineaLandingPage({ locale }) {
  const c = guineaContent[locale];
  const base = "https://www.zipruschemicals.com";
  return (
    <main lang={c.htmlLang} className="min-w-0 bg-white pt-16 text-base_color lg:pt-20">
      <StructuredData data={{ "@context": "https://schema.org", "@type": "WebPage", "@id": base + c.path + "#webpage", url: base + c.path, name: c.title, description: c.description, inLanguage: c.htmlLang, about: { "@type": "Country", name: "Guinea" }, publisher: { "@id": base + "/#organization" } }} />
      <StructuredData data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: c.markets, item: base + "/markets" }, { "@type": "ListItem", position: 2, name: locale === "fr" ? "Guinée-Conakry" : "Guinea-Conakry", item: base + c.path }] }} />

      <section className={wrap + " py-4 sm:py-6"}>
        <div className="overflow-hidden rounded-2xl bg-base_color text-white">
          <div className="grid min-w-0 items-center gap-7 px-4 pb-5 pt-6 sm:px-8 sm:pb-8 sm:pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-12 lg:pt-12">
            <div className="min-w-0">
              <Link href="/markets" className="text-xs font-medium text-emerald-200 hover:underline">{c.markets} / {locale === "fr" ? "Guinée" : "Guinea"}</Link>
              <p className="mt-5 text-sm font-semibold text-emerald-300">{c.heroEyebrow}</p>
              <h1 className="mt-3 text-[clamp(1.9rem,4.2vw,3.6rem)] font-bold leading-[1.1] tracking-tight">{c.h1}</h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-emerald-50 sm:text-lg">{c.heroText}</p>
              <div className="mt-6 grid min-w-0 gap-3 sm:flex sm:flex-wrap">
                <a href="#quotation" className={primary}>{c.quote}<FiArrowRight className="shrink-0" aria-hidden="true" /></a>
                <a href={guineaWhatsApp(locale)} className={outline}><FiMessageCircle className="shrink-0" aria-hidden="true" />{c.whatsapp}</a>
              </div>
            </div>
            <div className="relative aspect-[5/4] min-w-0 overflow-hidden rounded-xl bg-[#dce5dc] sm:aspect-video lg:aspect-[5/4]">
              <Image src={photos.quarry} alt={c.heroImageAlt} fill priority sizes="(max-width:1023px) 92vw, 44vw" className="object-cover" />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2 px-4 pb-4 sm:grid-cols-3 sm:gap-3 sm:px-8 sm:pb-8 lg:px-12">
            {[c.origin, c.wholesale, c.specs].map(text => <div key={text} className="flex min-w-0 items-center gap-2 rounded-lg bg-white px-3 py-3 text-sm font-semibold text-base_color"><FiCheckCircle className="shrink-0 text-base_two" aria-hidden="true" />{text}</div>)}
          </div>
        </div>
      </section>

      <section id="minerals" className={wrap + " scroll-mt-24 py-5 sm:py-9"}>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{c.range}</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-slate-600">{c.rangeText}</p>
        <div className="mt-5 grid min-w-0 gap-5 md:grid-cols-3">
          {c.products.map(product => <article key={product.key} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_6px_20px_rgba(3,44,38,0.10)]">
            <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
              <Image src={photos[product.key]} alt={product.alt} fill sizes="(max-width:767px) 92vw, 31vw" className={product.key === "calcium" ? "object-contain bg-white" : "object-cover"} />
            </div>
            <div className="flex min-w-0 flex-1 flex-col p-5">
              <h3 className="text-lg font-bold leading-snug sm:text-xl">{product.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{product.detail}</p>
              <div className="mt-4 flex flex-wrap gap-2">{product.tags.map(tag => <span key={tag} className="rounded-md bg-[#eef5f0] px-2 py-1 text-xs font-medium text-base_two">{tag}</span>)}</div>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <GuineaQuoteLink product={product.product} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-base_two px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-base_color">{c.quote}<FiArrowRight className="shrink-0" aria-hidden="true" /></GuineaQuoteLink>
                <Link href={product.href} className="text-sm font-semibold text-base_two underline underline-offset-4">{c.productDetails}</Link>
              </div>
            </div>
          </article>)}
        </div>
      </section>

      <section className={wrap + " py-5 sm:py-7"}>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_8px_28px_rgba(3,44,38,0.10)] sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">{c.sectors}</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {c.sectorNames.map((sector, i) => {
              const Icon = sectorIcons[i];
              return <div key={sector} className="flex min-w-0 flex-col items-center gap-2 rounded-lg bg-[#f3f7f4] p-3 text-center text-sm font-semibold sm:p-4"><Icon aria-hidden="true" className="text-2xl text-base_two" />{sector}</div>;
            })}
          </div>
        </div>
      </section>

      <section className={wrap + " py-7 sm:py-10"}>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{c.stepsTitle}</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {c.steps.map(([title, text], i) => {
            const Icon = stepIcons[i];
            return <article key={title} className="rounded-xl bg-[#f3f7f4] p-5"><Icon className="mb-3 h-6 w-6 text-base_two" aria-hidden="true" /><h3 className="font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p></article>;
          })}
        </div>
        <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-slate-600"><FiMapPin aria-hidden="true" className="mt-1 shrink-0 text-base_two" />{c.note}</p>
      </section>

      <section id="quotation" className={wrap + " scroll-mt-24 py-5 sm:py-10"}>
        <div className="grid min-w-0 gap-6 rounded-2xl border border-emerald-100 bg-[#edf7f0] p-4 shadow-[0_10px_32px_rgba(3,44,38,0.12)] sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-10">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{c.formTitle}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{c.formIntro}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{c.formTip}</p>
            <div className="mt-6 space-y-3 rounded-xl bg-white p-4 shadow-sm">
              <h3 className="font-bold">{c.contact}</h3>
              <p className="flex items-start gap-2 text-sm"><FiMapPin className="mt-0.5 shrink-0 text-base_two" aria-hidden="true" />{c.location}</p>
              <a href="tel:+2347055552429" className="flex items-center gap-2 text-sm font-semibold text-base_two"><FiPhone aria-hidden="true" />+234 705 555 2429</a>
              <a href="mailto:info@zipruschemicals.com" className="flex min-w-0 items-center gap-2 text-sm text-base_two"><FiMail className="shrink-0" aria-hidden="true" /><span className="break-all">info@zipruschemicals.com</span></a>
            </div>
            <a href={guineaWhatsApp(locale)} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-base_two px-4 py-3 text-center text-sm font-semibold text-white hover:bg-base_color sm:w-auto"><FiMessageCircle aria-hidden="true" className="shrink-0" />{c.whatsapp}</a>
          </div>
          <div className="min-w-0 rounded-xl bg-white p-3 shadow-sm sm:p-5"><GuineaQuoteForm locale={locale} /></div>
        </div>
      </section>

      <section className={wrap + " pb-12 pt-5 sm:pt-9"}>
        <h2 className="text-2xl font-bold">{c.faqTitle}</h2>
        <div className="mt-4 space-y-3">
          {c.faq.map(([question, answer]) => <details key={question} className="rounded-lg border border-slate-200 p-4"><summary className="cursor-pointer font-semibold">{question}</summary><p className="mt-3 text-sm leading-relaxed text-slate-600">{answer}</p></details>)}
        </div>
      </section>
    </main>
  );
}
