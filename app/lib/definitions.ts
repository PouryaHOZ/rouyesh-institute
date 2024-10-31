export interface DropdownItem {
    title: string;
    type?: boolean;
    children?: DropdownItem[]; // Use DropdownItem for children to allow nesting
    href?: string;
}

export type DropdownList = DropdownItem[];