import AdminSidenav from "./admin-sidenav";
import Sidenav from "./user-sidenav";
import { cookies } from "next/headers";

export default async function Translations() {
    const cookie = await cookies()
    const role = cookie.has('user')?JSON.parse(cookie.get('user')!.value).role:'';
    return (<>{
         role.includes("admin")?(<AdminSidenav/>):(<Sidenav/>)
    }</>)
}