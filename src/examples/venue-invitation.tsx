import {
  VenueInvitationEmail,
  type VenueInvitationEmailProps,
} from "../templates/VenueInvitationEmail";

export const venueInvitationExample: VenueInvitationEmailProps = {
  recipientName: "Jordan",
  venueName: "The Corner House",
  learnMoreUrl: "https://example.com/rally",
  mailingAddress: "123 Example Street, Sample City (demo)",
  unsubscribeUrl: "https://example.com/unsubscribe",
};

export default function VenueInvitationPreview() {
  return (
    <VenueInvitationEmail {...venueInvitationExample} />
  );
}