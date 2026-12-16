export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export const siteConfig = {
  name: "Gautam Parmar",
  initials: "GP",
  title: "Data Analyst | Excel Specialist",
  roleWithTeaching: "Computer Faculty | Data Analyst",
  location: "Palanpur, Gujarat, India",
  shortLocation: "Palanpur, Gujarat",
  organization: "Institute of Advanced Network Technology (IANT), Palanpur",
  shortOrganization: "IANT Palanpur",
  employmentPeriod: "April 2022 – Present",
  since: "April 2022",
  objective:
    "Turning raw data into meaningful business insights through Excel, data cleaning, reporting and visualization.",
  // Extracted portrait from user reference image
  profileImage: "/images/gautam-portrait.jpg" as string | null,
  // Configure your live profile links and email address before deploying.
  // Empty string indicates a configurable placeholder link.
  contact: {
    emailConfigured: true,
    emailAddress: "gautam.tech27@gmail.com",
    fiverrUrl: "https://www.fiverr.com/s/Emdy2re",
    linkedinUrl: "",
  },
  seo: {
    title: "Gautam Parmar — Data Analyst & Excel Specialist | Portfolio",
    description:
      "Portfolio of Gautam Parmar, Data Analyst, Excel Specialist, and Computer Faculty in Palanpur, Gujarat. Explore Excel data cleaning, spreadsheet formatting, dashboards, and business reporting sample projects.",
    siteUrl: "https://example.com",
  },
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];
