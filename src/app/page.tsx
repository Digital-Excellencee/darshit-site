import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CirclePlay,
  Globe2,
  MessageCircle,
  Phone,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

const featuredIn = [
  "International Growth",
  "Scaling Systems",
  "Coach Funnels",
  "Agency Revenue",
  "Lead Engine",
];

const metrics = [
  { value: "300+", label: "business owners guided" },
  { value: "5+", label: "years in sales and marketing" },
  { value: "ICA", label: "framework for global client flow" },
];

const challenges = [
  "Your offer works in India, but global buyers are not clearly understanding the value.",
  "You are relying on referrals, random DMs, or inconsistent outreach to get international clients.",
  "Your funnel, positioning, and sales process are not built for higher-ticket global conversion.",
];

const pillars = [
  {
    title: "Positioning That Travels",
    text: "Sharpen your message so overseas buyers instantly understand what you do, who you help, and why you are worth premium pricing.",
    icon: Globe2,
  },
  {
    title: "Funnels That Pre-Sell",
    text: "Build a simple client acquisition engine with strategic content, lead capture, automation, and a clean conversion path.",
    icon: Target,
  },
  {
    title: "Sales Without Pressure",
    text: "Close qualified leads through trust, clarity, and confident sales systems instead of cold calling or pushy chasing.",
    icon: TrendingUp,
  },
];

const offers = [
  {
    id: "01",
    title: "Coaching and Consulting",
    text: "Learn the full international client acquisition system with 1:1 guidance, scripts, feedback, and accountability.",
  },
  {
    id: "02",
    title: "Done-For-You Systems",
    text: "We build your funnel, ads, automations, and outreach setup end-to-end so you can stay focused on delivery.",
  },
];

const testimonials = [
  {
    name: "Aman Verma",
    role: "Business Coach",
    quote:
      "The biggest shift was clarity. Once my positioning and funnel were rebuilt, international conversations started feeling natural instead of forced.",
  },
  {
    name: "Nikita Sharma",
    role: "Agency Founder",
    quote:
      "The ICA approach helped us stop wasting time on low-intent leads. Our calls became sharper and our close rate improved fast.",
  },
  {
    name: "Rohit Singh",
    role: "Consultant",
    quote:
      "No cold calling, no random hustle. Just a system that makes the right clients trust you before the first call even happens.",
  },
];

