import Link from "next/link";
import { ChevronDown, Mail, MessageCircle, Phone } from "lucide-react";
import { StarAnise, BayLeaf } from "@/components/spices/Spices";
import { bankTransferReady, type Settings } from "@/lib/settings";
import { formatINR } from "@/lib/money";

export const TERMS_LAST_UPDATED = "18 December 2026";

type Section = { title: string; points: React.ReactNode[] };

/**
 * Built-in Terms & Conditions, used until an admin writes their own text in Admin → Settings → Policies.
 * Store rules (payment methods, return window, order limits) are read from settings so the page never
 * contradicts what checkout actually does.
 */
function sections(s: Settings): Section[] {
  const { commerce, business, contact } = s;
  const payments = [
    commerce.codEnabled && "cash on delivery (where available for your pincode and order value)",
    bankTransferReady(s) && "bank transfer / UPI",
  ].filter(Boolean) as string[];

  return [
    {
      title: "Orders & acceptance",
      points: [
        "All orders placed on our website or by phone, WhatsApp or email are subject to acceptance and stock availability.",
        "An order is accepted only when we confirm it by email, SMS or WhatsApp. Placing an order or receiving an order number is not, by itself, acceptance.",
        "We may decline or cancel an order if an item is unavailable, a price is listed incorrectly, or we cannot verify the order, address or payment details. Any amount already paid for a cancelled order is refunded in full.",
        `Retail orders are limited to ${commerce.maxQtyPerLine} units of an item per order. For wholesale, bulk or export quantities, contact us for a separate quotation; those orders follow the terms agreed in that quotation.`,
        "You may cancel an order free of charge before it is packed or dispatched. Once dispatched, the returns section below applies.",
      ],
    },
    {
      title: "Pricing & payment",
      points: [
        "All prices are in Indian Rupees (₹). The final amount, including applicable GST and any shipping or handling charges, is shown at checkout before you confirm.",
        "Prices and offers may change without notice. A change never affects an order we have already confirmed.",
        payments.length > 0
          ? `On this website we currently accept ${payments.join(" and ")}. Available options are always shown at checkout.`
          : "Available payment options are shown at checkout.",
        ...(commerce.whatsappOrdering
          ? ["For orders placed on WhatsApp or by phone, we confirm the total and share payment details with you before dispatch."]
          : []),
        ...(bankTransferReady(s)
          ? [`For bank transfer orders, stock is held for ${commerce.bankTransferHoldHours} hours. Orders not paid within that time may be cancelled automatically.`]
          : []),
        ...(commerce.minOrderPaise > 0 ? [`The minimum order value is ${formatINR(commerce.minOrderPaise)}.`] : []),
        business.gstin
          ? `A GST tax invoice is issued by ${business.legalName} (GSTIN ${business.gstin}) for every order and can be downloaded from your account.`
          : "An invoice is issued for every order and can be downloaded from your account.",
      ],
    },
    {
      title: "Shipping & delivery",
      points: [
        "We ship across India through courier partners. Shipping charges, if any, are shown at checkout.",
        ...(commerce.freeShippingAbovePaise !== null ? [`Shipping is free on orders of ${formatINR(commerce.freeShippingAbovePaise)} or more.`] : []),
        "Delivery times are estimates and can be affected by courier delays, holidays, weather or other events outside our control. We share tracking details once your order is dispatched.",
        "Please give a complete and correct address and phone number. Orders returned to us because of a wrong address or repeated failed delivery attempts may be re-shipped at extra cost.",
        "Please check the parcel when it arrives. If it is open, crushed or tampered with, refuse it or note this with the courier, and tell us right away.",
      ],
    },
    {
      title: "Returns & refunds",
      points: [
        "Spices are food products, so for hygiene and safety we cannot accept returns of opened or used packs, or returns made because of a change of mind.",
        `We will replace or refund an item that arrives damaged, leaking, expired or different from what you ordered. Please report it ${
          commerce.returnWindowDays !== null ? `within ${commerce.returnWindowDays} days of delivery` : "within 48 hours of delivery"
        } from your account or by WhatsApp or email, with photos of the pack and the shipping label. An unboxing video helps us resolve it faster.`,
        "Approved refunds go back to the original payment method, or to your bank account or UPI for cash-on-delivery orders, normally within 7 working days of approval. How long the amount takes to show depends on your bank.",
        "Shipping charges are refunded only when the problem was our error.",
        <>
          See also our <Link href="/policies/returns" className="text-green-600 underline underline-offset-2">returns &amp; refunds policy</Link>.
        </>,
      ],
    },
    {
      title: "Product quality & natural variation",
      points: [
        "Our spices are natural agricultural produce. Colour, size, aroma, oil content and moisture can vary from harvest to harvest and batch to batch. These differences are natural and are not defects.",
        "Product photos are for illustration. The actual product and packaging may look slightly different.",
        "Weights shown are net weights at the time of packing. Minor variation within the limits allowed under the Legal Metrology rules is normal.",
        "Product descriptions and any traditional or culinary uses we mention are general information only, not medical advice. Please consult a doctor before using any spice for health purposes.",
      ],
    },
    {
      title: "Food safety, storage & allergens",
      points: [
        business.fssai
          ? `${business.legalName} is registered with the Food Safety and Standards Authority of India (FSSAI Reg. No. ${business.fssai}). We store and sell our products in line with the FSS Act, 2006.`
          : "We store and sell our products in line with the Food Safety and Standards Act, 2006.",
        "Store spices in a cool, dry place in an airtight container, away from sunlight and moisture. Use them before the best-before date printed on the pack.",
        "Natural products may contain traces of other spices, seeds or plant material. If you have a food allergy or sensitivity, please read the label and contact us before ordering.",
        "Once a parcel has been delivered, we are not responsible for loss of quality caused by improper storage.",
      ],
    },
    {
      title: "Privacy & your data",
      points: [
        "We collect only the details we need to process and deliver your order, provide support and, if you agree to it, send offers. These include your name, phone, email and address.",
        "We share your details only with the delivery, payment and messaging services needed to fulfil your order, or when the law requires us to. We never sell your data.",
        <>
          Read our <Link href="/policies/privacy" className="text-green-600 underline underline-offset-2">privacy policy</Link> for details. You can ask us to correct or delete your information at any time.
        </>,
      ],
    },
    {
      title: "Your account & use of this website",
      points: [
        "You are responsible for keeping your login details safe and for all activity on your account. Tell us at once if you suspect misuse.",
        "Please give accurate information when you order. We may suspend accounts used for fraudulent orders, abusive behaviour, or misuse of offers and cash on delivery.",
        "All content on this website, including the Driponza name, logo, photos, illustrations and text, belongs to us. Do not copy or reuse it without our written permission.",
      ],
    },
    {
      title: "Liability",
      points: [
        "To the extent the law allows, our total liability for any order is limited to the amount you paid for that order.",
        "We are not liable for indirect or consequential loss, or for delays and failures caused by events outside our reasonable control, such as natural disasters, strikes, transport disruption, or government action.",
        "Nothing in these terms limits your rights under the Consumer Protection Act, 2019 or any other law that cannot be excluded.",
      ],
    },
    {
      title: "Governing law & grievances",
      points: [
        "These terms are governed by the laws of India. Any dispute is subject to the exclusive jurisdiction of the courts at Coimbatore, Tamil Nadu.",
        `For any complaint, write to us at ${contact.email} or call ${contact.phone}. We acknowledge complaints within 48 hours and aim to resolve them within 30 days, in line with the Consumer Protection (E-Commerce) Rules, 2020.`,
        "We may update these terms from time to time. The version shown here, with its “last updated” date, applies to orders placed from that date.",
      ],
    },
  ];
}

