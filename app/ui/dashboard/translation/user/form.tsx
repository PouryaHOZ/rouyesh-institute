'use client'

import { uploadFile } from "@/app/lib/actions";
import { getUser } from "@/app/lib/definitions";
import supabase from "@/app/lib/supabaseClient";
import { showSuccessPopup } from "@/app/utils/consoleErrorOverride";
import { nanoid } from "nanoid";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function TranslationReqForm({userId}:{userId:string}){
    const [translateType, setTranslateType] = useState(0);
    const [translateFrom, settranslateFrom] = useState(4);
    const [translateTo, settranslateTo] = useState(0);
    const [translateSource, setTranslateSource] = useState<FileList |null>(null);
    const [translateDescription, settranslateDescription] = useState<string | null>(null);
    const Router = useRouter()
    
    const formSubmit = async(e:React.FormEvent)=>{
        e.preventDefault()
        console.log('running')
        try {
        if (!translateSource || !translateDescription) {
            throw 'تکمیل تمام فرم الزامی است'
        }
        const userData:getUser = (await supabase.from('users').select('*').eq('id', userId).single()).data
        if (!userData.address || !userData.birthDay || !userData.birthMonth || !userData.birthYear || !userData.education || !userData.firstName || !userData.lastName || !userData.mobile){
            Router.push('/auth/login/completion')
            throw 'تکمیل تمام اطلاعات کاربری الزامی است';
        }
        if(!translateType || !translateFrom || !translateTo || !translateDescription || !translateSource) throw 'تکمیل تمام فرم الزامی است'
        if(translateSource.length===0) throw 'انتخاب فایل الزامی است'
        if(translateSource.length>1) throw 'فقط یک فایل انتخاب کنید'
        if(translateSource[0].size>5000000) throw 'اندازه فایل باید کمتر از 5 مگابایت باشد'
        if(translateDescription.length>200) throw 'توضیحات باید کمتر از 200 کاراکتر باشد'
        if(translateDescription.length<5) throw 'توضیحات باید بیشتر از 5 کاراکتر باشد'

        const reqId = nanoid();
        const reqObject = {
            translateType:translateType,
            translateFrom:translateFrom,
            translateTo:translateTo,
            translateDescription:translateDescription,
            reqId:reqId,
            userId:userId,
        }
        const fileUpload = uploadFile(translateSource![0], (`translateReq/${reqId}`))
        if (!fileUpload) throw 'ناتوانی در آپلود فایل'
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const {data, error} = await supabase.from('translationReq').insert(reqObject);
        showSuccessPopup('با موفقیت درخواست انجام شد!')
        if (error) throw error;
        } catch (error) {
            console.error(error);
        }

    }
    return(<form onSubmit={formSubmit} className="flex items-stretch flex-col flex-wrap gap-5 bg-sky-200 rounded-xl shadow-lg p-5 text-lg">
        <div className="flex flex-wrap gap-5 justify-center">
        <select required name="TranslationChoice" onChange={(e)=>setTranslateType(parseInt(e.target.value))} defaultValue="0" className="bg-white border-4 border-sky-400 rounded-2xl py-2 px-4 shadow-md hover:bg-sky-50 focus:ring focus:ring-sky-300">
            <option value="0">ترجمه اسناد</option>
            <option value="1">ترجمه مدارک</option>
            <option value="2">ترجمه مقالات</option>
            <option value="3">ترجمه غیره</option>
        </select>
        <label> ترجمه از: <select required name="TranslateFrom" onChange={(e)=>settranslateFrom(parseInt(e.target.value))} defaultValue="4" className="bg-white border-4 border-sky-400 rounded-2xl py-2 px-4 shadow-md hover:bg-sky-50 focus:ring focus:ring-sky-300">
            <option value="0">انگلیسی</option>
            <option value="1">ترکی</option>
            <option value="2">آلمانی</option>
            <option value="3">فرانسوی</option>
            <option value="4">فارسی</option>
        </select></label>
        <label> ترجمه به: <select required name="TranslateTo" onChange={(e)=>settranslateTo(parseInt(e.target.value))} defaultValue="0" className="bg-white border-4 border-sky-400 rounded-2xl py-2 px-4 shadow-md hover:bg-sky-50 focus:ring focus:ring-sky-300">
            <option value="0">انگلیسی</option>
            <option value="1">ترکی</option>
            <option value="2">آلمانی</option>
            <option value="3">فرانسوی</option>
            <option value="4">فارسی</option>
        </select></label>
        <button className="bg-white hover:bg-sky-50 py-2 px-4 border-sky-400 border-4 rounded-2xl shadow-md focus:ring focus:ring-sky-300" type='submit'>ارسال</button>
        </div>
        <label>آپلود فایل: <input onChange={e=>setTranslateSource(e.target.files)} className="max-w-[80vw]" required type="file"/></label>
        <textarea required onChange={e=>settranslateDescription(e.target.value)} name="description" placeholder="توضیحات" className="bg-white hover:bg-sky-50 py-2 px-4 border-sky-400 border-4 rounded-2xl shadow-md resize-none accent-sky-300"></textarea>
    </form>)
}