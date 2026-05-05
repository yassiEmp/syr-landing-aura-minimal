# Aura · Minimal — SYR Landing-Page Bake-Off Finalist

**Round 4 tie.** Typography-led, minimal/premium aesthetic.

## About

This is a standalone portfolio export of the **Aura · Minimal** landing page from the SYR (Save Your Relationship) bake-off — a design sprint that ran multiple visual directions in parallel and compared them head-to-head.

Aura · Minimal tied with Aura · Warm in Round 4. It was kept as a direct reference rather than the ship candidate — its restraint is more suited to a B2B audience than the couples-in-conflict demographic SYR targets.

## Design brief

- Single typeface: Geist throughout — no serif companion, no display font
- Two-tone headline pattern: `foreground` for the emphasized clause, `foreground/55` for the contextual clause
- Section rhythm: `py-24/32` with hairline `border-foreground/10` rules between every section
- Rose used exactly three times on the entire page — a 1.5px accent dot, one mediator pill, one featured-tier badge
- Bento grid (6-col, 4-2 / 2-4 alternating spans) for the use-case section
- No gradients, no hero illustrations, no decorative icons — reads like a piece of editorial writing

## What works

- The two-tone opacity headline pattern is the strongest single design idea in the sprint
- Hairline section dividers create strong editorial cadence across the full scroll
- Rose-as-restraint makes the accent feel genuinely valuable when it appears

## What the bake-off surfaced

Too austere for the actual audience. Couples navigating hard conversations need warmth. The typography system and section rules became pattern-donors into the shipped page even though the overall mood lost to the warm variants.

## Stack

- Next.js 16 (App Router)
- Tailwind CSS v4
- shadcn/ui (Radix primitives)
- Geist font

## Run locally

```bash
pnpm install
pnpm dev
```

## See also

- [PORTFOLIO.md](./PORTFOLIO.md) — detailed design rationale and bake-off verdict
