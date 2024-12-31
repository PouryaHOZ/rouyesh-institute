import supabase from "@/app/lib/supabaseClient";
import CourseElement from "./course-element"
import Form from "./new-course-form"
import { getProfileImageLink } from "@/app/lib/actions";

export default async function CourseList({courseList, teachers}:{courseList:any[]|null, teachers:any[]|null}) {
    
    return(<div className="flex flex-col gap-5 bg-rose-50"><p className="text-3xl font-normal border-b-4 border-sky-500 w-fit mr-3">لیست کلاس ها:</p>
    <div className="flex flex-wrap justify-center gap-5">{courseList && courseList.length>0 ? courseList.map(async (e,i)=>{
            try{
            const {data:teacherData, error:teacherDataError} = await supabase.from('users').select('firstName, lastName').eq('id',e.teacher_id).single();
            const teacherProfileImage = teacherDataError?null:await getProfileImageLink(e.teacher_id);
            //if (teacherDataError) throw teacherDataError;
            return <CourseElement e={e} key={"course-box-"+i} teacherData={teacherData} teacherProfileImage={teacherProfileImage} teachers={teachers}/>
            } catch(error) {console.error(error)}
    }): <p className="text-rose-500 text-5xl text-center">هیچ کلاسی وجود ندارد</p>}</div>

    <p className="text-xl font-bold mr-3 mt-24">افزودن کلاس:</p>
    <Form teachers={teachers}/>
    </div>)
}