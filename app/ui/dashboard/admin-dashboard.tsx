import { Suspense } from "react";
import OnListTranslations from "./admin/on-list-translations";
export default async function AdminDashboard() {
    return(<Suspense><OnListTranslations/></Suspense>)
}