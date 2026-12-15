import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRightIcon } from '@/components/Icons';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] text-[#09090b]">
      <Navbar />
      <main id="main-content" className="flex-1 pt-16 flex items-center">
        <div className="ks-container py-20">
          <div className="max-w-xl space-y-5">
            <span className="font-mono text-xs font-semibold text-[#2563eb]">404 · Not found</span>
            <h1 className="font-heading text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#09090b]">
              That page does not exist.
            </h1>
            <p className="text-base leading-relaxed text-[#52525b]">
              The route you requested could not be found. Jump back to the homepage, inspect Beru documentation, or browse the 223+ C++ recipes in beru_index.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/" className="ks-btn-primary">
                <span>Go to homepage</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/docs/beru" className="ks-btn-secondary">
                <span>Read The Beru Book</span>
              </Link>
              <Link href="/products/beru-index" className="ks-btn-secondary">
                <span>Browse 223 recipes</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
