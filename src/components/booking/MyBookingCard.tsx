"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  CalendarDays,
  CircleCheck,
  CircleX,
  Clock3,
  Compass,
  Eye,
  Tag,
  Trash2,
} from "lucide-react"
import { toast } from "sonner"

import { Button, buttonVariants } from "@/components/ui/button"
import { formatPrice, getPriceNumber } from "@/lib/destinations"
import { formatDeparture } from "@/lib/packages"
import { cn } from "@/lib/utils"

export type Booking = {
  _id: string
  bookingId?: string
  destinationId?: string
  name: string
  price: string | number
  totalPrice?: string | number
  departure?: string
  imageUrl?: string
  travellers?: number
  status?: string
}

const API_URL = "http://localhost:8000"

const statusConfig = {
  confirmed: {
    label: "Confirmed",
    icon: CircleCheck,
    className: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  },
  pending: {
    label: "Pending",
    icon: Clock3,
    className: "bg-amber-50 text-amber-700 ring-amber-600/15",
  },
  cancelled: {
    label: "Cancelled",
    icon: CircleX,
    className: "bg-red-50 text-red-600 ring-red-600/15",
  },
} as const

function getStatus(status?: string) {
  const value = status?.toLowerCase()

  if (value === "cancelled" || value === "canceled") return "cancelled"
  if (value === "pending") return "pending"
  return "confirmed"
}

function getBookingPrice(booking: Booking) {
  const total = getPriceNumber(booking.totalPrice ?? 0)

  return total > 0 ? total : booking.price
}

function getBookingReference(booking: Booking) {
  if (booking.bookingId) return booking.bookingId
  if (!booking._id) return "—"

  return booking._id.slice(-6).toUpperCase()
}

export function MyBookingCard({ booking }: { booking: Booking }) {
  const router = useRouter()
  const [isCancelling, setIsCancelling] = useState(false)
  const status = getStatus(booking.status)
  const statusDetails = statusConfig[status]
  const StatusIcon = statusDetails.icon
  const departure = booking.departure
    ? (formatDeparture(booking.departure) ?? booking.departure)
    : "—"

  const handleCancel = async () => {
    if (isCancelling) return

    setIsCancelling(true)

    try {
      const res = await fetch(`${API_URL}/my-bookings/${booking._id}`, {
        method: "DELETE",
      })
      const result = await res.json().catch(() => null)

      if (!res.ok) {
        toast.error(result?.error ?? "Could not cancel this booking.")
        return
      }

      toast.success("Booking cancelled")
      router.refresh()
    } catch {
      toast.error("Could not cancel this booking. Please try again.")
    } finally {
      setIsCancelling(false)
    }
  }

  return (
    <article className="overflow-hidden rounded-xl border border-black/10 bg-white transition-colors hover:border-brand/25">
      <div className="flex flex-col sm:flex-row">
        <div className="relative h-52 w-full shrink-0 overflow-hidden bg-[#eff9fc] sm:h-auto sm:w-[220px]">
          {booking.imageUrl ? (
            <Image
              src={booking.imageUrl}
              alt={booking.name}
              fill
              sizes="(min-width: 640px) 220px, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#eff9fc] to-[#d6f1f8] text-brand/60">
              <Compass className="size-8" aria-hidden="true" />
              <span className="text-xs font-medium tracking-wide uppercase">
                No image
              </span>
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-5 p-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:p-6">
          <div className="min-w-0">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1",
                statusDetails.className
              )}
            >
              <StatusIcon className="size-3.5" aria-hidden="true" />
              {statusDetails.label}
            </span>

            <h2 className="mt-2 font-heading text-2xl leading-tight tracking-[-0.01em] text-[#0c0b0b]">
              {booking.name}
            </h2>

            <dl className="mt-2 space-y-1.5 text-sm text-[#5f7076]">
              <div className="flex items-center gap-2">
                <CalendarDays
                  className="size-4 shrink-0 text-[#8a999e]"
                  aria-hidden="true"
                />
                <dt className="sr-only">Departure</dt>
                <dd>
                  <span className="text-[#8a999e]">Departure:</span> {departure}
                </dd>
              </div>

              <div className="flex min-w-0 items-center gap-2">
                <Tag
                  className="size-4 shrink-0 text-[#8a999e]"
                  aria-hidden="true"
                />
                <dt className="sr-only">Booking ID</dt>
                <dd className="truncate">
                  <span className="text-[#8a999e]">Booking ID:</span>{" "}
                  {getBookingReference(booking)}
                </dd>
              </div>
            </dl>

            <p className="mt-3 font-heading text-3xl leading-none text-brand">
              {formatPrice(getBookingPrice(booking))}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {status !== "cancelled" ? (
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                disabled={isCancelling}
                aria-busy={isCancelling}
                aria-label={`Cancel booking for ${booking.name}`}
                className="h-10 rounded-lg border-red-200 bg-white px-4 text-sm font-medium text-red-500 hover:border-red-300 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Trash2 className="size-4" aria-hidden="true" />
                {isCancelling ? "Cancelling..." : "Cancel"}
              </Button>
            ) : null}

            <Link
              href={
                booking.destinationId
                  ? `/destinations/${booking.destinationId}`
                  : "/destinations"
              }
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-10 rounded-lg bg-brand px-4 text-sm font-semibold text-white shadow-[0_12px_28px_-18px_rgba(21,161,191,0.9)] hover:bg-[#1290ab]"
              )}
            >
              <Eye className="size-4" aria-hidden="true" />
              View
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
