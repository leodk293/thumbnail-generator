import Link from "next/link";
import { ArrowLeft, LockKeyhole, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <div className="relative overflow-hidden bg-[linear-gradient(180deg,_#020617_0%,_#0f172a_55%,_#e2e8f0_100%)]">
      <div className="pointer-events-none absolute inset-x-0 top-8 mx-auto h-72 max-w-4xl rounded-full bg-cyan-400/12 blur-3xl" />

      <section className="mx-auto flex min-h-[calc(100vh-12rem)] w-full max-w-7xl items-center justify-center px-6 py-14 lg:px-8 lg:py-20">
        <div className="w-full max-w-xl rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-[0_28px_100px_rgba(2,6,23,0.5)] backdrop-blur-xl sm:p-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-200 transition hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Back to home
          </Link>

          <div className="mt-8 rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,_rgba(255,255,255,0.08),_rgba(15,23,42,0.55))] p-8">
            <div className="flex size-14 items-center justify-center rounded-3xl bg-cyan-300/15 text-cyan-200">
              <LockKeyhole className="size-7" />
            </div>
            <div className="mt-6 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/8 px-4 py-2 text-sm text-cyan-100">
                <Sparkles className="size-4" />
                Visual auth screen
              </span>
              <h1 className="text-4xl font-semibold tracking-[-0.05em] text-white">Sign in with Google</h1>
              <p className="text-base leading-8 text-slate-300">
                This page is part of the UI design pass only. It gives the header button a polished destination without
                adding real authentication yet.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <Button
                type="button"
                className="h-13 w-full rounded-full bg-white text-base font-semibold text-slate-950 hover:bg-cyan-100"
              >
                <span className="mr-2 inline-flex size-7 items-center justify-center rounded-full bg-slate-950 text-sm font-bold text-white">
                  G
                </span>
                Continue with Google
              </Button>
              <div className="rounded-[1.5rem] border border-white/10 bg-black/20 p-4 text-sm leading-7 text-slate-300">
                No auth logic is connected here. The button remains intentionally presentational.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
