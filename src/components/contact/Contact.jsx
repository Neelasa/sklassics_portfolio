import { Mail, Phone } from 'lucide-react';
import { siteConfig } from '../../config';
import MagneticButton from '../ui/MagneticButton';
import Reveal from '../ui/Reveal';

function ContactRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] px-3 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] min-[380px]:px-4 sm:gap-4 sm:px-5 sm:py-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-400/20 via-violet-500/20 to-pink-400/15 text-cyan-100 sm:h-11 sm:w-11">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-mist/38">
          {label}
        </p>
        <p className="mt-1 break-words font-display text-[0.95rem] font-medium tracking-[-0.01em] text-mist/90 sm:text-[1.05rem]">
          {value}
        </p>
      </div>
    </div>
  );
}

/**
 * Closing call-to-action: one large glass panel with placeholder email/phone
 * details and two magnetic, rippling buttons (mailto + tel).
 */
export default function Contact() {
  return (
    <section id="contact" className="relative px-5 pb-24 pt-20 sm:px-8 sm:pb-28 sm:pt-24 lg:pb-32">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal y={36} amount={0.15}>
          <div className="contact-panel glass-panel relative overflow-hidden rounded-[2.25rem] px-5 py-9 min-[380px]:px-6 sm:rounded-[3rem] sm:px-10 sm:py-14 lg:px-16 lg:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-28 h-[24rem] w-[24rem] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(244,114,182,0.3) 0%, rgba(124,58,237,0.22) 40%, transparent 70%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-24 h-[24rem] w-[24rem] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(34,211,238,0.26) 0%, rgba(52,211,153,0.1) 42%, transparent 70%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />

            <div className="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-16">
              <div>
                <p className="eyebrow">Contact</p>
                <h2 className="mt-5 text-balance font-display text-[clamp(2.5rem,11vw,3.6rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-mist sm:text-[clamp(3rem,6vw,4.7rem)] lg:text-[clamp(3.5rem,5.2vw,5rem)]">
                  Have an idea?
                  <br />
                  <span className="text-gradient-aurora">Let&apos;s build it.</span>
                </h2>
                <p className="mt-6 max-w-md text-[0.975rem] leading-relaxed text-mist/62 sm:text-base">
                  Tell us what you&apos;re working on. We&apos;d love to hear about it.
                </p>
              </div>

              <div className="min-w-0">
                <div className="space-y-3">
                  <ContactRow
                    icon={<Mail aria-hidden="true" size={19} strokeWidth={1.9} />}
                    label="Email"
                    value={siteConfig.email}
                  />
                  <ContactRow
                    icon={<Phone aria-hidden="true" size={19} strokeWidth={1.9} />}
                    label="Phone"
                    value={siteConfig.phoneDisplay}
                  />
                </div>

                <div className="mt-6 flex flex-col items-stretch gap-3 min-[500px]:flex-row min-[500px]:flex-wrap min-[500px]:items-center sm:gap-4">
                  <MagneticButton
                    href={`mailto:${siteConfig.email}`}
                    variant="primary"
                    size="lg"
                    className="w-full min-[500px]:w-auto"
                    buttonClassName="w-full min-[500px]:w-auto"
                    leftIcon={<Mail aria-hidden="true" size={18} strokeWidth={2} />}
                  >
                    Email us
                  </MagneticButton>

                  <MagneticButton
                    href={`tel:${siteConfig.phoneHref}`}
                    variant="secondary"
                    size="lg"
                    className="w-full min-[500px]:w-auto"
                    buttonClassName="w-full min-[500px]:w-auto"
                    leftIcon={<Phone aria-hidden="true" size={18} strokeWidth={2} />}
                  >
                    Call us
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
