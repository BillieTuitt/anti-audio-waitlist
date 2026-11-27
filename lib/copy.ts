// Placeholder copy. Every line here is a stand-in to be replaced with the
// real wording before launch.
export const COPY = {
  scriptLine: "WAITING LIST",
  heroHeading: "BIG SOUNDS FOR BIG IDEAS",
  heroCta: "Join the waiting list",
  hint: "Click an artwork to play",
  scrollCue: "Scroll down",
};

// About section. Claims are checked against the main app's pricing (lib/pricing.ts:
// unlimited downloads on every plan; Creator licenses social, podcasts and websites).
// Wording is a first draft to be reviewed.
export const ABOUT = {
  // Parts marked hl get the yellow highlight bar.
  statement: [
    { text: "Music from" },
    { text: "real charting producers.", hl: true },
    { text: "Licensed for" },
    { text: "your content.", hl: true },
  ],
  subline:
    "Anti Audio is a music licensing subscription platform for creators and creatives. Get unlimited downloads of exclusive tracks from real charting producers, licensed for your social content, podcasts and websites.",
  // Second paragraph. Each `pair` gets a dashed underline and, on hover, a fan of two images.
  // Placeholder wording. The images are public/artwork/genre-<name>.jpg, in the order the genres are named.
  genres: [
    { text: "We only offer a tight, quality catalogue of culturally relevant music. From " },
    { pair: "Trap & Drill", images: ["/artwork/genre-trap.jpg", "/artwork/genre-drill.jpg"] },
    { text: " built for the feed, to " },
    { pair: "House & Dance", images: ["/artwork/genre-house.jpg", "/artwork/genre-dance.jpg"] },
    { text: " made to move a room, " },
    { pair: "Afrobeats & Rap", images: ["/artwork/genre-afrobeats.jpg", "/artwork/genre-rap.jpg"] },
    { text: " with bounce and " },
    { pair: "Grime & Garage", images: ["/artwork/genre-grime.jpg", "/artwork/genre-garage.jpg"] },
    { text: " straight from the underground." },
  ] as ({ text: string } | { pair: string; images: string[] })[],
};

// Legal company details, required on the website and in emails. The privacy notice states the same.
export const COMPANY = {
  registration: "ANTI AUDIO LTD, registered in England and Wales, company number 17183383.",
  office: "Registered office: 26c Dartmouth Road, London, NW2 4EX, United Kingdom.",
};

// Sign-up block at the bottom of the page. Draft wording to be reviewed.
export const SIGNUP = {
  heading: "Join the waiting list",
  subline: "Join our waiting list for early access and exclusive offers.",
  nameLabel: "Name",
  namePlaceholder: "Your name",
  emailLabel: "Email",
  emailPlaceholder: "you@email.com",
  consent: "I agree that Anti Audio can email me about the waiting list, early access and exclusive offers.",
  privacyLink: "Read our privacy notice",
  button: "Join the waiting list",
  buttonBusy: "Joining",
  successTitle: "You're on the list.",
  successBody: "Keep an eye on your inbox for early access and exclusive offers.",
  errors: {
    name: "Tell us your name.",
    nameInvalid: "No special characters or links.",
    email: "Enter a valid email address.",
    consent: "Tick the box so we know we can contact you.",
    generic: "Something went wrong. Please try again.",
  },
};

