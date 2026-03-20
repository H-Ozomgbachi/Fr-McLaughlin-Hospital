import { Gift, Baby, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@fmh/ui';

export function PromoBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-secondary-500 via-secondary-600 to-secondary-500">
      {/* Decorative elements */}
      <div className="absolute -left-10 top-1/2 -translate-y-1/2 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -right-10 top-1/2 -translate-y-1/2 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

      <div className="container-main relative py-8 md:py-10">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <Sparkles className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                Special Offers Available Now
              </h2>
              <p className="mt-1 text-sm text-white/90 md:text-base">
                Take advantage of our current promotions for quality healthcare at reduced costs.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <div className="flex items-center gap-3 rounded-xl bg-white/15 px-5 py-3 backdrop-blur-sm">
              <Gift className="h-5 w-5 shrink-0 text-white" />
              <div className="text-left">
                <p className="text-sm font-bold text-white">30% OFF</p>
                <p className="text-xs text-white/80">All Surgeries</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-white/15 px-5 py-3 backdrop-blur-sm">
              <Baby className="h-5 w-5 shrink-0 text-white" />
              <div className="text-left">
                <p className="text-sm font-bold text-white">FREE</p>
                <p className="text-xs text-white/80">Card &amp; Registration for Pregnant Women</p>
              </div>
            </div>
          </div>

          <Link href="/contact" className="shrink-0">
            <Button
              variant="outline"
              className="border-2 border-white bg-white text-secondary-700 hover:bg-white/90 font-semibold shadow-lg"
            >
              Learn More
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
