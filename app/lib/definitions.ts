export interface DropdownItem {
    title: string;
    type?: boolean;
    children?: DropdownItem[]; // Use DropdownItem for children to allow nesting
    href?: string;
}

export const flagsToClassName: { [key: number]: string } = {
    0: 'bg-slate-100 border-slate-200',
    1: 'bg-red-50 border-red-200',
    2: 'bg-amber-50 border-amber-200',
    3: 'bg-emerald-50 border-emerald-200',
}

export const flagsToString: { [key: number]: string } = {
    0: 'در انتطار...',
    1: 'رد شده!',
    2: 'در صف قرار گرفته',
    3: 'تکمیل شده!',
}

export const translateTypes: { [key: number]: string } = {
    0: "ترجمه اسناد",
    1: "ترجمه مدارک",
    2: "ترجمه مقالات",
    3: "ترجمه غیره",
};

export const translateLangs: { [key: number]: string } = {
    0: "انگلیسی",
    1: "ترکی",
    2: "آلمانی",
    3: "فرانسوی",
    4: "فارسی",
}

export type getUser = {
    id: string;
      firstName?: string;
      lastName?: string;
      mobile: number;
      birthDay?: number;
      birthMonth?: number;
      birthYear?: number;
      education?: number;
      address?: string;
      rememberMe: boolean;
      email?:string;
      profileImage?:string;
      created_at: string;
    role: string[];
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