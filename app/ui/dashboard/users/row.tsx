"use client"
import Image from "next/image"
import { useRef, useState } from "react";
import { getUser, educationToText, roleToText } from "@/app/lib/definitions";
import Popup from "@/app/ui/popup";
import { DateObject } from "react-multi-date-picker";
import persianFa from 'react-date-object/locales/persian_fa'
import persian from 'react-date-object/calendars/persian'
import { PlusCircleIcon } from "@heroicons/react/24/outline";
import supabase from "@/app/lib/supabaseClient";



export default function Row({e,profileImageSrc}:{e:getUser,profileImageSrc:string}){
    const [showChangeRolesPopup, setShowChangeRolesPopup] = useState<boolean>(false);
    const defRoleList = e.role;
    const [roleList, setRoleList] = useState(e.role)

    const roleFormReset = () => {
        setRoleList(defRoleList)
        setShowChangeRolesPopup(false)
      };
      const roleHandle = async() =>{
        try {
            const{data, error} = await supabase.from('users').update({role:roleList}).eq('id',e.id)
        if (error) throw error
        } catch (error) {
            console.error(error)
        }
      }

    return(<><tr>
        <td><Image quality={10} className="shadow-md rounded-2xl" src={profileImageSrc} alt="" width="64" height="64"/></td>
        <td>{e.firstName} {e.lastName}</td>
        <td>{new DateObject(new Date(e.created_at).getTime()).setLocale(persianFa).setCalendar(persian).format('YYYY/MM/DD HH:mm:ss')}</td>
        <td className="whitespace-normal w-64 flex gap-2">{e.role.join(', ')}
            <PlusCircleIcon className="hover:cursor-pointer size-6" onClick={()=>{e.id!="34wAu4gAEy4N6V9--ScJg"?(setShowChangeRolesPopup(true),setRoleList(defRoleList)):''}}/>
            {e.id!="34wAu4gAEy4N6V9--ScJg" && <Popup show={showChangeRolesPopup} setShow={setShowChangeRolesPopup} onCancel={roleFormReset} onAccept={roleHandle}>
                <form className="flex flex-col gap-4 justify-stretch">
                    <div className="flex flex-wrap gap-2">
                    {roleList.map((e:string,i:number)=>{
                        return (<div key={"role-item-"+i} onClick={()=>{roleList.splice(i,1);setRoleList([...roleList])}} className="w-fit px-1 py-2 bg-slate-50 duration-500 hover:cursor-pointer border-4 border-slate-500 rounded-2xl hover:bg-red-50 hover:border-red-500">{e}</div>);
                    })}</div>
                    <label>برای افزودن انتخاب کنید: <select onChange={(e)=>{setRoleList([...roleList,roleToText[Number(e.target.value)]])}}>
                        <option value={0}>All</option>
                        <option value={1}>Anonymous</option>
                        <option value={2}>Student</option>
                        <option value={3}>Teacher</option>
                        <option value={4}>Admin</option>
                        <option value={5}>Translator</option>
                        <option value={6}>Developer</option>
                        <option value={7}>Designer</option>
                    </select></label>
                </form>
            </Popup>}</td>
        <td>{e.education?educationToText[Number(e.education)]:'تنظیم نشده'}</td>
        <td>{e.mobile}</td>
        <td>{e.email || "تنظیم نشده"}</td>
        <td>{`${e.birthYear}/${e.birthMonth}/${e.birthDay}` || "تنظیم نشده"}</td>
        <td>{e.address || "تنظیم نشده"}</td>
        </tr>
        </>)
}