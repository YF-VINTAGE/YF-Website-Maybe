
export interface NavItem {
  label: string;
  href: string;
  dropdown?: NavDropdown;
}

export interface NavDropdown {
  links: {
    category: string;
    items: { label: string; href: string }[];
  }[];
  featured?: {
    image: string;
    label: string;
    href: string;
  }[];
}
