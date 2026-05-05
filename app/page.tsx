import Link from "next/link";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AuthCTA } from "@/components/landing/auth-cta";

const eyebrow =
  "text-[11px] tracking-[0.22em] uppercase text-muted-foreground font-medium";
const sectionPad = "px-6 md:px-10 py-24 md:py-32";
const container = "mx-auto max-w-6xl";
const ruleColor = "border-foreground/10";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-rose/15 selection:text-foreground">
      <Header />
      <main>
        <Hero />
        <Mirror />
        <Turn />
        <HowItWorks />
        <WhatItIsFor />
        <WhatItIsNot />
        <Privacy />
        <SocialProof />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

/* ---------------- HEADER ---------------- */

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-foreground/5 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/icon.svg"
            alt=""
            width={20}
            height={20}
            className="opacity-90"
          />
          <span className="text-sm font-medium tracking-tight">SYR</span>
        </Link>
        <nav className="flex items-center gap-1.5">
          <Button asChild variant="ghost" size="sm" className="rounded-full">
            <Link href="#how-it-works">How it works</Link>
          </Button>
          <Button asChild variant="ghost" size="sm" className="rounded-full hidden sm:inline-flex">
            <Link href="#pricing">Pricing</Link>
          </Button>
          <Button asChild variant="ghost" size="sm" className="rounded-full">
            <a href="#get-started">Sign in</a>
          </Button>
          <AuthCTA size="sm" withArrow={false} label="Start free" />
        </nav>
      </div>
    </header>
  );
}

/* ---------------- 1 · HERO ---------------- */

