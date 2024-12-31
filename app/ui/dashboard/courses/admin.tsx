import supabase from "@/app/lib/supabaseClient";
import CourseList from "./course-list";
import Livestream from "./livestream";
import { Suspense } from "react";

export default async function AdminCourses() {
    try{
    const {data:courseList,error:courseListError} = await supabase.from('courses').select('*').order('created_at', { ascending: false })
    if (courseListError) throw courseListError
    const {data:Teachers, error:teachersError} = await supabase
                                    .from('users')
                                    .select('firstName, lastName, id')
                                    .contains('role', ['teacher'])
    if(teachersError) throw teachersError
    
    return(<div className="w-full h-full bg-rose-50 pt-20 flex flex-col">
        <Suspense><CourseList courseList={courseList} teachers={Teachers}/></Suspense>
        <Suspense><Livestream courseList={courseList}/></Suspense>
        </div>)
    }catch(e){console.error(e)}
}