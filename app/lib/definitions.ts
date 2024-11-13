export interface DropdownItem {
    title: string;
    type?: boolean;
    children?: DropdownItem[]; // Use DropdownItem for children to allow nesting
    href?: string;
}

export type getUser = {
    id: string;
      firstName?: string;
      lastName?: string;
      mobile: string;
      birthDay?: number;
      birthMonth?: number;
      birthYear?: number;
      education?: string;
      address?: string;
      rememberMe: boolean;
      email?:string;
      profileImage?:string
}

export type updateUser = {
    id?: string;
      firstName?: string;
      lastName?: string;
      mobile?: string;
      birthDay?: number;
      birthMonth?: number;
      birthYear?: number;
      education?: string;
      address?: string;
      rememberMe?: boolean;
      email?:string;
      profileImage?:string
}
export interface newUser {
    id: number,
    mobile: number,
    password: string,
}

export type DropdownList = DropdownItem[];

export interface BannerShowcaseItem {
    title: string;
    features: string[];
    href: string;
}

export interface CommentOverInstitute {
    name: string;
    position: string;
    comment: string;
    profile: string;
}

export interface dashboardNavBttnItem {
    name: string;
    href: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}