export function TermsContent({ settings }: { settings: Settings }) {
  const { contact, business } = settings;
  const list = sections(settings);

  return (
    <>
      <section className="px-2 pb-2 md:px-3">
        <div className="hero-surface grain relative isolate overflow-hidden rounded-[var(--radius-panel)] px-6 py-14 text-ivory-50 md:px-12 md:py-20">
          <StarAnise uid="tc1" className="pointer-events-none absolute -right-8 -top-8 w-24 opacity-90 drop-shadow-2xl md:right-[8%] md:top-8 md:w-28" />
          <BayLeaf uid="tc2" className="pointer-events-none absolute -bottom-12 right-[18%] hidden w-20 rotate-[40deg] drop-shadow-2xl md:block md:w-24" />
          <div aria-hidden className="pointer-events-none absolute -bottom-40 -right-40 size-[26rem] rounded-full border-[3.5rem] border-ivory-50/[0.04]" />
          <div className="relative z-10 max-w-3xl">
            <p className="eyebrow text-leaf-200">Legal</p>
            <h1 className="display mt-4 text-[clamp(2.8rem,7vw,5.5rem)]">Terms &amp; Conditions</h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ivory-50/80 md:text-base">
              Clear, fair terms for everyone who buys from {business.legalName}, whether it is one pack or a bulk order.
            </p>
            <p className="mt-7 inline-flex rounded-full bg-ivory-50/10 px-5 py-2.5 text-sm text-ivory-50/90">Last updated: {TERMS_LAST_UPDATED}</p>
            <div className="mt-10 border-t border-ivory-50/15 pt-8">
              <p className="text-sm text-ivory-50/70">Questions about these terms?</p>
              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 rounded-full bg-ivory-50 px-4 py-2 text-forest-900 hover:bg-leaf-200">
                  <Mail className="size-4" /> {contact.email}
                </a>
                <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ivory-50/25 px-4 py-2 hover:bg-ivory-50/10">
                  <MessageCircle className="size-4" /> WhatsApp
                </a>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-full border border-ivory-50/25 px-4 py-2 hover:bg-ivory-50/10">
                  <Phone className="size-4" /> {contact.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x max-w-3xl py-12 md:py-16">
        <div className="space-y-4">
          {list.map((sec, i) => (
            <details
              key={sec.title}
              name="terms"
              open={i === 0}
              className="group overflow-hidden rounded-[22px] border border-forest-800/12 bg-white transition-shadow open:shadow-[0_12px_32px_-18px_rgba(20,50,25,0.35)]"
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 group-open:bg-botanical-100 md:gap-5 md:px-6 md:py-5 [&::-webkit-details-marker]:hidden">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-forest-800 font-[family-name:var(--font-display)] text-base text-ivory-50 md:size-12">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-[family-name:var(--font-display)] text-xl leading-snug text-forest-900 md:text-2xl">{sec.title}</span>
                <ChevronDown className="size-5 shrink-0 text-forest-800 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="list-disc space-y-3 px-6 pb-6 pl-11 pt-4 text-[15px] leading-relaxed text-ink-700 marker:text-forest-800 md:pl-12">
                {sec.points.map((p, j) => (
                  <li key={j}>{p}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        <div className="mt-8 rounded-[22px] bg-botanical-100 px-6 py-6 text-[15px] leading-relaxed text-ink-700">
          By placing an order or sending an enquiry, you confirm that you have read and agree to these terms.
        </div>

        <div className="mt-8 rounded-[22px] border border-forest-800/12 px-6 py-6 text-sm leading-relaxed text-ink-700">
          <p className="eyebrow text-green-600">Business details</p>
          <p className="mt-3 font-medium text-forest-900">{business.legalName}</p>
          {contact.addressLines.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
          <dl className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-[auto_1fr]">
            {business.gstin && (<><dt className="text-ink-500">GSTIN</dt><dd className="font-mono">{business.gstin}</dd></>)}
            {business.fssai && (<><dt className="text-ink-500">FSSAI Reg. No.</dt><dd className="font-mono">{business.fssai}</dd></>)}
            <dt className="text-ink-500">Email</dt><dd>{contact.email}</dd>
            <dt className="text-ink-500">Phone</dt><dd>{contact.phone}</dd>
          </dl>
        </div>
      </section>
    </>
  );
}
