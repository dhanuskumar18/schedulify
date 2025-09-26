import { BookingPage } from "@/components/booking/booking-page"

interface BookingPageProps {
  params: {
    username: string
  }
}

export default function UserBookingPage({ params }: BookingPageProps) {
  return <BookingPage username={params.username} />
}
