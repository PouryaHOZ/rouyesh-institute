export interface DropdownItem {
    title: string;
    type?: number;
    children?: DropdownItem[]; // Use DropdownItem for children to allow nesting
    href?: string;
}

export type DropdownList = DropdownItem[];