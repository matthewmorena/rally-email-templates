import {
  RsvpConfirmationEmail,
  type RsvpConfirmationEmailProps,
} from "../templates/RsvpConfirmationEmail";

export const rsvpConfirmationExample: RsvpConfirmationEmailProps = {
  recipientName: "Jordan",
  rallyName: "Saturday at The Corner House",
  homeTeam: "Northbridge FC",
  awayTeam: "Kingsport Athletic",
  competition: "Sample League",
  rallyStartsAt: "2027-01-16T17:30:00Z",
  gameKickoffAt: "2027-01-16T18:00:00Z",
  venueName: "The Corner House",
  venueAddress: "123 Example Street, Sample City",
  rallyUrl: "https://example.com/rallies/example",
};

export default function RsvpConfirmationPreview() {
  return (
    <RsvpConfirmationEmail
      {...rsvpConfirmationExample}
    />
  );
}