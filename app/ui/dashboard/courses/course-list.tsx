import CourseElement from "./course-element"
import Form from "./new-course-form"

export default function CourseList({courseList}:{courseList:any[]|null}) {
    
    return(<div className="flex flex-col gap-5 bg-rose-50"><p className="text-3xl font-normal border-b-4 border-sky-500 w-fit mr-3">لیست کلاس ها:</p>
    <div className="flex flex-wrap gap-5">{courseList && courseList.length>0 ? courseList.map((e,i)=>{
            return <CourseElement e={e} key={"course-box-"+i}/>
    }): <p className="text-rose-500 text-5xl text-center">هیچ کلاسی وجود ندارد</p>}</div>

    <p className="text-xl font-bold mr-3 mt-24">افزودن کلاس:</p>
    <Form/>
    </div>)
}