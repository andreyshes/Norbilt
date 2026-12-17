"use client";

import { useRef, useState, useId } from "react";
import {
	Camera,
	X,
	ArrowRight,
	ShieldCheck,
	Clock,
	CheckCircle2,
	Tag,
	Loader2,
	Bath,
	CookingPot,
	Layers,
	Hammer,
	Wrench,
	Building2,
	Phone,
	MessageSquare,
} from "lucide-react";
import Link from "next/link";
import {
	PHONE_DISPLAY,
	PHONE_TEL,
	PHONE_SMS_HREF,
	HOURS_SHORT,
	REPLY_PROMISE,
	PROJECT_TYPES,
	ANDREY_REPLIES_AFTER_HOURS,
	isBusinessHoursPacific,
	type ContactMethod,
} from "@/lib/site";
import { compressImage, UnsupportedImageError } from "@/lib/compressImage";

// Window.gtag is already declared globally in PhoneConversionTracker.tsx.

const PROJECT_ICONS: Record<string, React.ElementType> = {
	bathroom: Bath,
	kitchen: CookingPot,
	flooring: Layers,
	carpentry: Hammer,
	repairs: Wrench,
	commercial: Building2,
};

const MAX_PHOTOS = 5;
const MAX_PHOTO_BYTES = 4 * 1024 * 1024;

interface PhotoItem {
	file: File;
	previewUrl: string;
}

interface LeadFormProps {
	/** "card" renders the full white elevated card (default). "plain" renders just the form, no outer card — use when a parent already supplies the card/band. */
	variant?: "card" | "plain";
	/** Context string appended to the email subject/body, e.g. "Flooring Installation — Vancouver, WA" */
	pageContext?: string;
	defaultProjectTypeId?: string;
	className?: string;
	/**
	 * DOM id for the outer container. Only override this when a single page
	 * renders more than one LeadForm (e.g. the homepage's desktop hero card +
	 * mobile section) so both don't share the id "lead-form". Every instance
	 * still carries data-lead-form for scroll-to-form / in-view detection
	 * sitewide (see lib/scrollToLeadForm.ts), so overriding the id is safe.
	 */
	id?: string;
}

