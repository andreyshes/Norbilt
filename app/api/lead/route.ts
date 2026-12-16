import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

const MIN_TIME_ON_PAGE_MS = 3000;
const RATE_LIMIT_PER_HOUR = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const MAX_PHOTOS = 5;
const MAX_PHOTO_BYTES = 4 * 1024 * 1024;

// Simple in-memory rate limit. Resets on cold start / redeploy — fine for a
// lightweight lead form; swap for a durable store (Upstash, etc.) if abuse
// becomes a real problem.
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
	const now = Date.now();
	const timestamps = (requestLog.get(ip) ?? []).filter(
		(t) => now - t < RATE_LIMIT_WINDOW_MS,
	);
	if (timestamps.length >= RATE_LIMIT_PER_HOUR) {
		requestLog.set(ip, timestamps);
		return true;
	}
	timestamps.push(now);
	requestLog.set(ip, timestamps);
	return false;
}

function escapeHtml(str: string): string {
	return str
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#x27;");
}

function normalizePhone(raw: string): { digits: string; e164: string | null } {
	const digits = raw.replace(/\D/g, "");
	const tenDigit = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
	if (tenDigit.length !== 10) return { digits: tenDigit, e164: null };
	return { digits: tenDigit, e164: `+1${tenDigit}` };
}

const PROJECT_LABELS: Record<string, string> = {
	bathroom: "Bathroom remodel",
	kitchen: "Kitchen remodel",
	flooring: "Flooring installation",
	carpentry: "Finish carpentry",
	repairs: "Home repairs / handyman",
	commercial: "Commercial",
};

