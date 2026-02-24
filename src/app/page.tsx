const CHECKOUT_URL = "https://whop.com/abc10843/ai-viral-to-client-enginetm-66/";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <div className="text-sm font-semibold tracking-tight">AffluentSide Labs</div>
        <a
          href={CHECKOUT_URL}
          className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
        >
          Get instant access
        </a>
      </header>

      <main className="mx-auto w-full max-w-5xl px-6 pb-16">
        <section className="grid gap-8 rounded-3xl border border-zinc-200 bg-white p-8 md:grid-cols-2 md:gap-10 md:p-12">
          <div className="space-y-6">
            <p className="inline-flex w-fit items-center rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700">
              For founders, agency owners & builders
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              AI Viral → Client Engine
              <span className="block text-zinc-500">
                Turn content into leads, fast (without guessing what to post)
              </span>
            </h1>
            <p className="text-lg leading-8 text-zinc-600">
              A plug-and-play system: hooks, scripts, CTAs, and a conversion flow designed to turn your
              daily posts into booked calls.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={CHECKOUT_URL}
                className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-semibold text-white hover:bg-zinc-800"
              >
                Buy now — $29.98
              </a>
              <a
                href="#whats-inside"
                className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
              >
                See what you get
              </a>
            </div>

            <p className="text-xs text-zinc-500">
              Checkout & delivery handled by Whop. Instant access after purchase.
            </p>
          </div>

          <div className="rounded-2xl bg-zinc-900 p-6 text-white md:p-8">
            <div className="space-y-4">
              <h2 className="text-sm font-semibold tracking-tight text-zinc-200">What this replaces</h2>
              <ul className="space-y-3 text-sm leading-6 text-zinc-200">
                <li>
                  <span className="font-semibold text-white">❌</span> Random posting & hoping
                </li>
                <li>
                  <span className="font-semibold text-white">❌</span> Writer’s block
                </li>
                <li>
                  <span className="font-semibold text-white">❌</span> “Likes but no clients”
                </li>
              </ul>

              <div className="mt-6 space-y-3 rounded-2xl bg-white/5 p-4">
                <div className="text-xs font-semibold text-zinc-300">Outcome</div>
                <div className="text-lg font-semibold">
                  Clear daily posting plan → stronger inbound → more booked calls
                </div>
                <div className="text-xs text-zinc-300">
                  Works best if you can post 1x/day for 14 days.
                </div>
              </div>

              <a
                href={CHECKOUT_URL}
                className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
              >
                Get access
              </a>
            </div>
          </div>
        </section>

        <section id="whats-inside" className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-zinc-200 bg-white p-6">
            <h3 className="text-base font-semibold">The Hook Library</h3>
            <p className="mt-2 text-sm leading-7 text-zinc-600">
              High-performing hook templates you can adapt in minutes for your niche.
            </p>
          </div>
          <div className="rounded-3xl border border-zinc-200 bg-white p-6">
            <h3 className="text-base font-semibold">The Post Engine</h3>
            <p className="mt-2 text-sm leading-7 text-zinc-600">
              Simple formats for daily posts (story, proof, teardown, playbook) that consistently convert.
            </p>
          </div>
          <div className="rounded-3xl border border-zinc-200 bg-white p-6">
            <h3 className="text-base font-semibold">The Client Funnel</h3>
            <p className="mt-2 text-sm leading-7 text-zinc-600">
              CTAs + DM flow + booking script so attention turns into paying calls.
            </p>
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-zinc-200 bg-white p-8 md:p-10">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Who it’s for</h2>
              <ul className="mt-4 space-y-2 text-sm leading-7 text-zinc-600">
                <li>• Agency owners who want inbound without ads</li>
                <li>• Founders building in public</li>
                <li>• Freelancers turning expertise into leads</li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">What you’ll do next</h2>
              <ol className="mt-4 space-y-2 text-sm leading-7 text-zinc-600">
                <li>1) Pick a niche + offer angle</li>
                <li>2) Post 1x/day using the engine</li>
                <li>3) Use the DM flow to book calls</li>
              </ol>
            </div>
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-zinc-200 bg-white p-8 md:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <div className="text-sm font-semibold">Is this a course?</div>
              <div className="mt-2 text-sm leading-7 text-zinc-600">
                No. It’s a system + templates you can apply today.
              </div>
            </div>
            <div>
              <div className="text-sm font-semibold">Will this work for my niche?</div>
              <div className="mt-2 text-sm leading-7 text-zinc-600">
                Yes if you can explain a result you get for people. The hooks + formats are adaptable.
              </div>
            </div>
            <div>
              <div className="text-sm font-semibold">How do I get access?</div>
              <div className="mt-2 text-sm leading-7 text-zinc-600">
                Purchase via Whop, then follow the delivery instructions on the confirmation page.
              </div>
            </div>
            <div>
              <div className="text-sm font-semibold">Refunds?</div>
              <div className="mt-2 text-sm leading-7 text-zinc-600">
                Managed by Whop according to your product settings.
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-zinc-50 p-6 sm:flex-row sm:items-center">
            <div>
              <div className="text-sm font-semibold">Ready?</div>
              <div className="mt-1 text-sm text-zinc-600">Instant access. Start posting today.</div>
            </div>
            <a
              href={CHECKOUT_URL}
              className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-semibold text-white hover:bg-zinc-800"
            >
              Buy now — $29.98
            </a>
          </div>
        </section>

        <footer className="mt-10 pb-10 text-xs text-zinc-500">
          © {new Date().getFullYear()} AffluentSide Labs. Not affiliated with X/Twitter or Whop.
        </footer>
      </main>
    </div>
  );
}