const socials = [
  { label: "Instagram", href: "#", icon: Globe2 },
  { label: "LinkedIn", href: "#", icon: MessageCircle },
  { label: "YouTube", href: "#", icon: CirclePlay },
];

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <div className="max-w-2xl space-y-4">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300/80">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      <p className="text-base leading-7 text-white/65 sm:text-lg">{copy}</p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10">
        <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#0b0b0f] px-6 pb-10 pt-5 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_30px_120px_rgba(0,0,0,0.7)] sm:px-8 sm:pb-14 lg:px-12 lg:pt-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,176,59,0.18),transparent_28%),radial-gradient(circle_at_20%_20%,rgba(31,191,115,0.14),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_42%)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/35 to-transparent" />

          <header className="relative z-10 flex flex-col gap-4 border-b border-white/6 pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-lg font-semibold tracking-tight">Darshit Pandey</p>
              <p className="text-sm text-white/45">International Client Acquisition Coach</p>
            </div>

            <nav className="flex flex-wrap items-center gap-4 text-sm text-white/60">
              <Link href="#home" className="transition hover:text-white">Home</Link>
              <Link href="#about" className="transition hover:text-white">About Us</Link>
              <Link href="#services" className="transition hover:text-white">Services</Link>
              <Link href="#reviews" className="transition hover:text-white">Reviews</Link>
              <Link href="#contact" className="transition hover:text-white">Contact Us</Link>
            </nav>

            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-black transition duration-300 hover:bg-amber-300"
            >
              Book A Strategy Call
            </Link>
          </header>

          <div
            id="home"
            className="relative z-10 grid gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-16"
          >
            <div className="max-w-2xl space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/15 bg-amber-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-200">
                <Sparkles className="h-4 w-4" />
                International Client Acquisition Framework
              </div>

              <div className="space-y-6">
                <h1 className="max-w-3xl text-5xl font-semibold leading-none tracking-tight sm:text-6xl lg:text-7xl">
                  Scale Beyond India With A Global Client Acquisition System
                </h1>
                <p className="max-w-xl text-lg leading-8 text-white/70 sm:text-xl">
                  I help coaches, consultants, agencies, and service businesses attract premium international clients using the ICA Framework.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-4 text-sm font-semibold text-black transition duration-300 hover:translate-y-[-2px] hover:bg-amber-300"
                >
                  Book A Strategy Call Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#about"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/4 px-6 py-4 text-sm font-semibold text-white/90 transition duration-300 hover:border-white/25 hover:bg-white/8"
                >
                  <CirclePlay className="h-4 w-4" />
                  Know Your Coach
                </Link>
              </div>

              <div className="grid gap-4 pt-3 sm:grid-cols-3">
                {metrics.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 backdrop-blur-sm">
                    <p className="text-2xl font-semibold text-amber-300">{item.value}</p>
                    <p className="mt-1 text-sm leading-6 text-white/55">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex min-h-[520px] items-end justify-center">
              <div className="absolute inset-x-[12%] bottom-0 top-[12%] rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,189,89,0.14),rgba(255,255,255,0.02)_22%,rgba(8,8,8,0.9)_76%),radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_38%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_40px_100px_rgba(0,0,0,0.6)]" />
              <div className="absolute bottom-20 left-0 hidden w-52 rounded-3xl border border-white/8 bg-black/50 p-5 backdrop-blur-md sm:block float-card">
                <p className="text-xs uppercase tracking-[0.3em] text-white/35">Featured Now</p>
                <p className="mt-3 text-lg font-medium leading-7 text-white">Struggling to get clients outside India?</p>
                <p className="mt-2 text-sm leading-6 text-white/55">The issue is not your skill. It is your positioning, funnel, and acquisition system.</p>
              </div>
              <div className="absolute right-0 top-12 hidden w-48 rounded-3xl border border-emerald-400/15 bg-emerald-400/10 p-5 backdrop-blur-md lg:block float-card-delayed">
                <p className="text-sm font-medium text-emerald-200">ICA Framework</p>
                <p className="mt-2 text-3xl font-semibold text-white">Global</p>
                <p className="text-sm text-white/60">positioning + funnel + trust</p>
              </div>

              <div className="relative z-10 flex h-[480px] w-[320px] items-end justify-center rounded-[32px] border border-white/8 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.95),rgba(255,255,255,0.25)_18%,transparent_19%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01)),linear-gradient(180deg,#1a1b21_0%,#0d0e13_100%)] shadow-[0_35px_80px_rgba(0,0,0,0.55)]">
                <div className="absolute top-12 h-24 w-24 rounded-full bg-[radial-gradient(circle_at_50%_35%,#f3c9aa, #9a6649_72%)] shadow-[0_10px_30px_rgba(0,0,0,0.3)]" />
                <div className="absolute top-8 h-10 w-[6.5rem] rounded-full bg-[#17181f] blur-[1px]" />
                <div className="absolute top-[8.5rem] h-40 w-44 rounded-[48%_48%_30%_30%] bg-[linear-gradient(180deg,#11131a,#1a1c24)]" />
                <div className="absolute bottom-0 h-72 w-72 rounded-[44%_44%_8%_8%] bg-[linear-gradient(180deg,#13141a,#09090c)]" />
                <div className="absolute bottom-9 h-44 w-60 rounded-[28px] border border-white/6 bg-[linear-gradient(180deg,#181b22,#0d0f14)]" />
                <div className="absolute bottom-0 h-24 w-full rounded-b-[32px] bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.88))]" />
                <div className="absolute bottom-7 flex flex-col items-center text-center">
                  <p className="text-3xl font-semibold tracking-[0.18em] text-white/90">DP</p>
                  <p className="text-xs uppercase tracking-[0.35em] text-white/35">Darshit Pandey</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-white/6 py-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/35">Featured Presence</p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/35 sm:text-base">
              {featuredIn.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-12 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <SectionHeading
            eyebrow="Why Growth Stalls"
            title="Struggling To Get Clients Outside India?"
            copy="You have already mastered your craft and you deliver real results. The real bottleneck is building a system that makes the right international clients notice, trust, and buy from you consistently."
          />

          <div className="grid gap-4">
            {challenges.map((challenge, index) => (
              <div key={challenge} className="rounded-[26px] border border-white/8 bg-white/[0.03] p-6 transition duration-300 hover:border-amber-300/25 hover:bg-white/[0.05]">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-300/12 text-sm font-semibold text-amber-200">
                  0{index + 1}
                </div>
                <p className="text-base leading-7 text-white/72">{challenge}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="grid gap-8 rounded-[32px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] px-6 py-8 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-10">
          <div className="rounded-[28px] border border-white/8 bg-[radial-gradient(circle_at_top,rgba(31,191,115,0.16),transparent_36%),linear-gradient(180deg,#0f1116,#0a0b0f)] p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300/75">Know Your Coach</p>
            <div className="mt-8 rounded-[28px] border border-white/8 bg-black/30 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/8 bg-white/5 text-3xl font-semibold text-white/90">
                DP
              </div>
              <p className="mt-5 text-2xl font-semibold">Hi, I&apos;m Darshit</p>
              <p className="mt-3 text-base leading-7 text-white/65">
                International Client Acquisition Coach helping experts create authority-led systems that attract global buyers naturally.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <SectionHeading
              eyebrow="About Me"
              title="A Simpler Way To Win Premium Global Clients"
              copy="I have spent the last 5 years in marketing and sales helping more than 300 business owners grow without depending on cold calls or aggressive sales tactics. My work is focused on trust-first positioning, authority building, and systems that keep demand flowing."
            />
            <p className="max-w-3xl text-base leading-8 text-white/70 sm:text-lg">
              Business growth should not feel like a grind every single day. My mission is to help you build a client acquisition engine that brings the right people in with ease, so you can focus on serving clients and scaling with confidence.
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {pillars.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-[24px] border border-white/8 bg-white/[0.03] p-5">
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/6 text-amber-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-lg font-medium text-white">{title}</p>
                  <p className="mt-3 text-sm leading-6 text-white/60">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="py-20">
          <SectionHeading
            eyebrow="How We Can Help"
            title="Ready To Go Global?"
            copy="Whether you are a coach, consultant, or agency, we help you build a reliable international client acquisition engine that creates consistent conversations and revenue."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {offers.map((offer) => (
              <div key={offer.id} className="group rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-7 transition duration-300 hover:-translate-y-1 hover:border-amber-300/25 hover:shadow-[0_30px_70px_rgba(0,0,0,0.4)]">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-amber-300/85">{offer.id}</span>
                  <BadgeCheck className="h-5 w-5 text-emerald-300" />
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-tight text-white">{offer.title}</h3>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/65">{offer.text}</p>
                <div className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white/85 transition group-hover:text-amber-200">
                  See how we fix it
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-black transition duration-300 hover:translate-y-[-2px] hover:bg-amber-100"
            >
              Book A Strategy Call Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <section className="rounded-[34px] border border-emerald-400/10 bg-[radial-gradient(circle_at_top,rgba(14,165,96,0.24),transparent_26%),linear-gradient(180deg,#07160f,#08100d)] px-6 py-10 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-200">
                <MessageCircle className="h-4 w-4" />
                Watch Podcast
              </p>
              <h2 className="mt-6 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Listen, Learn, And Transform Your Client Acquisition Game
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-white/68 sm:text-lg">
                Value-driven insights on positioning, authority, funnels, and conversion so your business attracts global demand without chasing leads all day.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Stop Trying To Be Impressive",
                "Why Clarity Beats Hustle",
                "The Real Reason Offers Get Ignored",
                "Build Trust Before The Call",
              ].map((episode, index) => (
                <div key={episode} className={`${index === 0 ? "sm:col-span-2" : ""} rounded-[26px] border border-white/8 bg-black/25 p-5 backdrop-blur-sm`}>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/35">Episode {index + 1}</p>
                  <p className="mt-6 text-xl font-medium leading-8 text-white">{episode}</p>
                  <div className="mt-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-400 text-black shadow-[0_0_30px_rgba(32,201,124,0.35)]">
                    <CirclePlay className="h-5 w-5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-200">
              <BadgeCheck className="h-4 w-4" />
              Proven Results From Real Clients
            </p>
            <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              What Clients Are Saying
            </h2>
            <p className="mt-5 text-base leading-8 text-white/68 sm:text-lg">
              Real feedback from founders, consultants, and coaches who wanted a smarter path to international growth.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.name} className="rounded-[28px] border border-white/8 bg-white/[0.03] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
                <p className="text-base leading-8 text-white/70">&ldquo;{item.quote}&rdquo;</p>
                <div className="mt-8 border-t border-white/8 pt-5">
                  <p className="font-medium text-white">{item.name}</p>
                  <p className="text-sm text-white/45">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="rounded-[34px] border border-amber-300/12 bg-[radial-gradient(circle_at_top_right,rgba(255,176,59,0.18),transparent_26%),linear-gradient(180deg,#0c0c10,#09090c)] px-6 py-10 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300/80">Ready To Go Global</p>
              <h2 className="mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Let&apos;s Build Your International Client Acquisition Engine
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-white/68 sm:text-lg">
                Whether you want strategic coaching or a done-for-you funnel and growth system, this is your shortcut to consistent global visibility and premium client flow.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="mailto:hey@darshitpande.in"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-4 text-sm font-semibold text-black transition duration-300 hover:bg-amber-300"
                >
                  Book Strategy Call
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="tel:+919793733566"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/4 px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:border-white/20 hover:bg-white/8"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </Link>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/8 bg-black/30 p-6 backdrop-blur-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/40">Contact Details</p>
              <div className="mt-6 space-y-5 text-white/78">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-white/35">Phone Number</p>
                  <Link href="tel:+919793733566" className="mt-2 block text-lg font-medium text-white transition hover:text-amber-200">
                    +91 97937 33566
                  </Link>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-white/35">Email</p>
                  <Link href="mailto:hey@darshitpande.in" className="mt-2 block text-lg font-medium text-white transition hover:text-amber-200">
                    hey@darshitpande.in
                  </Link>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {socials.map(({ label, href, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-2 text-sm text-white/80 transition hover:border-white/20 hover:bg-white/8"
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer className="flex flex-col gap-5 py-10 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Darshit Pandey. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="#about" className="transition hover:text-white/80">About Us</Link>
            <Link href="#services" className="transition hover:text-white/80">Services</Link>
            <Link href="#reviews" className="transition hover:text-white/80">Reviews</Link>
            <Link href="#contact" className="transition hover:text-white/80">Contact Us</Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
