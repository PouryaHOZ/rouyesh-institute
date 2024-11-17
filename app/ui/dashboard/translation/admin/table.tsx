import supabase from "@/app/lib/supabaseClient";
import Row from './row'
import { checkFileExists, getFile } from "@/app/lib/actions";


export async function flag(flag:number, userId:string){
    try{
        const error = (await supabase.from('translationReq').update({flag:flag}).eq('userId',userId)).error
        if (error) throw error
        return true;
    }catch(error){
        console.error(error)
        return false;
    }
}

export default async function Table({N_OVER_EVERY_PAGE}:{N_OVER_EVERY_PAGE:number}){
    try{
    const {data, error} = await supabase.from('translationReq').select('*, users(*)').order('created_at', { ascending: false }).limit(N_OVER_EVERY_PAGE);
    if (error) throw error
    return(<table className="table-fixed shadow-md rounded-2xl border-2 border-gray-100 text-right border-spacing-10 border-separate">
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
        </thead>
        <tbody className="table-row-group text-gray-700">{data.map(async (e,i)=>{
            const profileImageSrc = await checkFileExists(e.users.id,'profile-images')? getFile(`profile-images/${e.users.id}`)!.publicUrl:'/img/noprofile.svg'
            const translateFileSrc = await checkFileExists(e.reqId,'translateReq')? getFile(`translateReq/${e.reqId}`)!.publicUrl:''
            return <Row e={e} key={i} profileImageSrc={profileImageSrc} translateFileSrc={translateFileSrc}/>
        })}</tbody>
    </table>)
    }catch(error){
        console.log(error)
    }
}