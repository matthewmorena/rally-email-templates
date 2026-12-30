# Production Integration

## Status

The email templates, rendering interface, automated tests,
and public showcase are implemented.

Production delivery and integration with the private Rally
application are not yet implemented.

## Architecture

The public email repository is responsible for:

- Email presentation and shared components.
- Typed template data contracts.
- HTML and plain-text rendering.
- Validation, testing, and fictional previews.

The private Rally application is responsible for:

- Determining when an email should be sent.
- Resolving authorized recipients and application data.
- Marketing consent and communication preferences.
- Generating authorized destination URLs.
- Delivery orchestration and credentials.
- Logging, retries, deduplication, and monitoring.

The template repository must remain independent of private
application data and delivery-provider credentials.

## Rendering contract

Template-specific rendering functions return a consistent
delivery-provider-independent payload:

```ts
interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}
```

The private application can eventually pass this payload to
its chosen email delivery service.

The mechanism for sharing templates between repositories
has not yet been finalized.

## Transactional email

The RSVP confirmation should be triggered only after a
successful participation state change.

Before delivery, the application must resolve the gathering,
game, venue, and recipient information from authoritative
application data.

Repeated requests or retries should not produce duplicate
confirmation emails for the same participation event.

Authentication emails should remain under Supabase Auth's
control, including authentication token generation and
validation.

## Marketing email

The venue invitation, upcoming games digest, and welcome email
are marketing communications rather than authentication or
essential transactional notifications. The welcome template is
not an account verification or password-reset email.

The application must select eligible recipients and resolve
the relevant upcoming games before rendering the digest.
Templates sort the supplied fixtures but do not query, filter
by current time, or determine recipient eligibility. An empty
digest is supported for previews; production orchestration can
choose to skip sending it entirely.

The welcome campaign should use eligible lifecycle/marketing
recipients and a stable, externally accessible HTTPS image URL.
Do not generate auth tokens or account verification links here.

These templates support a business mailing address and an
unsubscribe URL, but do not implement consent management,
suppression lists, or unsubscribe processing.

Before sending:

- Establish an eligible and appropriately permissioned
  recipient list.
- Verify the delivery provider's marketing email policies.
- Configure accurate sender and reply-to information.
- Supply a valid business mailing address.
- Implement and honor marketing opt-out requests.
- Verify the actual CTA destination.

Relevant guidance:

- [FTC CAN-SPAM compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)
- [Amazon SES production access](https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html)

## Amazon SES readiness

Before production integration:

- Verify the sending domain and identities.
- Configure appropriate DKIM, SPF, and DMARC records.
- Obtain production access where required.
- Establish least-privilege sending permissions.
- Configure bounce and complaint handling.
- Implement appropriate suppression and monitoring.
- Test delivery using permitted test recipients.

SES credentials must never be included in the public
template repository.

## Release prerequisites

- [ ] Resolve outstanding dependency security findings.
- [ ] Complete cross-client rendering tests.
- [ ] Review accessibility and dark-mode behavior.
- [ ] Finalize the template-sharing mechanism.
- [ ] Implement delivery orchestration in Rally.
- [ ] Establish retry and deduplication behavior.
- [ ] Implement marketing consent and opt-out management.
- [ ] Complete SES configuration and delivery validation.

## Known dependency issue

The initial dependency audit identified vulnerabilities in
the following dependency chain:

react-email → @react-email/render → html-to-text →
htmlparser2 → domutils

A compatible remediation must be verified before production
integration. Incompatible dependency overrides or forced
downgrades should not be applied solely to obtain a clean
audit result.
