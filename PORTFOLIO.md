# Aura · Minimal

## Inspiration
Aura discipline applied to the Minimal style code — monochrome neutral with rose used as a single restrained accent (a 1.5px dot, a quiet pill, a featured-tier badge). The reference points are typography-led editorial sites and the most disciplined Linear / Vercel marketing pages: no gradients, no hero illustrations, no decorative icons. The premise: SYR is a serious product about a serious decision, so the page should read like a piece of writing, not a landing page.

## Design choices
- Single typeface: Geist throughout. No serif companion, no display font.
- Editorial type scale: 11px tracked eyebrows → 17px body → 32–72px medium-weight headlines with -0.025em tracking.
- Two-tone headline pattern: `foreground` for the emphasized clause, `foreground/55` for the contextual clause. Color emphasis replaced with opacity emphasis.
- Section rhythm: `py-24/32` with hairline `border-foreground/10` rules between every section.
- Bento (S5): 6-col grid with 4-2 / 2-4 alternating spans. Cards are flat with a 1px border and a near-invisible hover lift.
- Rose used three times on the entire page — a 1.5px accent dot, one pill, one featured-tier badge.
- Auth-aware CTA via `useAuthState` → `/dashboard` (or `/onboarding` if no org) for signed-in, `/sign-up` otherwise.
- Pure tokens: `--background`, `--foreground/*`, `--muted-foreground`, `--rose`. Dark mode inherits.

## What works
- The two-tone headline pattern is the strongest single idea in the bake-off — it gives emphasis without color noise.
- Hairline section dividers create a strong editorial cadence — the page reads as one document.
- Rose-as-restraint actually makes the rose feel valuable when it appears.
- Bento grid with 4-2 / 2-4 alternation creates rhythm without trickery.

## What doesn't
- Too austere for the actual audience — couples on the edge of a hard conversation need warmth, not editorial cool.
- The minimal accent budget makes the page hard to skim — without color anchors, the eye doesn't know where to rest.
- Privacy and Final CTA sections under-perform without warmth.

## Verdict in the bake-off
Round 4 tie with aura-W. Kept for direct comparison rather than as a ship candidate. The two-tone headline pattern, the hairline section rule, and the bento alternation are pattern-donors into the shipped page even though the overall mood loses to the warm variants. Useful as a reference for how restrained the typography system could be if we ever rebuilt for a B2B audience.
