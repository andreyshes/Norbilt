// Shared site-wide facts and helpers. Single source of truth so copy can be
// changed in one place instead of hunting through every page/component.

export const PHONE_DISPLAY = "(360) 216-9920";
export const PHONE_TEL = "+13602169920";
export const PHONE_SMS_HREF = "sms:+13602169920";
export const EMAIL = "hello@norbilt.com";
export const LICENSE = "NORBI**741CS";

export const HOURS_SHORT = "Mon–Fri 9–5";
export const HOURS_FULL = "Monday–Friday 9:00 AM–5:00 PM";
export const HOURS_CLOSED = "Closed Saturday & Sunday";
export const HOURS_FOOTER = "Hours: Mon–Fri 9 AM–5 PM · Sat–Sun closed";

// TODO(andrey): if you reply evenings/weekends too, set REPLY_PROMISE to
// "Usually replies within an hour" (drop "during business hours") and set
// ANDREY_REPLIES_AFTER_HOURS to true so the after-hours message stops showing.
export const ANDREY_REPLIES_AFTER_HOURS = false;
export const REPLY_PROMISE = "Usually replies within an hour during business hours";
export const REPLY_PROMISE_SHORT = "Replies within an hour";

export const SOCIAL_LINKS = {
	facebook: "https://www.facebook.com/profile.php?id=61587581890088",
	houzz: "https://www.houzz.com/pro/andrey_shestopal41",
	nextdoor: "https://nextdoor.com/page/norbilt-vancouver-wa",
	yelp: "https://www.yelp.com/biz/norbilt-vancouver",
	googleReviews:
		"https://www.google.com/maps/place/Norbilt/@45.6933319,-122.5403396,11z/data=!3m1!4b1!4m6!3m5!1s0x6ba3be3e3106abb:0x1cb70e756db2c95b!8m2!3d45.6933319!4d-122.5403396!16s%2Fg%2F11yzz5_myb",
} as const;

export const COMPANY_DESCRIPTION =
	"Norbilt is a licensed general contractor in Vancouver, WA (WA Lic. NORBI**741CS). Owner Andrey Shestopal runs every job: bathroom and kitchen remodels, flooring installation and commercial repairs across Clark County.";

/**
 * True when it is currently Mon–Fri, 9:00 AM–4:59 PM Pacific time.
 * Computed from the viewer's clock using the America/Los_Angeles time zone
 * (not the server's or visitor's local time zone), so it's accurate regardless
 * of where the page is rendered or who's viewing it.
 */
export function isBusinessHoursPacific(date: Date = new Date()): boolean {
	const parts = new Intl.DateTimeFormat("en-US", {
		timeZone: "America/Los_Angeles",
		weekday: "short",
		hour: "numeric",
		hour12: false,
	}).formatToParts(date);

	const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
	const hourRaw = parts.find((p) => p.type === "hour")?.value ?? "0";
	// Intl can return "24" for midnight hour in some environments — normalize.
	const hour = parseInt(hourRaw, 10) % 24;

	const isWeekday = weekday !== "Sat" && weekday !== "Sun";
	return isWeekday && hour >= 9 && hour < 17;
}

export type ContactMethod = "Text" | "Call" | "Either";

export interface ProjectTypeOption {
	id: string;
	label: string;
	/**
	 * A price hint string. ONLY ever set this from a range already published
	 * on /pricing or the matching /services page — never invent a number here.
	 * Leave null when no published range exists for this project type.
	 */
	priceHint: string | null;
	priceHintHref: string;
}

// Price hints below are copied verbatim from ranges already published on
// /pricing or the matching /services/* page — nothing here is invented.
export const PROJECT_TYPES: ProjectTypeOption[] = [
	{
		id: "bathroom",
		label: "Bathroom remodel",
		priceHint: "Full bathroom remodels in Clark County: $8k–$18k",
		priceHintHref: "/pricing",
	},
	{
		id: "kitchen",
		label: "Kitchen remodel",
		priceHint: "Mid-range kitchen remodels in Clark County: $12k–$28k",
		priceHintHref: "/services/kitchen-remodel",
	},
	{
		id: "flooring",
		label: "Flooring installation",
		priceHint: "Flooring installation in Clark County: $4–$12 per sq ft installed",
		priceHintHref: "/pricing",
	},
	{
		id: "carpentry",
		label: "Finish carpentry",
		priceHint: "Finish carpentry trim packages in Clark County: $800–$2,500",
		priceHintHref: "/pricing",
	},
	{
		id: "repairs",
		label: "Home repairs / handyman",
		priceHint: "Handyman visits in Clark County: $150–$1,000",
		priceHintHref: "/pricing",
	},
	{
		id: "commercial",
		label: "Commercial",
		// TODO(andrey): no commercial price range is published yet — add one to
		// /services/commercial or /pricing, then set priceHint here.
		priceHint: null,
		priceHintHref: "/services/commercial",
	},
];
