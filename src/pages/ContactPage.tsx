import { useRef, useState, type FormEvent } from "react";
import { ENQUIRY_EMAIL, mailtoFrom, sendForm, type SendState } from "@/lib/forms";
import { motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { Check } from "lucide-react";
import { BlurWords, Eyebrow, rise, EASE } from "@/components/sections/heroes/parts";
import { RibbonCanvas } from "@/components/motion/RibbonCanvas";
import { CONTACT } from "@/data/pages";
import { OFFICES } from "@/data/offices";
import { usePageTitle } from "@/hooks/usePageTitle";

const field = "w-full rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3 text-[15px] text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-brand/70 focus:bg-white/[0.05]";

export default function ContactPage() {
  usePageTitle("Contact");
  // A quote or "Contact sales" from the data catalogue arrives as ?need=… and pre-fills the message.
  const [params] = useSearchParams();
  const prefill = params.get("need") ?? "";
  const [state, setState] = useState<SendState>("idle");
  const [mailto, setMailto] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const sent = state === "sent";
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const subject = `Website enquiry: ${new FormData(form).get("service") || "General"}`;
    setState("sending");
    const ok = await sendForm(form, "contact", subject);
    if (ok) setState("sent");
    else {
      setMailto(mailtoFrom(form, subject));
      setState("error");
    }
  };

  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 md:pt-40" aria-labelledby="page-title">
      <RibbonCanvas className="absolute inset-0 -z-10 opacity-60" />
      <div className="container grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div>
          <motion.div {...rise(0)}>
            <Eyebrow>{CONTACT.eyebrow}</Eyebrow>
          </motion.div>
          <h1 id="page-title" className="mt-5 text-[clamp(2.6rem,5.6vw,5.2rem)] font-medium leading-[0.98] tracking-[-0.05em]">
            <BlurWords text={CONTACT.title} />
          </h1>
          <motion.p {...rise(0.6)} className="mt-6 max-w-lg leading-relaxed text-zinc-400 md:text-lg">
            {CONTACT.text}
          </motion.p>
          <motion.ul {...rise(0.8)} className="mt-12 grid gap-6 sm:grid-cols-2">
            {OFFICES.map((o) => (
              <li key={o.id} className="border-t border-white/10 pt-4 text-[14px] leading-relaxed">
                <span className="font-medium text-white">{o.country}</span>
                <span className="block text-zinc-500">{o.address.join(", ")}</span>
                {"phone" in o && o.phone && (
                  <a href={`tel:${String(o.phone).replace(/\s/g, "")}`} className="mt-1 block text-zinc-300 hover:text-white">
                    {o.phone}
                  </a>
                )}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.form
          ref={formRef}
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: EASE }}
          className="flex flex-col gap-4 self-start rounded-[28px] border border-white/10 bg-black/60 p-6 backdrop-blur-md md:p-9"
        >
          {sent ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center">
              <span className="grid size-14 place-items-center rounded-full bg-brand text-black">
                <Check className="size-6" />
              </span>
              <p className="text-2xl font-medium tracking-[-0.03em]">Thanks, we have your enquiry.</p>
              <p className="max-w-sm text-zinc-400">We’ll use your requirements to find the right delivery team and get back to you.</p>
            </div>
          ) : (
            <>
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-[13px] text-zinc-400">
                  Name
                  <input required name="name" autoComplete="name" className={field} />
                </label>
                <label className="flex flex-col gap-2 text-[13px] text-zinc-400">
                  Work Email
                  <input required type="email" name="email" autoComplete="email" className={field} />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-[13px] text-zinc-400">
                  Company
                  <input required name="company" autoComplete="organization" className={field} />
                </label>
                <label className="flex flex-col gap-2 text-[13px] text-zinc-400">
                  Service of Interest
                  <select required name="service" defaultValue="" className={field}>
                    <option value="" disabled>
                      Choose a service
                    </option>
                    {CONTACT.services.map((s) => (
                      <option key={s} className="bg-zinc-900">
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="flex flex-col gap-2 text-[13px] text-zinc-400">
                What Do You Need Help With
                <textarea required name="need" rows={prefill ? 9 : 5} defaultValue={prefill} className={field} placeholder="The work, expected volumes or team size, and anything we should know." />
              </label>
              <label className="flex flex-col gap-2 text-[13px] text-zinc-400">
                Expected Start Date
                <input type="date" name="start" className={`${field} [color-scheme:dark]`} />
              </label>
              <button type="submit" disabled={state === "sending"} className="mt-2 h-13 rounded-xl bg-gradient-to-b from-white to-zinc-300 py-3.5 text-[15px] font-medium text-black transition-transform hover:-translate-y-0.5 disabled:opacity-60">
                {state === "sending" ? "Sending…" : "Send Your Enquiry"}
              </button>
              {state === "error" && (
                <p role="alert" className="text-[14px] leading-relaxed text-zinc-400">
                  We couldn’t send that just now.{" "}
                  <a href={mailto} className="text-brand underline-offset-4 hover:underline">
                    Email it to {ENQUIRY_EMAIL}
                  </a>{" "}
                  instead. Your details are already filled in.
                </p>
              )}
            </>
          )}
        </motion.form>
      </div>
    </section>
  );
}
