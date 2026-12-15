# getflowoutreach

Flow Outreach website (getflowoutreach.com). GitHub Pages. Changes go live only after Guy Taylor approves.

## The 20M View Framework download

After payment, set the Stripe payment link's redirect to:

`https://getflowoutreach.com/thanks-framework-e85c15707d76.html?session_id={CHECKOUT_SESSION_ID}`

The download button points at:

`/assets/488c960e19a5/flow-20m-view-framework.pdf`

Drop the PDF at `assets/488c960e19a5/flow-20m-view-framework.pdf`. The page does not call Stripe. It stays off the sitemap and out of search (`noindex`).

## site.js config

- `FLOW_PHONE` is empty. No phone number is published on the site (the book-a-call field only has a `(555) 555-5555` placeholder), so the Call button stays hidden. Paste a real number here only after it is published.
- `FLOW_HQ_LEADS_ENDPOINT` is empty. When set to a URL, each live form submission is also POSTed as JSON. Failures are ignored and never block FormSubmit.
- `FLOW_KIT_VIDEO` is empty. Paste a YouTube embed URL (for example `https://www.youtube.com/embed/VIDEO_ID`) to replace the coming-soon video on the Viral Kit page.
- `FLOW_CALENDAR` is the free 30-minute Google Calendar link used by every Book a call button in the header and footer.
- `FLOW_STRIPE_FRAMEWORK` is unchanged.