export default function LeadForm({
	variant = "card",
	pageContext,
	defaultProjectTypeId,
	className = "",
	id = "lead-form",
}: LeadFormProps) {
	const formId = useId();
	const loadedAt = useRef<number>(Date.now());
	const fileInputRef = useRef<HTMLInputElement>(null);

	const [firstName, setFirstName] = useState("");
	const [phone, setPhone] = useState("");
	const [contactMethod, setContactMethod] = useState<ContactMethod>("Either");
	const [zip, setZip] = useState("");
	const [selectedTypes, setSelectedTypes] = useState<string[]>(
		defaultProjectTypeId ? [defaultProjectTypeId] : [],
	);
	const [detailsOpen, setDetailsOpen] = useState(false);
	const [details, setDetails] = useState("");
	const [honeypot, setHoneypot] = useState("");
	const [photos, setPhotos] = useState<PhotoItem[]>([]);
	const [photoError, setPhotoError] = useState<string | null>(null);
	const [compressing, setCompressing] = useState(false);

	const [errors, setErrors] = useState<Record<string, string>>({});
	const [submitting, setSubmitting] = useState(false);
	const [uploadingLabel, setUploadingLabel] = useState<string | null>(null);
	const [success, setSuccess] = useState<{ firstName: string; afterHours: boolean; method: ContactMethod } | null>(null);
	const [serverError, setServerError] = useState<string | null>(null);

	const priceHint = selectedTypes
		.map((id) => PROJECT_TYPES.find((p) => p.id === id))
		.find((p) => p?.priceHint);

	function toggleType(id: string) {
		setSelectedTypes((prev) =>
			prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id],
		);
	}

	async function handleFiles(fileList: FileList | null) {
		if (!fileList || fileList.length === 0) return;
		setPhotoError(null);
		const incoming = Array.from(fileList);
		const room = MAX_PHOTOS - photos.length;
		if (room <= 0) {
			setPhotoError(`You can attach up to ${MAX_PHOTOS} photos.`);
			return;
		}
		setCompressing(true);
		const next: PhotoItem[] = [];
		for (const file of incoming.slice(0, room)) {
			try {
				const compressed = await compressImage(file);
				if (compressed.size > MAX_PHOTO_BYTES) {
					setPhotoError(`"${file.name}" is too large even after compression and was skipped.`);
					continue;
				}
				next.push({ file: compressed, previewUrl: URL.createObjectURL(compressed) });
			} catch (err) {
				if (err instanceof UnsupportedImageError) {
					setPhotoError(err.message);
				} else {
					setPhotoError(`Couldn't process "${file.name}" — skipped.`);
				}
			}
		}
		setPhotos((prev) => [...prev, ...next]);
		setCompressing(false);
		if (fileInputRef.current) fileInputRef.current.value = "";
	}

	function removePhoto(idx: number) {
		setPhotos((prev) => {
			const copy = [...prev];
			const [removed] = copy.splice(idx, 1);
			if (removed) URL.revokeObjectURL(removed.previewUrl);
			return copy;
		});
	}

	function validate(): boolean {
		const next: Record<string, string> = {};
		if (!firstName.trim()) next.firstName = "First name is required.";
		const phoneDigits = phone.replace(/\D/g, "");
		if (phoneDigits.length < 10) next.phone = "Enter a valid phone number.";
		if (!/^\d{5}$/.test(zip.trim())) next.zip = "Enter a 5-digit ZIP code.";
		setErrors(next);
		return Object.keys(next).length === 0;
	}

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setServerError(null);
		if (!validate()) return;

		setSubmitting(true);
		if (photos.length > 0) setUploadingLabel("Uploading photos…");

		try {
			const fd = new FormData();
			fd.append("firstName", firstName.trim());
			fd.append("phone", phone.trim());
			fd.append("contactMethod", contactMethod);
			fd.append("zip", zip.trim());
			fd.append("projectTypes", JSON.stringify(selectedTypes));
			fd.append("details", details.trim());
			fd.append("honeypot", honeypot);
			fd.append("loadedAt", String(loadedAt.current));
			fd.append("pageUrl", typeof window !== "undefined" ? window.location.href : "");
			if (pageContext) fd.append("pageContext", pageContext);
			photos.forEach((p) => fd.append("photos", p.file, p.file.name));

			const res = await fetch("/api/lead", { method: "POST", body: fd });
			const data = await res.json().catch(() => ({}));

			if (!res.ok) {
				setServerError(data?.error || "Something went wrong. Please call or text us directly.");
				setSubmitting(false);
				setUploadingLabel(null);
				return;
			}

			if (typeof window !== "undefined" && window.gtag) {
				window.gtag("event", "generate_lead", {
					event_category: "lead_form",
					event_label: selectedTypes.join(",") || "general",
					value: 1,
				});
			}

			const afterHours = !isBusinessHoursPacific() && !ANDREY_REPLIES_AFTER_HOURS;
			setSuccess({ firstName: firstName.trim(), afterHours, method: contactMethod });
		} catch {
			setServerError("Network error. Please call or text us directly.");
		} finally {
			setSubmitting(false);
			setUploadingLabel(null);
		}
	}

	const inputBase =
		"h-12 w-full rounded-lg border border-gray-200 bg-white px-4 text-base text-[#1F2E2B] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FFB800] focus:border-[#FFB800] transition-colors";
	const labelBase = "block text-xs font-black uppercase tracking-widest text-gray-500 mb-2";

	const outerClass =
		variant === "card"
			? "relative bg-white rounded-2xl shadow-[0_20px_60px_-15px_rgba(31,46,43,0.25)] border-t-4 border-[#FFB800] p-5 sm:p-6"
			: "";

	if (success) {
		const methodVerb =
			success.method === "Text" ? "text" : success.method === "Call" ? "call" : "reach out to";
		return (
			<div id={id} data-lead-form className={`${outerClass} ${className}`}>
				<div className="text-center py-6 space-y-4">
					<div className="w-14 h-14 rounded-full bg-[#FFB800]/15 flex items-center justify-center mx-auto">
						<CheckCircle2 className="w-8 h-8 text-[#FFB800]" />
					</div>
					<h3 className="text-2xl font-black text-[#1F2E2B]">Thanks, {success.firstName}!</h3>
					{success.afterHours ? (
						<p className="text-gray-600 leading-relaxed max-w-sm mx-auto">
							Andrey will reply first thing next business day — usually within an hour of opening.
						</p>
					) : (
						<p className="text-gray-600 leading-relaxed max-w-sm mx-auto">
							{REPLY_PROMISE} — he&apos;ll {methodVerb} you at {phone || PHONE_DISPLAY}.
						</p>
					)}
					<Link
						href="/portfolio"
						className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-[#2D5A3D] hover:text-[#FFB800] transition-colors"
					>
						See our recent work →
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div id={id} data-lead-form className={`${outerClass} ${className}`}>
			<div className="mb-3">
				<p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#FFB800] mb-1">
					Free Written Estimate
				</p>
				<h3 className="text-xl font-black text-[#1F2E2B] leading-tight">
					Tell us about your project
				</h3>
				<p className="text-sm text-gray-500 mt-1">Text or call, your choice.</p>
			</div>

			<div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3 pb-3 border-b border-gray-100">
				{[
					{ icon: ShieldCheck, label: "Licensed & insured" },
					{ icon: Clock, label: "Replies within an hour" },
					{ icon: CheckCircle2, label: "No obligation" },
				].map(({ icon: Icon, label }) => (
					<span key={label} className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
						<Icon className="w-3.5 h-3.5 text-[#2D5A3D] shrink-0" />
						{label}
					</span>
				))}
			</div>

			<form onSubmit={handleSubmit} noValidate className="space-y-4">
				<div className="grid sm:grid-cols-2 gap-4">
					<div>
						<label htmlFor={`${formId}-name`} className={labelBase}>
							First Name
						</label>
						<input
							id={`${formId}-name`}
							className={inputBase}
							value={firstName}
							onChange={(e) => setFirstName(e.target.value)}
							autoComplete="given-name"
							aria-invalid={!!errors.firstName}
							aria-describedby={errors.firstName ? `${formId}-name-err` : undefined}
						/>
						{errors.firstName && (
							<p id={`${formId}-name-err`} className="text-xs text-red-600 font-bold mt-1.5">
								{errors.firstName}
							</p>
						)}
					</div>
					<div>
						<label htmlFor={`${formId}-phone`} className={labelBase}>
							Phone
						</label>
						<input
							id={`${formId}-phone`}
							type="tel"
							className={inputBase}
							value={phone}
							onChange={(e) => setPhone(e.target.value)}
							autoComplete="tel"
							placeholder="(360) 000-0000"
							aria-invalid={!!errors.phone}
							aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
						/>
						{errors.phone && (
							<p id={`${formId}-phone-err`} className="text-xs text-red-600 font-bold mt-1.5">
								{errors.phone}
							</p>
						)}
					</div>
				</div>

				{/* Row 2: ZIP + contact method, side by side on wider screens */}
				<div className="grid grid-cols-1 sm:grid-cols-[35%_1fr] gap-4">
					<div>
						<label htmlFor={`${formId}-zip`} className={labelBase}>
							ZIP Code
						</label>
						<input
							id={`${formId}-zip`}
							inputMode="numeric"
							maxLength={5}
							className={inputBase}
							value={zip}
							onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
							placeholder="Your ZIP"
							aria-invalid={!!errors.zip}
							aria-describedby={errors.zip ? `${formId}-zip-err` : undefined}
						/>
						{errors.zip && (
							<p id={`${formId}-zip-err`} className="text-xs text-red-600 font-bold mt-1.5">
								{errors.zip}
							</p>
						)}
					</div>
					<div>
						<label className={labelBase}>Best way to reach you</label>
						<div className="grid grid-cols-3 gap-1.5 h-12" role="radiogroup" aria-label="Best way to reach you">
							{(["Text", "Call", "Either"] as ContactMethod[]).map((method) => (
								<button
									key={method}
									type="button"
									role="radio"
									aria-checked={contactMethod === method}
									onClick={() => setContactMethod(method)}
									className={`rounded-lg text-xs font-black uppercase tracking-wide transition-all border ${
										contactMethod === method
											? "bg-[#FFB800]/15 border-[#FFB800] text-[#1F2E2B]"
											: "bg-white border-gray-200 text-gray-400 hover:border-gray-300"
									}`}
								>
									{method}
								</button>
							))}
						</div>
					</div>
				</div>

				{/* Project type chips */}
				<div>
					<label className={labelBase}>Project type</label>
					{/* Two per row on mobile (grid) so long labels can't force one-per-line; natural wrapping flex on md+ where there's room. */}
					<div className="grid grid-cols-2 gap-2 md:flex md:flex-wrap">
						{PROJECT_TYPES.map((pt) => {
							const Icon = PROJECT_ICONS[pt.id] ?? Wrench;
							const selected = selectedTypes.includes(pt.id);
							return (
								<button
									key={pt.id}
									type="button"
									aria-pressed={selected}
									onClick={() => toggleType(pt.id)}
									className={`inline-flex items-center justify-center gap-1.5 min-h-9 py-1.5 pl-2.5 pr-3 rounded-full text-xs font-bold border transition-all text-center ${
										selected
											? "bg-[#FFB800]/15 border-[#FFB800] text-[#1F2E2B]"
											: "bg-white border-gray-200 text-gray-500 hover:border-gray-300"
									}`}
								>
									{selected ? (
										<CheckCircle2 className="w-3.5 h-3.5 text-[#FFB800] shrink-0" />
									) : (
										<Icon className="w-3.5 h-3.5 text-gray-400 shrink-0" />
									)}
									{pt.label}
								</button>
							);
						})}
					</div>
				</div>

				{/* Photos — slim trigger button; thumbnails only appear once picked */}
				<div>
					<input
						ref={fileInputRef}
						type="file"
						accept="image/*"
						multiple
						className="sr-only"
						id={`${formId}-photos`}
						onChange={(e) => handleFiles(e.target.files)}
					/>
					<label
						htmlFor={`${formId}-photos`}
						className="inline-flex items-center justify-center gap-2 h-9 px-4 rounded-full border border-gray-200 text-gray-500 font-bold text-xs cursor-pointer hover:border-[#FFB800] hover:text-[#1F2E2B] transition-colors"
					>
						{compressing ? (
							<>
								<Loader2 className="w-3.5 h-3.5 animate-spin" /> Processing…
							</>
						) : (
							<>
								<Camera className="w-3.5 h-3.5" /> Add photos (optional)
							</>
						)}
					</label>
					{photoError && <p className="text-xs text-red-600 font-bold mt-1.5">{photoError}</p>}
					{photos.length > 0 && (
						<div className="flex flex-wrap gap-2 mt-3">
							{photos.map((p, idx) => (
								<div key={p.previewUrl} className="relative w-16 h-16 rounded-lg overflow-hidden border border-gray-200">
									{/* eslint-disable-next-line @next/next/no-img-element */}
									<img src={p.previewUrl} alt="" className="w-full h-full object-cover" />
									<button
										type="button"
										onClick={() => removePhoto(idx)}
										aria-label="Remove photo"
										className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80"
									>
										<X className="w-3 h-3" />
									</button>
								</div>
							))}
						</div>
					)}
				</div>

				{/* Collapsed details */}
				<div>
					{!detailsOpen ? (
						<button
							type="button"
							onClick={() => setDetailsOpen(true)}
							className="text-sm font-black text-[#1F2E2B] hover:text-[#FFB800] transition-colors"
						>
							+ Add details (optional)
						</button>
					) : (
						<div>
							<label htmlFor={`${formId}-details`} className={labelBase}>
								Details (optional)
							</label>
							<textarea
								id={`${formId}-details`}
								maxLength={500}
								rows={4}
								className={`${inputBase} h-auto py-3 resize-none`}
								value={details}
								onChange={(e) => setDetails(e.target.value)}
								placeholder="Anything that'll help us scope the job…"
							/>
							<p className="text-[11px] text-gray-400 mt-1 text-right">{details.length}/500</p>
						</div>
					)}
				</div>

				{/* Honeypot — hidden from real users */}
				<div style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, overflow: "hidden" }} aria-hidden="true">
					<label htmlFor={`${formId}-company`}>Company</label>
					<input
						id={`${formId}-company`}
						type="text"
						value={honeypot}
						onChange={(e) => setHoneypot(e.target.value)}
						tabIndex={-1}
						autoComplete="off"
					/>
				</div>

				{/* Price hint */}
				{priceHint?.priceHint && (
					<p className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
						<Tag className="w-3.5 h-3.5 text-[#FFB800] shrink-0" />
						{priceHint.priceHint} ·{" "}
						<Link href={priceHint.priceHintHref} className="underline hover:text-[#2D5A3D]">
							See pricing →
						</Link>
					</p>
				)}

				<p className="text-[11px] leading-relaxed text-gray-400">
					By submitting, you agree Norbilt may call or text you at this number about your
					project. Msg &amp; data rates may apply. Reply STOP to opt out. We never sell your
					info.{" "}
					<Link href="/privacy" className="underline hover:text-gray-600">
						Privacy
					</Link>
				</p>

				{serverError && (
					<p className="text-sm text-red-600 font-bold">
						{serverError} Call or text us at{" "}
						<a href={`tel:${PHONE_TEL}`} className="underline">
							{PHONE_DISPLAY}
						</a>
						.
					</p>
				)}

				<button
					type="submit"
					disabled={submitting}
					className="w-full h-14 flex items-center justify-center gap-2 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl shadow-lg hover:scale-[1.02] active:scale-100 transition-all disabled:opacity-60 disabled:hover:scale-100"
				>
					{submitting ? (
						<>
							<Loader2 className="w-5 h-5 animate-spin" /> {uploadingLabel ?? "Sending…"}
						</>
					) : (
						<>
							Get My Free Estimate <ArrowRight className="w-5 h-5" />
						</>
					)}
				</button>

				<p className="text-center text-sm text-gray-500">
					Prefer to talk now?{" "}
					<a href={`tel:${PHONE_TEL}`} className="font-bold text-[#1F2E2B] hover:text-[#2D5A3D]">
						<Phone className="w-3.5 h-3.5 inline -mt-0.5" /> Call
					</a>{" "}
					or{" "}
					<a href={PHONE_SMS_HREF} className="font-bold text-[#1F2E2B] hover:text-[#2D5A3D]">
						<MessageSquare className="w-3.5 h-3.5 inline -mt-0.5" /> Text
					</a>{" "}
					{PHONE_DISPLAY} · {HOURS_SHORT}
				</p>
			</form>
		</div>
	);
}
