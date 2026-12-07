export interface SiteDataProps {
	name: string;
	title: string;
	description: string;
	useViewTransitions?: boolean;
	author: {
		name: string;
		email: string;
		twitter: string;
	};
	defaultImage: {
		src: string;
		alt: string;
	};
}

const siteData: SiteDataProps = {
	name: "Lens Studio",
	title: "Lens Studio — Wedding, Portrait & Commercial Photography in London",
	description:
		"Lens Studio is a London photography studio shooting weddings, portraits and commercial campaigns — natural, unposed images, fast delivery, and a relaxed shoot day you'll actually enjoy.",
	useViewTransitions: true,
	author: {
		name: "Alex Morgan",
		email: "hello@lensstudio.co.uk",
		twitter: "LensStudio",
	},
	defaultImage: {
		src: "/images/lens-hero.jpg",
		alt: "Lens Studio photography",
	},
};

export default siteData;
