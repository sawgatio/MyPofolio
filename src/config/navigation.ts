export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export const headerNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Writing", href: "/writing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: {
  site: NavItem[];
  connect: NavItem[];
} = {
  site: [
    { label: "Work", href: "/work" },
    { label: "Writing", href: "/writing" },
    { label: "About", href: "/about" },
    { label: "Now", href: "/now" },
    { label: "Contact", href: "/contact" },
    { label: "RSS Feed", href: "/feed.xml" },
  ],
  connect: [
    {
      label: "GitHub",
      href: "https://github.com/sawgatio",
      external: true,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sawgat-chhetri",
      external: true,
    },
    {
      label: "Email",
      href: "mailto:sawgatchettri001@gmail.com",
      external: true,
    },
  ],
};

