import type { Metadata } from "next";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export const metadata: Metadata = {
	title: "Privacy Policy | Norbilt General Contractor Vancouver WA",
	description:
		"How Norbilt collects, uses, and protects the information you share through our estimate form, chat, and site.",
	alternates: {
		canonical: "https://www.norbilt.com/privacy",
	},
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
	return (
		<div className="py-8 border-b border-gray-100 last:border-0">
			<h2 className="text-xl font-black text-[#1F2E2B] uppercase tracking-tight mb-3">{title}</h2>
			<div className="text-gray-600 leading-relaxed space-y-3">{children}</div>
		</div>
	);
}

export default function PrivacyPage() {
	return (
		<div className="overflow-hidden bg-[#FDFCFB]">
			<section className="pt-36 pb-16 bg-[#1F2E2B]">
				<div className="max-w-3xl mx-auto px-6 lg:px-8">
					<h1 className="text-4xl md:text-6xl font-black text-white leading-[0.95] tracking-tighter uppercase mb-4">
						Privacy <span className="text-[#FFB800]">Policy</span>
					</h1>
					<p className="text-white/70 leading-relaxed">
						A plain-language explanation of what information Norbilt collects through this site
						and what we do with it.
					</p>
				</div>
			</section>

			<section className="py-4">
				<div className="max-w-3xl mx-auto px-6 lg:px-8">
					<Section title="Who we are">
						<p>
							Norbilt is a licensed general contractor based in Vancouver, WA. You can reach us
							at{" "}
							<a href={`mailto:${EMAIL}`} className="text-[#2D5A3D] font-bold hover:text-[#FFB800]">
								{EMAIL}
							</a>{" "}
							or{" "}
							<a href={`tel:${PHONE_TEL}`} className="text-[#2D5A3D] font-bold hover:text-[#FFB800]">
								{PHONE_DISPLAY}
							</a>
							.
						</p>
					</Section>

					<Section title="What we collect">
						<p>
							When you request a free estimate — through the estimate form, our chat assistant,
							or by phone, text, or email — we collect what you choose to share: your name,
							phone number, ZIP code, project details, and any photos you send us. Our chat
							assistant also collects the content of your conversation, and an optional photo
							tool lets you upload a picture of your project for an instant AI-generated cost
							estimate.
						</p>
						<p>
							We use Google Analytics and Google Ads to understand site traffic and measure ad
							performance. These tools collect standard analytics information (pages visited,
							approximate location, device type) — they do not receive your name, phone number,
							or project details unless you submit a form.
						</p>
					</Section>

					<Section title="Why">
						<p>
							We use what you share to respond to your estimate request, schedule a walkthrough,
							and do the work you hire us for. Photos help us scope a job accurately before we
							ever step on site.
						</p>
					</Section>

					<Section title="Texts and calls">
						<p>
							If you give us your phone number, we contact you about your project — to schedule
							an estimate, confirm a visit, or follow up on a job. We don&apos;t send automated
							marketing texts, and you can reply STOP to any text to opt out.
						</p>
					</Section>

					<Section title="Sharing">
						<p>We never sell your information. We share it only with the service providers that run this site and our business, specifically:</p>
						<ul className="list-disc pl-5 space-y-1">
							<li>Resend — sends the emails that notify us of your request and reply to you</li>
							<li>Vercel — hosts this website</li>
							<li>Anthropic — powers our chat assistant and the optional AI photo-estimate tool</li>
							<li>Google (Analytics &amp; Ads) — site traffic and ad measurement, as described above</li>
						</ul>
					</Section>

					<Section title="How long we keep it">
						<p>
							We keep estimate requests and job records for as long as we need them to do business
							with you and to meet our own recordkeeping and legal obligations. Chat conversations
							that don&apos;t turn into a lead aren&apos;t retained beyond what&apos;s needed to answer
							your question in that session.
						</p>
					</Section>

					<Section title="Your choices">
						<p>
							Email{" "}
							<a href={`mailto:${EMAIL}`} className="text-[#2D5A3D] font-bold hover:text-[#FFB800]">
								{EMAIL}
							</a>{" "}
							any time to ask what information we have about you or to request that we delete it.
						</p>
					</Section>

					<Section title="Updated">
						<p>December 16, 2026.</p>
					</Section>
				</div>
			</section>
		</div>
	);
}
