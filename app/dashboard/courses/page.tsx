import AdminCourses from "@/app/ui/dashboard/courses/admin";
import UserCourses from "@/app/ui/dashboard/courses/user";
import { cookies } from "next/headers";

export default async function Translations() {
    const cookie = await cookies()
    const role = cookie.has('user')?JSON.parse(cookie.get('user')!.value).role:'';
    return (<>{
         role.includes("admin")?(<AdminCourses/>):(<UserCourses/>)
    }</>)
}