import type { Metadata } from "next"
import Link from "next/link"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { Plane } from "lucide-react"
import { MyBookingCard, type Booking } from "@/components/booking/MyBookingCard"
import { buttonVariants } from "@/components/ui/button"
import { auth } from "@/lib/auth"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "My Bookings | Wanderlust",
  description: "Manage and view your upcoming travel plans.",
}

const API_URL = "http://localhost:8000"

async function getBookings(email: string): Promise<Booking[] | null> {
  try {
    const res = await fetch(
      `${API_URL}/my-bookings/${encodeURIComponent(email)}`,
      {
        cache: "no-store",
      }
    )

    if (!res.ok) return null

    const data = await res.json()
    return Array.isArray(data) ? data : null
  } catch (error) {
    console.error("Failed to load bookings:", error)
    return null
  }
}

function EmptyBookings() {
  return (
    <div className="mt-10 rounded-2xl border border-dashed border-black/10 bg-[#f8fbfc] px-6 py-14 text-center">
      <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#eff9fc] text-brand">
        <Plane className="size-5" aria-hidden="true" />
      </span>
      <h2 className="mt-4 font-heading text-xl tracking-tight text-[#0c0b0b]">
        No bookings yet
      </h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#6b7b80]">
        When you book a trip, it will appear here with your travel details.
      </p>
      <Link
        href="/destinations"
        className={cn(
          buttonVariants({ variant: "default" }),
          "mt-5 h-10 rounded-lg bg-brand px-5 text-sm font-semibold text-white hover:bg-[#1290ab]"
        )}
      >
        Explore destinations
      </Link>
    </div>
  )
}

function BookingsError() {
  return (
    <div className="mt-10 rounded-2xl border border-dashed border-red-200 bg-red-50/50 px-6 py-12 text-center">
      <p className="font-medium text-red-700">
        We couldn&apos;t load your bookings.
      </p>
      <p className="mt-1 text-sm text-red-600/80">
        Make sure the server is running at {API_URL}.
      </p>
      <Link
        href="/my-booking"
        className={cn(
          buttonVariants({ variant: "outline" }),
          "mt-5 h-10 rounded-lg border-red-200 bg-white px-5 text-sm font-medium text-red-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
        )}
      >
        Try again
      </Link>
    </div>
  )
}

export default async function MyBookingPage() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    redirect("/login")
  }

  const bookings = await getBookings(session.user.email)

  return (
    <main className="min-h-[70vh] bg-white text-[#0c0b0b]">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <header>
          <h1 className="font-heading text-3xl tracking-tight sm:text-4xl">
            My Bookings
          </h1>
          <p className="mt-2 text-sm text-[#6b7b80] sm:text-base">
            Manage and view your upcoming travel plans
          </p>
        </header>

        {bookings === null ? (
          <BookingsError />
        ) : bookings.length === 0 ? (
          <EmptyBookings />
        ) : (
          <div className="mt-8 space-y-5">
            {bookings.map((booking) => (
              <MyBookingCard key={booking._id} booking={booking} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
