// Shared helper for "Free Estimate" buttons in the header and mobile menu.
// A page can render more than one LeadForm instance (e.g. the homepage's
// desktop hero card + mobile section), each tagged with data-lead-form, so
// we pick whichever one is actually visible in the current layout rather
// than assuming a single #lead-form id exists.

export function scrollToVisibleLeadForm(): boolean {
	if (typeof document === "undefined") return false;
	const candidates = Array.from(
		document.querySelectorAll<HTMLElement>("[data-lead-form]"),
	);
	const visible = candidates.find((el) => el.offsetParent !== null);
	if (visible) {
		visible.scrollIntoView({ behavior: "smooth", block: "center" });
		return true;
	}
	return false;
}
