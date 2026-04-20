export type DropdownItem = {
  label: string;
  href?: string;
  isRed?: boolean;
  isBold?: boolean;
  subItems?: DropdownItem[];
};
