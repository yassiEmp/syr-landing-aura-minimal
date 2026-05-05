# landing-aura-M — design notes

**Direction.** Aura discipline applied: monochrome neutral with rose used as a single restrained accent (a 1.5px dot, a quiet pill, a featured-tier badge). No gradients, no hero illustrations, no decorative icons. The product is a serious one — a couple deciding whether to keep going — so the page reads like a piece of writing, not a landing page.

**Type & rhythm.** Single Geist family. Editorial scale: 11px tracked eyebrows → 17px body → 32–72px medium-weight headlines with -0.025em tracking. Two-tone headlines (foreground / foreground/55) replace color emphasis. Section rhythm = py-24/32 with hairline `border-foreground/10` rules between every section.

**Bento.** Section 5 uses a 6-col grid with 4-2 / 2-4 alternating spans for visual cadence without trickery. Cards are flat with a 1px border and a near-invisible hover lift.

**Auth-aware CTA.** `<AuthCTA/>` reads `useAuthState()` and routes signed-in users to `/dashboard` (or `/onboarding` if no org). Signed-out → `/sign-up`.

**Tokens only.** Pure use of `--background`, `--foreground/*`, `--muted-foreground`, `--rose`. Dark mode inherits via CSS variables — verified against the existing `.dark` block. `pnpm build` passes.