export async function POST(req: Request) {
	try {
		const ip =
			req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
			req.headers.get("x-real-ip") ||
			"unknown";

		if (isRateLimited(ip)) {
			return NextResponse.json(
				{ error: "Too many requests. Please call or text us directly." },
				{ status: 429 },
			);
		}

		const formData = await req.formData();

		const honeypot = String(formData.get("honeypot") ?? "");
		const loadedAt = Number(formData.get("loadedAt") ?? 0);

		// Spam protection — silently accept so bots don't learn anything.
		if (honeypot || (loadedAt && Date.now() - loadedAt < MIN_TIME_ON_PAGE_MS)) {
			return NextResponse.json({ success: true });
		}

		const firstNameRaw = String(formData.get("firstName") ?? "").trim();
		const phoneRaw = String(formData.get("phone") ?? "").trim();
		const contactMethodRaw = String(formData.get("contactMethod") ?? "Either");
		const zipRaw = String(formData.get("zip") ?? "").trim();
		const detailsRaw = String(formData.get("details") ?? "").trim();
		const pageUrl = String(formData.get("pageUrl") ?? "").trim();
		const pageContext = String(formData.get("pageContext") ?? "").trim();
		let projectTypeIds: string[] = [];
		try {
			const parsed = JSON.parse(String(formData.get("projectTypes") ?? "[]"));
			if (Array.isArray(parsed)) projectTypeIds = parsed.filter((x) => typeof x === "string");
		} catch {
			// ignore malformed input — treated as no project types selected
		}

		// Server-side validation — never trust the client.
		const fieldErrors: string[] = [];
		if (!firstNameRaw || firstNameRaw.length > 100) fieldErrors.push("name");
		const { e164 } = normalizePhone(phoneRaw);
		if (!e164) fieldErrors.push("phone");
		if (!/^\d{5}$/.test(zipRaw)) fieldErrors.push("zip");
		const validContactMethods = ["Text", "Call", "Either"] as const;
		type ContactMethod = (typeof validContactMethods)[number];
		const contactMethod: ContactMethod = (
			validContactMethods as readonly string[]
		).includes(contactMethodRaw)
			? (contactMethodRaw as ContactMethod)
			: "Either";
		if (detailsRaw.length > 500) fieldErrors.push("details");

		if (fieldErrors.length > 0) {
			return NextResponse.json(
				{ error: "Please check the highlighted fields and try again.", fields: fieldErrors },
				{ status: 400 },
			);
		}

		const safeFirstName = escapeHtml(firstNameRaw);
		const safeZip = escapeHtml(zipRaw);
		const safeDetails = escapeHtml(detailsRaw);
		const safePageUrl = escapeHtml(pageUrl);
		const safePageContext = escapeHtml(pageContext);

		const projectLabels = projectTypeIds.map((id) => PROJECT_LABELS[id] || id).filter(Boolean);
		const projectLabelText = projectLabels.length > 0 ? projectLabels.join(", ") : "General inquiry";

		// Photos — attach as many valid ones as we can; a bad photo never blocks the lead.
		const photoFiles = formData.getAll("photos").filter((f): f is File => f instanceof File);
		const attachments: { filename: string; content: Buffer }[] = [];
		let photoFailure = false;
		for (const file of photoFiles.slice(0, MAX_PHOTOS)) {
			try {
				if (!file.type.startsWith("image/") || file.size > MAX_PHOTO_BYTES || file.size === 0) {
					photoFailure = true;
					continue;
				}
				const buf = Buffer.from(await file.arrayBuffer());
				attachments.push({ filename: file.name || "photo.jpg", content: buf });
			} catch {
				photoFailure = true;
			}
		}

		const timestamp = new Date().toLocaleString("en-US", {
			timeZone: "America/Los_Angeles",
			dateStyle: "medium",
			timeStyle: "short",
		});

		const subject = `New lead: ${projectLabelText} — ${firstNameRaw}, ${safeZip} — prefers ${contactMethod}`;

		const bodyHtml = `
			<h2 style="margin:0 0 16px;">New Lead${safePageContext ? ` — ${safePageContext}` : ""}</h2>
			<p style="margin:0 0 4px;">
				<a href="tel:${e164}" style="font-weight:700;color:#1F2E2B;text-decoration:none;">📞 ${phoneRaw.trim()}</a>
				&nbsp;·&nbsp;
				<a href="sms:${e164}" style="font-weight:700;color:#1F2E2B;text-decoration:none;">💬 Text</a>
			</p>
			<p style="margin:16px 0 4px;"><strong>Name:</strong> ${safeFirstName}</p>
			<p style="margin:0 0 4px;"><strong>Prefers:</strong> ${contactMethod}</p>
			<p style="margin:0 0 4px;"><strong>ZIP:</strong> ${safeZip}</p>
			<p style="margin:0 0 4px;"><strong>Project type(s):</strong> ${escapeHtml(projectLabelText)}</p>
			${safeDetails ? `<p style="margin:12px 0 4px;"><strong>Details:</strong></p><p style="white-space:pre-wrap;margin:0 0 12px;">${safeDetails}</p>` : ""}
			<p style="margin:12px 0 4px;"><strong>Photos attached:</strong> ${attachments.length}${photoFailure ? " (one or more photo uploads failed and were skipped)" : ""}</p>
			<p style="margin:12px 0 4px;color:#6B7280;font-size:13px;"><strong>Page:</strong> ${safePageUrl || "unknown"}</p>
			<p style="margin:0;color:#6B7280;font-size:13px;"><strong>Received:</strong> ${timestamp} (Pacific)</p>
		`;

		const result = await resend.emails.send({
			from: "Norbilt Leads <hello@norbilt.com>",
			to: ["hello@norbilt.com"],
			subject,
			html: bodyHtml,
			attachments: attachments.length > 0 ? attachments : undefined,
		});

		if (result.error) {
			// Deliberately no phone numbers in logs.
			console.error("[lead] send error:", JSON.stringify(result.error));
			return NextResponse.json(
				{ error: "Failed to send. Please call or text us directly." },
				{ status: 500 },
			);
		}

		return NextResponse.json({ success: true, photoFailure });
	} catch (error) {
		console.error("[lead] unexpected error:", error instanceof Error ? error.message : error);
		return NextResponse.json(
			{ error: "Something went wrong. Please call or text us directly." },
			{ status: 500 },
		);
	}
}
