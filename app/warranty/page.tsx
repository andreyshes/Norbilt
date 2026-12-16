import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, Shield, CheckCircle2, XCircle, MessageSquare, Mail } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, EMAIL } from "@/lib/site";

export const metadata: Metadata = {
	title: "Warranty | Norbilt General Contractor Vancouver WA",
	description:
		"Norbilt's 1-year workmanship warranty: what's covered, what isn't, and how to file a claim. Licensed general contractor in Vancouver, WA.",
	alternates: {
		canonical: "https://www.norbilt.com/warranty",
	},
	openGraph: {
		title: "Warranty | Norbilt General Contractor Vancouver WA",
		description: "What Norbilt's 1-year workmanship warranty covers and how to file a claim.",
		url: "https://www.norbilt.com/warranty",
		siteName: "Norbilt",
		locale: "en_US",
		type: "website",
	},
};

const covered = [
	"Tile that comes loose",
	"Grout that cracks",
	"Trim that pulls away from the wall",
	"A cabinet door that goes out of alignment because of how it was installed",
];

const notCovered = [
	"Normal material wear over time",
	"Damage caused by a subsequent plumbing leak",
	"Anything that wasn't part of Norbilt's original scope of work",
];

export default function WarrantyPage() {
	return (
		<div className="overflow-hidden bg-[#FDFCFB]">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@graph": [
							{
								"@type": "WebPage",
								"@id": "https://www.norbilt.com/warranty",
								url: "https://www.norbilt.com/warranty",
								name: "Norbilt 1-Year Workmanship Warranty",
								description:
									"What Norbilt's 1-year workmanship warranty covers, what it excludes, and how to file a claim.",
								about: { "@id": "https://www.norbilt.com/#business" },
							},
							{
								"@type": "FAQPage",
								mainEntity: [
									{
										"@type": "Question",
										name: "What does Norbilt's 1-year warranty cover?",
										acceptedAnswer: {
											"@type": "Answer",
											text: "Workmanship — meaning our installation. If tile comes loose, grout cracks, trim pulls away from the wall, or a cabinet door goes out of alignment due to installation, that's covered. The warranty doesn't cover normal material wear, damage from a subsequent plumbing leak, or anything that wasn't part of our scope.",
										},
									},
									{
										"@type": "Question",
										name: "How do I file a warranty claim with Norbilt?",
										acceptedAnswer: {
											"@type": "Answer",
											text: "Call or text (360) 216-9920, or email hello@norbilt.com, and describe what you're seeing. Photos help. We'll follow up to confirm it's a workmanship issue covered under the warranty.",
										},
									},
								],
							},
						],
					}),
				}}
			/>

			{/* HERO */}
			<section className="pt-36 pb-20 bg-[#1F2E2B]">
				<div className="max-w-4xl mx-auto px-6 lg:px-8">
					<span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#FFB800] text-black text-xs font-black uppercase tracking-widest rounded mb-6">
						<Shield className="w-3.5 h-3.5" /> In Writing
					</span>
					<h1 className="text-5xl md:text-7xl font-black text-white leading-[0.95] tracking-tighter uppercase mb-6">
						1-Year <br />
						<span className="text-[#FFB800]">Workmanship Warranty</span>
					</h1>
					<p className="text-xl text-white/80 leading-relaxed max-w-2xl border-l-4 border-[#FFB800] pl-6">
						Every Norbilt job is backed by a 1-year warranty on our workmanship. Here&apos;s exactly
						what that means.
					</p>
					<p className="text-[#A7C4B5] text-sm mt-6">
						This page is a plain-language summary of the warranty terms stated across our site.
						For the rest of what we commit to on every remodel, see the{" "}
						<Link href="/remodel-promise" className="text-[#FFB800] hover:text-white underline">
							Norbilt Remodel Promise
						</Link>
						.
					</p>
				</div>
			</section>

			{/* WHAT'S COVERED */}
			<section className="py-20">
				<div className="max-w-4xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-12">
					<div>
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight mb-2 flex items-center gap-2">
							<CheckCircle2 className="w-6 h-6 text-[#2D5A3D]" /> What&apos;s covered
						</h2>
						<p className="text-gray-500 mb-6">
							The warranty covers our installation — meaning if something we did fails because of
							how it was done, we fix it. Examples:
						</p>
						<ul className="space-y-3">
							{covered.map((item) => (
								<li key={item} className="flex items-start gap-3">
									<CheckCircle2 className="w-5 h-5 text-[#2D5A3D] shrink-0 mt-0.5" />
									<span className="text-gray-700 leading-relaxed">{item}</span>
								</li>
							))}
						</ul>
					</div>
					<div>
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight mb-2 flex items-center gap-2">
							<XCircle className="w-6 h-6 text-gray-400" /> What&apos;s not covered
						</h2>
						<p className="text-gray-500 mb-6">The warranty does not extend to:</p>
						<ul className="space-y-3">
							{notCovered.map((item) => (
								<li key={item} className="flex items-start gap-3">
									<XCircle className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
									<span className="text-gray-700 leading-relaxed">{item}</span>
								</li>
							))}
						</ul>
						{/* TODO(andrey): confirm how manufacturer warranties on owner- or
						    Norbilt-supplied products (appliances, fixtures, flooring materials)
						    are handled — e.g. "we help you file with the manufacturer" vs.
						    "manufacturer defects are between you and them." Not stated anywhere
						    on the site today, so left out rather than guessed. */}
					</div>
				</div>
			</section>

			{/* HOW LONG */}
			<section className="py-16 bg-[#F8F6F3]">
				<div className="max-w-4xl mx-auto px-6 lg:px-8">
					<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight mb-4">
						How long it lasts
					</h2>
					<p className="text-gray-600 leading-relaxed max-w-2xl">
						Coverage runs for <strong>1 year</strong> on the workmanship described above.
					</p>
					{/* TODO(andrey): confirm the exact day coverage starts (e.g. final
					    walkthrough sign-off vs. last day on site vs. invoice date) and
					    whether the warranty is transferable if you sell the home — neither
					    is stated anywhere on the site today, so this page doesn't guess. */}
				</div>
			</section>

			{/* HOW TO CLAIM */}
			<section className="py-20">
				<div className="max-w-4xl mx-auto px-6 lg:px-8">
					<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight mb-6">
						How to make a claim
					</h2>
					<p className="text-gray-600 leading-relaxed max-w-2xl mb-8">
						Reach out and describe what you&apos;re seeing — photos help. We&apos;ll follow up to
						confirm it&apos;s a workmanship issue covered under the warranty, then schedule the fix.
					</p>
					<div className="flex flex-wrap gap-4">
						<a
							href={`tel:${PHONE_TEL}`}
							className="inline-flex items-center gap-3 px-6 py-4 bg-[#1F2E2B] text-white font-black uppercase tracking-widest text-sm rounded-xl hover:bg-[#2D5A3D] transition-all"
						>
							<Phone className="w-4 h-4" /> Call {PHONE_DISPLAY}
						</a>
						<a
							href={`sms:${PHONE_TEL}`}
							className="inline-flex items-center gap-3 px-6 py-4 border-2 border-[#1F2E2B] text-[#1F2E2B] font-black uppercase tracking-widest text-sm rounded-xl hover:bg-[#1F2E2B] hover:text-white transition-all"
						>
							<MessageSquare className="w-4 h-4" /> Text Us
						</a>
						<a
							href={`mailto:${EMAIL}`}
							className="inline-flex items-center gap-3 px-6 py-4 border-2 border-gray-200 text-[#1F2E2B] font-black uppercase tracking-widest text-sm rounded-xl hover:border-[#1F2E2B] transition-all"
						>
							<Mail className="w-4 h-4" /> {EMAIL}
						</a>
					</div>
				</div>
			</section>

			{/* CTA */}
			<section className="py-20 bg-white border-t border-gray-100 text-center">
				<div className="max-w-2xl mx-auto px-6 space-y-6">
					<h2 className="text-3xl font-black text-[#1F2E2B] uppercase tracking-tighter">
						Starting a New Project?
					</h2>
					<p className="text-gray-500 leading-relaxed">
						Every job comes with the same warranty described on this page — in writing, before
						you sign anything.
					</p>
					<Link
						href="/contact"
						className="inline-flex items-center gap-3 px-8 py-4 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-lg"
					>
						Get My Free Estimate <ArrowRight className="w-4 h-4" />
					</Link>
				</div>
			</section>
		</div>
	);
}
