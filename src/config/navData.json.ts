export interface navLinkItem {
	text: string;
	link: string;
	newTab?: boolean;
}

export interface navDropdownItem {
	text: string;
	dropdown: navLinkItem[];
}

export type navItem = navLinkItem | navDropdownItem;

const navConfig: navItem[] = [
	{ text: "Home", link: "/" },
	{ text: "Portfolio", link: "/portfolio/" },
	{ text: "Pricing", link: "/pricing/" },
	{ text: "Gallery", link: "/gallery/" },
	{ text: "Team", link: "/team/" },
	{ text: "FAQ", link: "/faq/" },
	{ text: "Blog", link: "/blog/" },
	{ text: "Contact", link: "/contact/" },
];

export default navConfig;
