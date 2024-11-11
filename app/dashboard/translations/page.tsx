import TranslationReqForm from '@/app/ui/dashboard/translation/form'
export default function Dashboard() {
    const translationRequests = [
        {
            title:'ترجمه مدرک دپیلم تجربی',
            status:1,
        },{
            title:'ترجمه ریز نمرات تجربی',
            status:2,
        },{
            title:'ترجمه کارت پایان خدمت',
            status:0,
        }
    ]
    const statusNumbertoString = (status: number)=>{
        switch(status){
            case 0:
                return 'غیر قابل انجام';
            case 1:
                return 'در صف ترجمه';
            case 2:
                return 'ترجمه شده و قابل دریافت'
            default:
                return 'شرایط نامشخص';
        }
    }
    const statusNumbertoClass = (status:number)=>{
        switch(status){
            case 0:
                return ' bg-red-50 border-red-200 ';
            case 1:
                return ' bg-amber-50 border-amber-200 ';
            case 2:
                return ' bg-emerald-50 border-emerald-200 ';
        }
    }
    return (
        <div className="font-bold p-5 flex flex-col justify-around h-full">
            <div className="flex flex-col gap-5">
                <h1 className="text-3xl border-b-4 pb-2 border-b-lime-300 w-fit">درخواست ها</h1>
                <div className="flex flex-wrap gap-2">{translationRequests.map((e,i)=>{
                    return (<div key={"translation-request-item-"+i} className={statusNumbertoClass(e.status) + ' border-4 p-3 rounded-2xl'}>
                        <h1 className="text-2xl">{e.title}</h1>
                        <h2 className="text-lg">{statusNumbertoString(e.status)}</h2>
                    </div>)
                })}</div>
            </div>
            <div className="flex flex-col gap-5">
                <h1 className="text-3xl border-b-4 pb-2 border-b-indigo-300 w-fit">ثبت درخواست ترجمه</h1>
                <TranslationReqForm/>
            </div>
        </div>
    )
}