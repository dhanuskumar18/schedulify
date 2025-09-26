import { TeamBookingPage } from "@/components/team/team-booking-page"

interface TeamBookingPageProps {
  params: {
    teamId: string
  }
}

export default function TeamBooking({ params }: TeamBookingPageProps) {
  return <TeamBookingPage teamId={params.teamId} />
}
