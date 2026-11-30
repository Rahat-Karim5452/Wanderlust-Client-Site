"use client"

import { useEffect } from "react"
import Link from "next/link"
import { Home, RotateCcw, TriangleAlert } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function Error({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    // Surface the error to the browser console / an error reporting service.
    console.error(error)
  }, [error])

  return (
    <main className="min-h-[70vh] bg-[#f5fafc] text-[#0c0b0b]">
      <section className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:py-28">
        <span className="grid size-14 place-items-center rounded-2xl bg-amber-50 text-amber-600 ring-1 ring-amber-500/20">
          <TriangleAlert className="size-7" aria-hidden="true" />
        </span>

        <h1 className="mt-6 font-heading text-2xl tracking-tight sm:text-3xl">
          Something went wrong
        </h1>

        <p className="mt-3 max-w-md text-sm leading-6 text-[#6b7b80] sm:text-base">
          We hit an unexpected snag while loading this page. Try again, and if
          the problem keeps happening, head back home and give it another go.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            type="button"
            onClick={() => retry()}
            className="h-11 gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white hover:bg-[#1290ab]"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Try again
          </Button>
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 gap-2 rounded-xl border-black/10 bg-white px-6 text-sm font-medium text-[#0c0b0b] hover:border-brand/30 hover:bg-brand/5 hover:text-brand"
            )}
          >
            <Home className="size-4" aria-hidden="true" />
            Back home
          </Link>
        </div>

        <p className="mt-10 text-xs text-[#8a999e]">
          If this was a booking action, nothing was charged — please retry.
        </p>
      </section>
    </main>
  )
}
