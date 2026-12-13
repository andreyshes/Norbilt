import { Metadata } from "next";

export const metadata: Metadata = {
	twitter: {
		card: "summary_large_image",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function Layout({ children }: { children: React.ReactNode }) {
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		"mainEntity": [
			{
				"@type": "Question",
				"name": "What does a handyman service include?",
				"acceptedAnswer": {
					"@type": "Answer",
					"text": "We cover a wide range of home repairs. For example, we handle drywall patching, fixture installation, door repairs, caulking, TV mounting, and furniture assembly. Additionally, we help homeowners and property managers work through punch lists and routine maintenance.",
				},
			},
			{
				"@type": "Question",
				"name": "Do I need a licensed handyman in Vancouver WA?",
				"acceptedAnswer": {
					"@type": "Answer",
					"text": "Under RCW 18.27, Washington State requires contractor registration for all paid construction and repair work — there is no dollar threshold. Hiring a registered WA General Contractor like Norbilt protects you legally and ensures work meets code. Unlicensed repair work can affect your home insurance and future resale value.",
				},
			},
			{
				"@type": "Question",
				"name": "How much does handyman service cost in Vancouver WA?",
				"acceptedAnswer": {
					"@type": "Answer",
					"text": "Our service costs depend on the scope of work. We give free, clear estimates before we start, so there are no surprises. Our rates are fair for licensed, insured repair work throughout Vancouver, Camas, and Clark County.",
				},
			},
			{
				"@type": "Question",
				"name": "What areas do you serve?",
				"acceptedAnswer": {
					"@type": "Answer",
					"text": "We serve homeowners throughout Clark County WA. Whether you are in central Vancouver, Camas, Washougal, Battle Ground, or Ridgefield, our team is ready for your home repair and maintenance needs.",
				},
			},
		],
	};

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
			/>
			{children}
		</>
	);
}