function Hero() {
  return (
    <section className={`${sectionPad} pt-20 md:pt-28`}>
      <div className={container}>
        <div className="max-w-3xl">
          <p className={eyebrow}>Save Your Relationship</p>
          <h1 className="mt-8 text-4xl md:text-6xl lg:text-7xl font-medium tracking-[-0.03em] leading-[1.02] text-balance">
            The opposite of fighting faster.
            <br />
            <span className="text-foreground/60">
              Us against the problem. Not us against each other.
            </span>
          </h1>
          <p className="mt-10 max-w-2xl text-lg md:text-xl text-foreground/70 leading-relaxed text-pretty">
            SYR is an AI mediator that lives inside your couple&apos;s chat. It
            catches the moment a conversation starts to spiral — and helps both
            of you say what you actually mean, before someone says something
            they can&apos;t take back.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <AuthCTA label="Start free — no partner required" />
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="rounded-full text-foreground/70"
            >
              <Link href="#how-it-works">See how it works →</Link>
            </Button>
          </div>

          <p className="mt-6 text-sm text-foreground/50">
            Your partner doesn&apos;t have to download anything. You can start alone.
          </p>
        </div>

        <div className="mt-24 md:mt-32 flex flex-wrap items-center gap-x-10 gap-y-3 text-xs tracking-wide text-muted-foreground">
          <span>Built with couples therapists</span>
          <span className="h-1 w-1 rounded-full bg-foreground/20" />
          <span>Private by design</span>
          <span className="h-1 w-1 rounded-full bg-foreground/20" />
          <span>Free to start</span>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 2 · THE MIRROR ---------------- */

function Mirror() {
  return (
    <section className={`${sectionPad} border-t ${ruleColor}`}>
      <div className={container}>
        <p className={eyebrow}>The quiet part out loud</p>
        <h2 className="mt-8 text-3xl md:text-5xl font-medium tracking-[-0.025em] leading-[1.08] max-w-3xl text-balance">
          You can already script how this ends.
        </h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-x-16">
          <div className="md:col-span-7 space-y-6 text-lg text-foreground/75 leading-relaxed">
            <p>You bring it up — carefully, this time.</p>
            <p>They go quiet. Or defensive. Or both.</p>
            <p>
              You explain it again, in different words. They say{" "}
              <em className="text-foreground">
                &ldquo;of course you&apos;d make this about yourself.&rdquo;
              </em>{" "}
              You feel that familiar sentence land in your chest.
            </p>
            <p>
              By midnight you&apos;re texting things you&apos;ll regret tomorrow.
              By Tuesday, you&apos;re walking on eggshells. By next week,
              you&apos;re back here — same fight, different costume.
            </p>
            <p className="text-foreground">
              You&apos;re not crazy. You&apos;re not too sensitive. You&apos;re
              not &ldquo;starting things.&rdquo;
            </p>
            <p className="text-foreground">
              You&apos;re just two people who love each other and forgot how to
              land a sentence.
            </p>
          </div>

          <aside className="md:col-span-5 md:pl-8 md:border-l md:border-foreground/10">
            <figure className="md:sticky md:top-32">
              <blockquote className="text-2xl md:text-3xl font-medium tracking-[-0.02em] leading-snug text-foreground/90">
                &ldquo;I&apos;d better off just talk to my cat or a tree hole.&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm text-muted-foreground">
                — a woman on r/Marriage, talking about her husband
              </figcaption>
            </figure>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 3 · THE TURN ---------------- */

function Turn() {
  return (
    <section className={`${sectionPad} border-t ${ruleColor}`}>
      <div className={container}>
        <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.025em] leading-[1.08] max-w-3xl text-balance">
          Therapy is one hour a week.
          <br />
          <span className="text-foreground/55">You have the other 167.</span>
        </h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-x-16 gap-y-10">
          <div className="md:col-span-7 space-y-6 text-lg text-foreground/75 leading-relaxed">
            <p>
              The fights don&apos;t happen in the therapist&apos;s office. They
              happen at 11pm. In the car. Over text, while you&apos;re at work
              and they&apos;re three time zones away. The moment you actually
              need help is the moment no help is there.
            </p>
            <p className="text-foreground">That&apos;s the gap SYR fills.</p>
            <p>
              It&apos;s not a course. It&apos;s not a quiz. It&apos;s not a
              &ldquo;daily question&rdquo; you&apos;ll forget about by Thursday.
            </p>
            <p>
              It&apos;s a third voice in the room — quiet, neutral, never on
              either side — that catches the moment a conversation starts to
              break, and helps both of you find your way back.
            </p>
          </div>

          <div className="md:col-span-5 md:pl-8">
            <div className="relative aspect-[4/5] rounded-2xl bg-gradient-to-b from-foreground/[0.03] to-foreground/[0.06] border border-foreground/10 overflow-hidden">
              <div className="absolute inset-0 grid grid-rows-7">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div
                    key={i}
                    className="border-b border-foreground/5 last:border-b-0"
                  />
                ))}
              </div>
              <div className="absolute inset-x-0 top-[calc(100%/7*1+8px)] mx-6">
                <ChatBubble side="left">tell me when you&apos;re free to talk</ChatBubble>
              </div>
              <div className="absolute inset-x-0 top-[calc(100%/7*2+8px)] mx-6 flex justify-end">
                <ChatBubble side="right">later.</ChatBubble>
              </div>
              <div className="absolute inset-x-0 top-[calc(100%/7*3+12px)] mx-6">
                <MediatorPill>
                  Underneath: I want to be heard, not handled.
                </MediatorPill>
              </div>
              <div className="absolute inset-x-0 top-[calc(100%/7*5+8px)] mx-6">
                <ChatBubble side="left">i didn&apos;t mean it like that</ChatBubble>
              </div>
              <div className="absolute bottom-4 left-0 right-0 px-6 text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
                a third voice in the room
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChatBubble({
  side,
  children,
}: {
  side: "left" | "right";
  children: React.ReactNode;
}) {
  return (
    <div
      className={`max-w-[78%] rounded-2xl px-3.5 py-2 text-sm ${
        side === "left"
          ? "bg-foreground/[0.06] text-foreground/85"
          : "bg-foreground text-background ml-auto"
      }`}
    >
      {children}
    </div>
  );
}

function MediatorPill({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-start gap-2 rounded-xl border border-rose/25 bg-rose/[0.06] px-3 py-2 text-xs text-foreground/80">
      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-rose" />
      <span className="leading-snug">{children}</span>
    </div>
  );
}

/* ---------------- 4 · HOW IT WORKS ---------------- */

function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "You don't have to convince your partner first.",
      body:
        "Start alone. Use SYR's private space to untangle what you actually feel — and figure out what to say — before you bring it to them. When you're ready, invite them in. Most partners join after they see the difference in how you're showing up.",
    },
    {
      n: "02",
      title: "Your words stay your words.",
      body:
        "SYR never edits or sends messages for you. Your message goes through exactly as you typed it. The AI just adds a translation underneath — what the underlying feeling probably was. Your partner reads both: what you said, and what you meant.",
    },
    {
      n: "03",
      title: "When the conversation heats up, SYR slows it down.",
      body:
        "Rapid-fire messages. Short, sharp replies. The kind of pattern that ends in someone storming out of the room. SYR sees it before either of you do — and gives both of you space to breathe before the next message lands.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className={`${sectionPad} border-t ${ruleColor}`}
    >
      <div className={container}>
        <p className={eyebrow}>How it works</p>
        <h2 className="mt-8 text-3xl md:text-5xl font-medium tracking-[-0.025em] leading-[1.08] max-w-3xl text-balance">
          Three things change.
          <br />
          <span className="text-foreground/55">The rest stays the same.</span>
        </h2>

        <ol className="mt-20 space-y-0">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className={`grid grid-cols-1 md:grid-cols-12 gap-x-16 gap-y-4 py-10 ${
                i !== 0 ? `border-t ${ruleColor}` : ""
              }`}
            >
              <div className="md:col-span-3 flex items-baseline gap-4">
                <span className="font-mono text-sm text-muted-foreground">
                  {s.n}
                </span>
              </div>
              <div className="md:col-span-9">
                <h3 className="text-xl md:text-2xl font-medium tracking-[-0.015em] leading-snug">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-2xl text-base md:text-lg text-foreground/70 leading-relaxed">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className={`mt-16 pt-10 border-t ${ruleColor} flex flex-col sm:flex-row sm:items-center gap-4`}>
          <AuthCTA label="Try the private space — free" />
          <p className="text-sm text-foreground/55 max-w-md">
            Five minutes alone with SYR before your next hard conversation. No
            partner needed. No card required.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 5 · WHAT SYR IS FOR (BENTO) ---------------- */

function WhatItIsFor() {
  return (
    <section className={`${sectionPad} border-t ${ruleColor}`}>
      <div className={container}>
        <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.025em] leading-[1.08] max-w-3xl text-balance">
          SYR is built for the conversation
          <br />
          <span className="text-foreground/55">you&apos;ve been avoiding.</span>
        </h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-6 gap-3">
          <BentoCard
            className="md:col-span-4 md:row-span-1"
            tag="The text fight at midnight"
            forLine="when the whole relationship is happening on a screen."
            body="You sent a message four hours ago. You can see they read it. They liked an Instagram post twelve minutes after that. Still no reply. SYR sits inside the chat. When a message lands wrong, the translation underneath shows you what was actually meant — before you spiral, type something cruel, and hit send."
            accent
          />
          <BentoCard
            className="md:col-span-2"
            tag="The same fight, again"
            forLine="the conflict you've already had a hundred times."
            body="You both know how it goes. The trigger. The defensiveness. The silent treatment. SYR's guided sessions break the loop. Six structured stages. One person speaks, the other reflects back what they heard."
          />
          <BentoCard
            className="md:col-span-2"
            tag="When you can't even start"
            forLine="the moment you don't know how to bring it up."
            body="Some conversations are so loaded you can't find the first sentence. SYR's private space is a place to think out loud — to figure out what you actually feel, what you actually need, and how to say it without it landing as an attack."
          />
          <BentoCard
            className="md:col-span-4"
            tag="The slow drift"
            forLine="the relationship that doesn't fight — and doesn't talk either."
            body="You don't have problems. You have distance. You eat dinner. You're polite. You go to bed. Tuesday, Wednesday, Thursday. SYR's weekly appreciation prompts and bid-detection are designed for exactly this. Not for couples in crisis. For couples in quiet."
          />
        </div>
      </div>
    </section>
  );
}

function BentoCard({
  className = "",
  tag,
  forLine,
  body,
  accent = false,
}: {
  className?: string;
  tag: string;
  forLine: string;
  body: string;
  accent?: boolean;
}) {
  return (
    <article
      className={`group relative rounded-2xl border ${
        accent
          ? "border-foreground/15 bg-foreground/[0.025]"
          : "border-foreground/10 bg-background"
      } p-8 md:p-10 transition-colors hover:bg-foreground/[0.035] ${className}`}
    >
      {accent && (
        <span className="absolute right-8 top-8 h-1.5 w-1.5 rounded-full bg-rose" />
      )}
      <h3 className="text-xl md:text-2xl font-medium tracking-[-0.015em] leading-snug">
        {tag}
      </h3>
      <p className="mt-3 text-sm text-muted-foreground">
        <span className="text-foreground/80">For:</span> {forLine}
      </p>
      <p className="mt-6 text-base text-foreground/70 leading-relaxed">
        {body}
      </p>
    </article>
  );
}

/* ---------------- 6 · WHAT SYR IS NOT ---------------- */

function WhatItIsNot() {
  const items = [
    {
      lead: "SYR is not therapy.",
      body:
        "No diagnosis, no treatment, no replacement for a trained professional. If you're in crisis or in danger, SYR will say so and point you to someone who can actually help.",
    },
    {
      lead: "SYR is not a couples app you have to remember to open.",
      body: "It lives inside the chat you already use every day.",
    },
    {
      lead: "SYR is not a daily question you'll get bored of in two weeks.",
      body: "No content backlog. No quiz to argue about.",
    },
    {
      lead: "SYR will not pick a winner.",
      body:
        "Ever. The AI is built to be neutral. If you want a tool that takes your side, this isn't it.",
    },
    {
      lead: "SYR will not edit your words.",
      body:
        "What you type is what your partner reads. The AI adds context — never censorship.",
    },
    {
      lead: "SYR is not “AI girlfriend” software.",
      body:
        "It is the opposite of that. It exists to bring you closer to the human you already love.",
    },
  ];

  return (
    <section className={`${sectionPad} border-t ${ruleColor}`}>
      <div className={container}>
        <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.025em] leading-[1.08] max-w-3xl text-balance">
          A short list of things
          <br />
          <span className="text-foreground/55">SYR is not.</span>
        </h2>

        <ul className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-16">
          {items.map((it, i) => (
            <li
              key={i}
              className={`py-8 border-t ${ruleColor} ${i < 2 ? "md:border-t" : ""}`}
            >
              <p className="text-lg font-medium tracking-[-0.01em]">{it.lead}</p>
              <p className="mt-3 text-base text-foreground/65 leading-relaxed max-w-md">
                {it.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- 7 · PRIVACY ---------------- */

function Privacy() {
  return (
    <section className={`${sectionPad} border-t ${ruleColor}`}>
      <div className={container}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-16 gap-y-10">
          <div className="md:col-span-7">
            <p className={eyebrow}>The privacy promise</p>
            <h2 className="mt-8 text-3xl md:text-5xl font-medium tracking-[-0.025em] leading-[1.08] text-balance">
              What you say in private
              <br />
              <span className="text-foreground/55">stays private. Full stop.</span>
            </h2>
          </div>
          <div className="md:col-span-5 space-y-6 text-base md:text-lg text-foreground/70 leading-relaxed">
            <p>
              SYR has a private space — just you and the AI. Your partner can
              never see it. Not in the app. Not by accident. Not if they ask.
              Not if a feature changes. The architecture itself prevents it.
            </p>
            <p>
              Your couple chat is encrypted in transit. We don&apos;t sell your
              data. We don&apos;t train models on your conversations. You can
              delete everything, anytime, in one tap.
            </p>
            <p>
              <Link
                href="#"
                className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground/80"
              >
                Read the privacy notes →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 8 · SOCIAL PROOF ---------------- */

function SocialProof() {
  const quotes = [
    "I'm utterly alone in a house full of people.",
    "I just can't keep my feelings bottled for very long, so every time it comes to the top we have this fight. The same fight. Every time.",
    "I'd like to have a civil conversation with him about it, but I'm afraid it will turn into an argument and get pinned on me.",
    "I can't afford therapy.",
    "I just want it to end differently.",
  ];

  return (
    <section className={`${sectionPad} border-t ${ruleColor}`}>
      <div className={container}>
        <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.025em] leading-[1.08] max-w-3xl text-balance">
          We didn&apos;t make this up.
        </h2>

        <p className="mt-10 max-w-2xl text-lg text-foreground/70 leading-relaxed">
          Before we wrote a single line of code, we read 225+ real conversations
          between couples in pain. Reddit. Forums. Old TalkAboutMarriage threads
          from 2011 that still get replies today. Every feature in SYR exists
          because someone, somewhere, posted at 2am about exactly this moment.
        </p>

        <p className="mt-12 text-sm text-muted-foreground">
          A few of the things we read:
        </p>

        <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {quotes.map((q, i) => (
            <li
              key={i}
              className={`py-8 border-t ${ruleColor} ${i < 2 ? "md:border-t" : ""}`}
            >
              <blockquote className="text-xl md:text-2xl font-medium tracking-[-0.015em] leading-snug text-foreground/85">
                &ldquo;{q}&rdquo;
              </blockquote>
            </li>
          ))}
        </ul>

        <Separator className="my-12" />

        <p className="max-w-2xl text-base text-foreground/75 leading-relaxed">
          If any of these were yours, they could have been. SYR is for you.
        </p>
        <p className="mt-6 max-w-2xl text-sm text-muted-foreground leading-relaxed">
          Built with input from licensed couples therapists. Reviewed for
          safety. Designed to know when to step back and refer you to a real
          human.
        </p>
      </div>
    </section>
  );
}

/* ---------------- 9 · PRICING ---------------- */

function Pricing() {
  return (
    <section id="pricing" className={`${sectionPad} border-t ${ruleColor}`}>
      <div className={container}>
        <p className={eyebrow}>Pricing</p>
        <h2 className="mt-8 text-3xl md:text-5xl font-medium tracking-[-0.025em] leading-[1.08] max-w-3xl text-balance">
          Less than one therapy session a month.
          <br />
          <span className="text-foreground/55">
            Available the other 167 hours of the week.
          </span>
        </h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-px bg-foreground/10 rounded-2xl overflow-hidden border border-foreground/10">
          <PriceTier
            name="Free"
            price="$0"
            period="forever"
            tagline="For couples who just want to start talking again."
            features={[
              "Couple chat (real-time, both partners)",
              "Private space — just you and the AI",
              "Unlimited text messages, attachments",
            ]}
            cta={<AuthCTA size="default" label="Start free" className="w-full justify-center" />}
          />
          <PriceTier
            name="Relation Pro"
            price="$9.99"
            period="/month · billed yearly · 7-day free trial"
            tagline="For couples who want the AI in the room."
            features={[
              "Everything in Free",
              "AI mediator inside the couple chat — translates messages so your partner reads what you meant",
              "Emotion translation — softer rewordings, suggested before you hit send",
              "Guided conflict-resolution sessions — six stages, ends with a real agreement",
              "Private AI conversations — process before you speak",
            ]}
            cta={<AuthCTA size="default" label="Start 7-day free trial" className="w-full justify-center" />}
            featured
          />
          <PriceTier
            name="Relation Max"
            price="$20"
            period="/month · billed yearly · 7-day free trial"
            tagline="For couples doing the deeper work."
            features={[
              "Everything in Pro",
              "Voice messaging — so tone comes back into the conversation",
              "AI-mediated voice calls — turn-taking enforced, escalation caught live",
              "Weekly appreciation sessions — the small habit that compound-interests into a relationship",
            ]}
            cta={<AuthCTA size="default" label="Start 7-day free trial" className="w-full justify-center" />}
          />
        </div>

        <p className="mt-10 max-w-2xl text-sm text-muted-foreground leading-relaxed">
          You can pause your subscription anytime. We don&apos;t bury the cancel
          button. If SYR isn&apos;t the thing that helps — we&apos;d rather you
          leave easily than stay angrily.
        </p>
      </div>
    </section>
  );
}

function PriceTier({
  name,
  price,
  period,
  tagline,
  features,
  cta,
  featured = false,
}: {
  name: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  cta: React.ReactNode;
  featured?: boolean;
}) {
  return (
    <div
      className={`flex flex-col bg-background p-8 md:p-10 ${featured ? "relative" : ""}`}
    >
      {featured && (
        <span className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-rose/10 px-2.5 py-1 text-[10px] tracking-[0.18em] uppercase text-rose">
          <span className="h-1 w-1 rounded-full bg-rose" /> Most chosen
        </span>
      )}
      <h3 className="text-sm font-medium tracking-[-0.01em]">{name}</h3>
      <div className="mt-6 flex items-baseline gap-2">
        <span className="text-4xl font-medium tracking-[-0.03em]">{price}</span>
        <span className="text-xs text-muted-foreground">{period}</span>
      </div>
      <p className="mt-3 text-sm text-foreground/65 italic">{tagline}</p>
      <ul className="mt-8 space-y-3 text-sm text-foreground/75 leading-relaxed">
        {features.map((f, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-2 h-px w-3 shrink-0 bg-foreground/30" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div className="mt-10 pt-6 border-t border-foreground/10">{cta}</div>
      {name === "Relation Pro" && (
        <p className="mt-3 text-[11px] text-muted-foreground">
          Cancel anytime. We don&apos;t dark-pattern.
        </p>
      )}
    </div>
  );
}

/* ---------------- 10 · FAQ ---------------- */

function FAQ() {
  const faqs = [
    {
      q: "What if my partner won't use it?",
      a: "You can use SYR alone. The private space is yours — your partner doesn't see it and doesn't need an account for you to start. Many users tell us their partner joined a few weeks later, after noticing they were communicating differently. You can't force someone to change. But you can change yourself, and let curiosity do the rest.",
    },
    {
      q: "Is this therapy?",
      a: "No. SYR is a communication tool. We help you talk. We don't diagnose, treat, or replace a licensed professional. If something serious surfaces — abuse, crisis, a mental-health emergency — SYR will tell you so directly and point you to real help.",
    },
    {
      q: "Will the AI take sides?",
      a: "No. The mediator is built on a hard rule of neutrality. It will never assign blame, declare a winner, or recommend separation. If you want a tool that confirms you were right — this is the wrong product.",
    },
    {
      q: "Does my partner see what I say in the private space?",
      a: "Never. The private channel is scoped to your account at the database level. There is no UI, no setting, no edge case where your partner can read it. Even if they ask SYR's AI directly in the couple chat, the AI cannot access it.",
    },
    {
      q: "What if we've already tried therapy and it didn't work?",
      a: "A lot of our users say exactly that. SYR isn't trying to replace what therapy does. It's trying to fill the time when therapy isn't there — the random Tuesday at 11pm when the fight actually happens. Some couples use SYR alongside their therapist. Some come to SYR after giving up on therapy entirely. Both work.",
    },
    {
      q: "Is it safe to use AI for something this personal?",
      a: "Honest answer: that's the right question to ask. Your conversations are encrypted in transit and at rest. We don't sell your data. We don't train on your messages. The AI is configured to never fabricate quotes from your partner, never push you toward a verdict, and to step back the moment something serious surfaces. If you ever want to leave, you can delete everything in one tap.",
    },
    {
      q: "How is this different from ChatGPT?",
      a: "ChatGPT gives you generic advice when you describe a fight to it. SYR sits inside the actual conversation between you and your partner — translating in real time, catching escalation, structuring guided sessions. ChatGPT is a search engine for feelings. SYR is a mediator in the room.",
    },
    {
      q: "What does SYR stand for?",
      a: "Save Your Relationship. We named it that on purpose. We didn't want a clever, abstract name. We wanted the name to do the same job the product does: name the thing out loud.",
    },
  ];

  return (
    <section className={`${sectionPad} border-t ${ruleColor}`}>
      <div className={container}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-16 gap-y-10">
          <div className="md:col-span-4">
            <p className={eyebrow}>FAQ</p>
            <h2 className="mt-8 text-3xl md:text-4xl font-medium tracking-[-0.025em] leading-[1.1] text-balance">
              Things people ask, before they sign up.
            </h2>
          </div>
          <div className="md:col-span-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-foreground/10"
                >
                  <AccordionTrigger className="text-left text-base md:text-lg font-medium tracking-[-0.01em] py-6 hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-foreground/70 leading-relaxed pb-6 max-w-2xl">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 11 · FINAL CTA ---------------- */

function FinalCTA() {
  return (
    <section className={`${sectionPad} border-t ${ruleColor}`}>
      <div className={`${container} text-center`}>
        <h2 className="mx-auto max-w-3xl text-4xl md:text-6xl font-medium tracking-[-0.03em] leading-[1.04] text-balance">
          Us against the problem.
          <br />
          <span className="text-foreground/55">Not us against each other.</span>
        </h2>

        <p className="mx-auto mt-10 max-w-xl text-lg text-foreground/70 leading-relaxed">
          Five minutes. No partner required. No card required.
        </p>
        <p className="mx-auto mt-6 max-w-xl text-base text-foreground/65 leading-relaxed">
          Open the private space. Type the thing you&apos;ve been holding in.
          See what comes back.
        </p>
        <p className="mx-auto mt-6 max-w-xl text-base text-foreground/65 leading-relaxed">
          If it&apos;s not the thing you needed, close the tab. We won&apos;t
          email you. We won&apos;t follow you around the internet. You&apos;ll
          have lost five minutes.
        </p>
        <p className="mx-auto mt-6 max-w-xl text-base text-foreground leading-relaxed">
          If it is — you&apos;ll know.
        </p>

        <div className="mt-12 flex justify-center">
          <AuthCTA label="Start free" />
        </div>

        <p className="mx-auto mt-10 max-w-md text-sm text-muted-foreground italic">
          A small project, built carefully, for people who still believe their
          relationship is worth one more honest conversation.
        </p>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */

function Footer() {
  return (
    <footer className={`border-t ${ruleColor}`}>
      <div className={`${container} px-6 md:px-10 py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6`}>
        <div className="flex items-center gap-2.5">
          <Image src="/icon.svg" alt="" width={18} height={18} className="opacity-80" />
          <span className="text-sm font-medium tracking-tight">SYR</span>
          <span className="text-sm text-muted-foreground">
            · Save Your Relationship
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link href="#" className="hover:text-foreground">Privacy</Link>
          <Link href="#" className="hover:text-foreground">Terms</Link>
          <Link href="#pricing" className="hover:text-foreground">Pricing</Link>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
