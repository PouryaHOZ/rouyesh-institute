import { DocumentCheckIcon, LinkIcon, NoSymbolIcon, QueueListIcon } from "@heroicons/react/24/outline"

export function TranslationTableSkeleton() {
    return (<table className="table-fixed shadow-md rounded-2xl border-2 border-gray-100 text-right border-spacing-10 border-separate">
        <thead className="table-header-group border-b-2 border-indigo-200 shadow-sm">
            <tr>
            <th className="table-cell"/>
            <th className="table-cell">نام و نام خانوادگی</th>
            <th className="table-cell">شماره موبایل</th>
            <th className="table-cell">نوع درخواست</th>
            <th className="table-cell">زبان مبدا</th>
            <th className="table-cell">زبان مقصد</th>
            <th className="table-cell">فایل</th>
            <th className="table-cell">نشانه گذاری</th>
            </tr>
        </thead><tbody>
            <TranslationTableRow/>
            <TranslationTableRow/>
            <TranslationTableRow/>
            <TranslationTableRow/>
            <TranslationTableRow/>
            </tbody></table>)
}

export function TranslationTableRow(){
    return(<tr><td className="animate-pulse h-[64px] w-[64px] bg-gray-200 rounded-2xl shadow-md"/>
    <td className="animate-pulse bg-gray-200 rounded-2xl shadow-md"/>
    <td className="animate-pulse bg-gray-200 rounded-2xl shadow-md"/>
    <td className="animate-pulse bg-gray-200 rounded-2xl shadow-md"/>
    <td className="animate-pulse bg-gray-200 rounded-2xl shadow-md"/>
    <td className="animate-pulse bg-gray-200 rounded-2xl shadow-md"/>
    <td><LinkIcon className="size-6"/></td>
    <td className="flex gap-1"><div className=" px-1 border-2 rounded-full p-1 border-red-500"><NoSymbolIcon className="size-6"/></div>
    <div className=" px-1 border-2 rounded-full p-1 border-yellow-500"><QueueListIcon className="size-6"/></div>
    <div className=" px-1 border-2 rounded-full p-1 border-emerald-500"><DocumentCheckIcon className="size-6"/></div>
    </td>
    </tr>)
}