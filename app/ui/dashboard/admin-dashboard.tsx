import { Suspense } from "react";
import OnListTranslations from "./admin/on-list-translations";
import OnListLivestreams from "./admin/on-list-livestreams";
import NewTranslations from "./admin/new-translations";
export default async function AdminDashboard() {
    return(<div className="flex top-1/2 -translate-y-1/2 relative gap-5 flex-wrap justify-center mt-20 md:mt-0">
    <Suspense><OnListTranslations/></Suspense>
    <div className="flex flex-col gap-5 h-96"><Suspense><OnListLivestreams/></Suspense>
    <Suspense><NewTranslations/></Suspense></div>


    </div>)
}