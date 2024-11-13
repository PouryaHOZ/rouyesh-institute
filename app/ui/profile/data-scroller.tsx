'use client'
import {useState} from 'react'
import Image from 'next/image'
import ProfileImage from '@/public/img/noprofile.svg'
import ShowingUpBoxes from '@/app/ui/dashboard/profile/show-up-boxes'
import { getUser } from '@/app/lib/definitions'
import { signOut } from 'next-auth/react'
export default function DataScroller({userData, userId}:{userData:getUser, userId:string}){
    const [showBoxes, setShowBoxes] = useState<number>(0)
    return (<>
        {/* Jumping In Boxes */}
        <ShowingUpBoxes showBoxes={showBoxes} setShowBoxes={setShowBoxes} userData={userData} userId={userId}/>
        <div className="flex flex-col gap-2 items-center font-bold text-2xl mt-2">
            {/* Personal Information Section*/}
            <div className="flex w-80 flex-col gap-4 items-center font-bold text-lg border-2 border-gray-100 shadow-md rounded-2xl py-4">
                <Image className="size-32 border-b-2 border-gray-100 w-full shadow-sm" src={ProfileImage} alt="عکس پروفایل"/>
                <div className="flex flex-col w-full items-start mr-20 gap-6">
                    <button className="" onClick={()=>{setShowBoxes(1)}}>نام کامل</button>
                    <button className=""  onClick={()=>{setShowBoxes(2)}}>ایمیل</button>
                    <button className="" onClick={()=>{setShowBoxes(3)}}>تاریخ تولد</button>
                    <button className=""  onClick={()=>{setShowBoxes(4)}}>تحصیلات</button>
                    <button className=""  onClick={()=>{setShowBoxes(6)}}>محل سکونت</button>
                    <button className=""  onClick={()=>{setShowBoxes(5)}}>شماره تماس</button>
                </div>
            </div>
            {/* Account Settings */}
            <div className="flex w-80 flex-col gap-4 items-start pr-10 font-bold text-lg border-2 border-gray-100 shadow-md rounded-2xl py-4">
                <button  onClick={()=>{setShowBoxes(7)}}>تغییر رمز عبور</button>
                <button  onClick={()=>{setShowBoxes(8)}}>رمزعبور دو مرحله ای</button>
                <button  onClick={()=>{setShowBoxes(9)}}>تنظیمات اعلان ها</button>
            </div>
            {/* Logout/Account Management */}
            <div className="flex w-80 flex-col gap-4 items-start pr-10 font-bold text-lg border-2 border-gray-100 shadow-md rounded-2xl py-4">
                <button onClick={()=>{signOut()}}>خروج از حساب</button>
                <button onClick={()=>{setShowBoxes(11)}}>غیرفعال کردن حساب</button>
                <button className="text-red-500"  onClick={()=>{setShowBoxes(12)}}>حذف حساب</button>
            </div>
        </div>
        </>)
}