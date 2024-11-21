import supabase from "@/app/lib/supabaseClient";
import CourseList from "./course-list";
import Livestream from "./livestream";

export default async function AdminCourses() {
    const {data:courseList,error} = await supabase.from('courses').select('*').order('created_at', { ascending: false })
    return(<div className="w-full h-full bg-rose-50 pt-20 flex flex-col gap-10">
        <CourseList courseList={courseList}/>
        <Livestream courseList={courseList}/>
        </div>)
}