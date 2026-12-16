"use client";

import { useEffect, useState } from "react";
import { Phone, MessageSquare } from "lucide-react";
import { PHONE_TEL, PHONE_SMS_HREF, PHONE_DISPLAY } from "@/lib/site";

// Window.gtag is declared globally in PhoneConversionTracker.tsx.
function track(event: string, cta: string) {
	if (typeof window !== "undefined" && window.gtag) {
		window.gtag("event", event, { cta });
	}
}

export default function StickyMobileCTA() {
	const [hideForMenu, setHideForMenu] = useState(false);
	const [hideForForm, setHideForForm] = useState(false);

	useEffect(() => {
		function onMenuOpen(e: Event) {
			setHideForMenu(Boolean((e as CustomEvent).detail));
		}
		window.addEventListener("norbilt:menu-open", onMenuOpen as EventListener);
		return () => window.removeEventListener("norbilt:menu-open", onMenuOpen as EventListener);
	}, []);

	useEffect(() => {
		if (typeof IntersectionObserver === "undefined") return;
		// A page can render more than one LeadForm (e.g. the homepage's desktop
		// hero card + mobile section); a display:none one never intersects, so
		// observing all of them and hiding if any is visible-and-in-view is safe.
		const els = Array.from(document.querySelectorAll<HTMLElement>("[data-lead-form]"));
		if (els.length === 0) return;
		const observer = new IntersectionObserver(
			(entries) => setHideForForm(entries.some((entry) => entry.isIntersecting)),
			{ threshold: 0.1 },
		);
		els.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, []);

	const hidden = hideForMenu || hideForForm;

	return (
		<div
			aria-hidden={hidden}
			className={`fixed bottom-0 left-0 right-0 z-40 md:hidden flex border-t border-white/10 backdrop-blur-md bg-[#14201D]/90 transition-transform duration-200 ${
				hidden ? "translate-y-full" : "translate-y-0"
			}`}
			style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
		>
			<a
				href={`tel:${PHONE_TEL}`}
				onClick={() => track("phone_click", "sticky_mobile")}
				aria-label={`Call Norbilt at ${PHONE_DISPLAY}`}
				tabIndex={hidden ? -1 : 0}
				className="flex-1 flex items-center justify-center gap-2 h-14 text-white font-black uppercase tracking-widest text-xs border-2 border-white/20 m-2 mr-1 rounded-xl active:bg-white/10"
			>
				<Phone className="w-4 h-4" /> Call
			</a>
			<a
				href={PHONE_SMS_HREF}
				onClick={() => track("text_click", "sticky_mobile")}
				aria-label={`Text Norbilt at ${PHONE_DISPLAY}`}
				tabIndex={hidden ? -1 : 0}
				className="flex-1 flex items-center justify-center gap-2 h-14 bg-[#FFB800] text-black font-black uppercase tracking-widest text-xs m-2 ml-1 rounded-xl active:bg-amber-400"
			>
				<MessageSquare className="w-4 h-4" /> Text
			</a>
		</div>
	);
}
