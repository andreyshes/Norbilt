// Real customer quotes, shared between the homepage testimonials grid and
// the "reviews about this service" section on pillar pages. Each entry's
// `service` tag is used to filter which quotes appear on which pillar —
// do not add a quote here that isn't a genuine customer review.

export interface Testimonial {
	quote: string;
	name: string;
	location: string;
	service: string;
}

export const testimonials: Testimonial[] = [
	{
		quote:
			"We had a positive experience with Norbilt here in Vancouver, WA. I worked with Andrey, who was courteous, professional, efficient, and delivered high-quality work in a timely manner. It's hard to find reliable help these days, and I truly appreciated his attention to detail and expertise.",
		name: "M. Taylor",
		location: "Vancouver, WA",
		service: "Home Repairs",
	},
	{
		quote:
			"I hired Norbilt to stain my fence at my home in Vancouver, WA and they did an excellent job. Communication was clear, they showed up on time, and the quality of the work really shows. The stain came out even, clean, and professional — it completely refreshed the look of our yard.",
		name: "Angelo",
		location: "Vancouver, WA",
		service: "Fence Staining",
	},
	{
		quote:
			"Norbilt was awesome to work with. They transformed my outdated bathroom to something modern and I love it! Great company to work with and I am in love with my bathroom once again.",
		name: "David",
		location: "Vancouver, WA",
		service: "Bathroom Remodel",
	},
	{
		quote:
			"They did an excellent job installing my flooring — professional, efficient, and the final result looks amazing. The quality of work and attention to detail really stood out. Highly recommend them for any home projects!",
		name: "Mike",
		location: "Vancouver, WA",
		service: "Flooring Installation",
	},
	{
		quote:
			"NorBilt did a great job on my flooring and baseboards in Battle Ground, WA. The work was clean, precise, and finished on time. Everything looks solid and professionally done. Definitely recommend them for quality remodeling work.",
		name: "David B.",
		location: "Battle Ground, WA",
		service: "Flooring & Baseboards",
	},
	{
		quote:
			"Andrey and his team did an excellent job installing a mini split system. There was a mix up with the material that I ordered and Andrey handled the situation professionally with grace and patience. He communicated every step of the way, was timely and pleasant to work with. I highly recommend Andrey and will definitely work with him again.",
		name: "Dawn Trano",
		location: "Vancouver, WA",
		service: "Mini Split Installation",
	},
	{
		quote:
			"I had a great experience working with Andrey and his company, Norbilt, here in Vancouver, WA. The interior painting job they did on my home turned out even better than I expected. Andrey was professional, easy to communicate with, and paid close attention to detail throughout the entire process. The quality of the work really shows! Clean lines, smooth finishes, and everything was done on time.",
		name: "Emmanuel K.",
		location: "Vancouver, WA",
		service: "Interior Painting",
	},
	{
		quote:
			"Norbilt did a great job on flooring project. Andrey was professional, efficient, and made sure everything was installed perfectly. The floors look amazing and completely transformed the space. Very happy with the quality of work and would definitely recommend them.",
		name: "Roman K.",
		location: "Vancouver, WA",
		service: "Flooring Installation",
	},
	{
		quote:
			"Norbilt did a great job installing doors and windows in my Camas home. Andrey was professional, detail-oriented, and made sure everything was done right. The quality of work really shows — highly recommend!",
		name: "Joey D.",
		location: "Camas, WA",
		service: "Doors & Windows",
	},
	{
		quote:
			"I couldn't hold back on leaving a review, gotta say I am impressed with their professionalism! Came in, did the job and left a clean site always! I will recommend them to everyone!",
		name: "Dennis",
		location: "Vancouver, WA",
		service: "Home Repairs",
	},
	{
		quote:
			"Great experience with Norbilt. Andrey and his team were professional, easy to work with, and delivered high-quality work. Everything was smooth from start to finish. Highly recommend!",
		name: "Sam Y.",
		location: "Vancouver, WA",
		service: "Home Repairs",
	},
	{
		quote:
			"Norbilt has built me my dream bathroom. Andrey was quick to respond to me whenever I had any questions and was very respectful and pleasant to work with. Couldn't have been more happy with the experience!",
		name: "Ruvim C.",
		location: "Vancouver, WA",
		service: "Bathroom Remodel",
	},
	{
		quote:
			"Did really great job for my tiles in my bathroom came there did a quick and quality job highly recommend.",
		name: "Moses",
		location: "Vancouver, WA",
		service: "Bathroom Tile",
	},
	{
		quote:
			"I had a great experience working with Norbilt on my remodeling project. From start to finish, their team was professional, detail-oriented, and easy to communicate with. Andrey was especially helpful throughout the process — he made sure everything stayed on track and met my expectations. The quality of work really shows, and the final result turned out even better than I imagined.",
		name: "Taylor K.",
		location: "Vancouver, WA",
		service: "Remodeling",
	},
	{
		quote:
			"Andrey, did a great job! He's very good at listening to the customer, he cares about making sure he gets it done, also he came on time and did with short notice from me the customer. Excellent service, I highly recommend him for any work needed. Five stars!",
		name: "Susan",
		location: "Vancouver, WA",
		service: "Home Repairs",
	},
];

/** Pulls testimonials whose `service` tag matches any of the given labels (case-insensitive, exact tag match). */
export function testimonialsForServices(labels: string[]): Testimonial[] {
	const set = new Set(labels.map((l) => l.toLowerCase()));
	return testimonials.filter((t) => set.has(t.service.toLowerCase()));
}
