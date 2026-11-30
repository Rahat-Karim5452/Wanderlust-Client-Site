import type { Metadata } from "next"
import Link from "next/link"
import { Compass, Home, MapPin, SearchX } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Page not found | Wanderlust",
  description: "The page you are looking for does not exist.",
}

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-[#f5fafc] text-[#0c0b0b]">
      <section className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:py-28">
        <span className="grid size-14 place-items-center rounded-2xl bg-brand/10 text-brand ring-1 ring-brand/15">
          <Compass className="size-7" aria-hidden="true" />
        </span>

        <p className="mt-6 font-heading text-6xl leading-none tracking-tight text-brand sm:text-7xl">
          404
        </p>

        <h1 className="mt-4 font-heading text-2xl tracking-tight sm:text-3xl">
          This trail leads nowhere
        </h1>

        <p className="mt-3 max-w-md text-sm leading-6 text-[#6b7b80] sm:text-base">
          The page you are looking for may have moved, been removed, or never
          existed. Let&apos;s get you back to somewhere worth exploring.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-11 gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white hover:bg-[#1290ab]"
            )}
          >
            <Home className="size-4" aria-hidden="true" />
            Back home
          </Link>
          <Link
            href="/destinations"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 gap-2 rounded-xl border-black/10 bg-white px-6 text-sm font-medium text-[#0c0b0b] hover:border-brand/30 hover:bg-brand/5 hover:text-brand"
            )}
          >
            <MapPin className="size-4" aria-hidden="true" />
            Explore destinations
          </Link>
        </div>

        <div className="mt-12 flex items-center gap-2 text-xs font-medium tracking-wide text-[#8a999e] uppercase">
          <SearchX className="size-4" aria-hidden="true" />
          Error 404 · Page not found
        </div>
      </section>
    </main>
  )
}
