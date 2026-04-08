import Link from "next/link";
import { ArrowLeft, ImagePlus, Sparkles, Upload, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CreatePage() {
  return (
    <div className="relative overflow-hidden bg-[linear-gradient(180deg,_#020617_0%,_#0f172a_48%,_#eff6ff_100%)]">
      <div className="pointer-events-none absolute inset-x-0 top-10 mx-auto h-72 max-w-5xl rounded-full bg-cyan-400/10 blur-3xl" />

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-14 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-cyan-200 transition hover:text-white"
            >
              <ArrowLeft className="size-4" />
              Back to home
            </Link>
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/8 px-4 py-2 text-sm text-cyan-100 backdrop-blur">
                <Sparkles className="size-4" />
                Design-only creation flow
              </span>
              <h1 className="text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
                Upload your image and shape the thumbnail prompt.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                This page is intentionally focused on appearance only: a polished form layout, clear sections, and no generation
                feature wired in yet.
              </p>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/6 p-5 text-sm text-slate-200 backdrop-blur">
            <p className="font-semibold text-white">Canvas preset</p>
            <p className="mt-2 text-slate-300">YouTube thumbnail</p>
            <p className="mt-1 text-slate-400">1280 x 720 preview layout</p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-6 shadow-[0_24px_90px_rgba(2,6,23,0.4)] backdrop-blur-xl">
            <div className="rounded-[1.75rem] border border-dashed border-cyan-300/30 bg-[linear-gradient(180deg,_rgba(34,211,238,0.08),_rgba(15,23,42,0.5))] p-6">
              <div className="flex min-h-[24rem] flex-col items-center justify-center rounded-[1.5rem] border border-white/10 bg-slate-900/70 px-6 text-center">
                <div className="mb-5 flex size-18 items-center justify-center rounded-3xl bg-cyan-300/15 text-cyan-200">
                  <ImagePlus className="size-8" />
                </div>
                <h2 className="text-2xl font-semibold tracking-[-0.04em] text-white">Drop your source image here</h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
                  A visual placeholder for the upload area. Keep it as a clean presentation block until you decide to connect the
                  actual uploader.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-8 h-11 rounded-full border-white/15 bg-white/5 px-5 text-white hover:bg-white/10 hover:text-white"
                >
                  <Upload className="size-4" />
                  Select image
                </Button>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white/88 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.12)]">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold tracking-[0.22em] text-sky-700 uppercase">Creative brief</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-slate-950">Thumbnail prompt form</h2>
              </div>
              <div className="flex size-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                <WandSparkles className="size-6" />
              </div>
            </div>

            <form className="space-y-6">
              <label className="block space-y-3">
                <span className="text-sm font-medium text-slate-700">Thumbnail title</span>
                <input
                  type="text"
                  placeholder="I tested 10 thumbnail styles in one week"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-sky-400"
                />
              </label>

              <label className="block space-y-3">
                <span className="text-sm font-medium text-slate-700">Prompt</span>
                <textarea
                  rows={7}
                  placeholder="Describe the look you want: dramatic contrast, expressive face, bold headline space, blue-orange lighting, premium YouTube thumbnail composition..."
                  className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-4 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-sky-400"
                />
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block space-y-3">
                  <span className="text-sm font-medium text-slate-700">Style</span>
                  <select className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-sky-400">
                    <option>Cinematic</option>
                    <option>Bold Minimal</option>
                    <option>Tech Review</option>
                    <option>Reaction Face</option>
                  </select>
                </label>

                <label className="block space-y-3">
                  <span className="text-sm font-medium text-slate-700">Accent color</span>
                  <select className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-sky-400">
                    <option>Electric cyan</option>
                    <option>Sunset orange</option>
                    <option>Hot red</option>
                    <option>Neon lime</option>
                  </select>
                </label>
              </div>

              <div className="rounded-[1.75rem] bg-slate-950 p-5 text-sm text-slate-300">
                <p className="font-semibold text-white">Preview intent</p>
                <p className="mt-2 leading-7">
                  The form is purely presentational right now, so the primary button stays visual and does not trigger generation.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Button
                  type="button"
                  size="lg"
                  className="h-12 rounded-full bg-slate-950 px-6 text-white hover:bg-slate-800"
                >
                  Generate thumbnail
                </Button>
                <Button
                  asChild
                  type="button"
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-slate-300 px-6 text-slate-700 hover:bg-slate-100"
                >
                  <Link href="/">Return home</Link>
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
