import UserDashboard from "../ui/dashboard/user-dashboard";
import AdminDashboard from "../ui/dashboard/admin-dashboard";
import { cookies } from "next/dist/server/request/cookies";


export default async function Dashboard() {
    const cookie = await cookies()
    const role = cookie.has('user')?JSON.parse(cookie.get('user')!.value).role:'';
    return (<>{
         role.includes("admin")?(<AdminDashboard/>):(<UserDashboard/>)
    }</>)
}
