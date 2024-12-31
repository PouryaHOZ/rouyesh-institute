export interface DropdownItem {
    title: string;
    type?: boolean;
    children?: DropdownItem[]; // Use DropdownItem for children to allow nesting
    href?: string;
}

export const educationToText: { [key: number]: string } = {
    0:"زیر دیپلم",
    1: "دیپلم",
    2: "لیسانس",
    3: "فوق لیسانس",
    4: "دکتری",
    5: "فوق دکتری",
}

export const roleToText: string[] = ['','anonymous','student', 'teacher', 'admin', 'translator', 'developer', 'designer']

export const flagsToClassName: { [key: number]: string } = {
    0: 'bg-slate-100 border-slate-500',
    1: 'bg-red-100 border-red-500',
    2: 'bg-amber-100 border-amber-500',
    3: 'bg-emerald-100 border-emerald-500',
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

export type courseData = {
    course_id:string,
    title:string,
    details:string,
    language:number,
    gender:number,
    created_at:string,
    is_live:boolean,
    username_live:string,
    teacher_id:string,
    start_time:string,
    finish_time:string,
    is_online:boolean,
}

export const classLangs: string[] = ["انگلیسی", "ترکی", "آلمانی", "فرانسوی", "فارسی"];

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
    courses: string[];
}

export type updateUser = {
    id?: string;
      firstName?: string;
      lastName?: string;
      mobile?: number;
      birthDay?: number;
      birthMonth?: number;
      birthYear?: number;
      education?: number;
      address?: string;
      rememberMe?: boolean;
      email?:string;
      role?: string[];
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