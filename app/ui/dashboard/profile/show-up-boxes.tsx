'use client'
import { getUser } from "@/app/lib/definitions"
import { Dispatch, SetStateAction, useState } from "react"
import DatePicker, { DateObject } from "react-multi-date-picker"
import persianFa from 'react-date-object/locales/persian_fa'
import persian from 'react-date-object/calendars/persian'
import { updateUserData } from "@/app/lib/actions"
import { uploadProfileImage } from "@/app/lib/actions"
import { showSuccessPopup } from "@/app/utils/consoleErrorOverride"

export default function ShowingUpBoxes({setPfpImageSrc, pfpImageFileInputRef, pfpImageSrc, showBoxes, setShowBoxes, userData, userId}:{showBoxes:number, pfpImageFileInputRef:React.RefObject<HTMLInputElement>, pfpImageSrc:string, setPfpImageSrc:Dispatch<SetStateAction<string>>, setShowBoxes:Dispatch<SetStateAction<number>>, userData: getUser, userId:string}){
    const [bDate, setBDate] =useState({birthDay:Number(userData.birthDay), birthMonth:Number(userData.birthMonth), birthYear:Number(userData.birthYear)})
    const [name, setName] = useState({firstName:userData.firstName,lastName:userData.lastName})
    const [email, setEmail] = useState({email:userData.email})
    const [mobile, setMobile] = useState({mobile:userData.mobile})
    const [address, setAddress] = useState({address:userData.address})
    const [edu, setEdu] = useState({education:userData.education})

    const birthDateCalendar = new DateObject()
    .setLocale(persianFa)
    .setCalendar(persian)
    .setDay(Number(userData.birthDay))
    .setMonth(Number(userData.birthMonth))
    .setYear(Number(userData.birthYear))

    return(<div style={{opacity:showBoxes!==0?'100%':'0%', pointerEvents:showBoxes!==0?'auto':'none'}}>
        <div className="bg-white z-50 flex-col items-start p-5 font-bold absolute right-1/2 translate-x-1/2 top-1/2 -translate-y-1/2 shadow-2xl rounded-2xl duration-500">
        <button className='text-red-500' onClick={()=>{setShowBoxes(0)}}>X</button>
        <div className="flex-col gap-2" style={{display:showBoxes===1?'flex':'none'}}>
            <label>نام: <input className="bg-sky-100 rounded-2xl p-2" onChange={(e)=>{setName(value=>({...value, firstName:e.target.value}))}} type='text' placeholder="نام" defaultValue={name.firstName}/></label>
            <label>نام خانوادگی: <input className="bg-sky-100 rounded-2xl p-2" onChange={(e)=>{setName(value=>({...value, lastName:e.target.value}))}} type='text' placeholder="نام خانوادگی" defaultValue={name.lastName}/></label>
            <button onClick={async()=>{try{await updateUserData({id:userId, userData:{firstName:name.firstName,lastName:name.lastName}});setShowBoxes(0);showSuccessPopup('با موفقیت ذخیره شد!');}catch(e){console.error(e)}}} type="submit">ذخیره</button>
        </div>
        <div className="flex-col gap-2" style={{display:showBoxes===2?'flex':'none'}}>
            <label>ایمیل: <input className="bg-sky-100 rounded-2xl p-2" type='email' placeholder="ایمیل" onChange={(e)=>{setEmail({email:e.target.value})}} defaultValue={email.email}/></label>
            <button onClick={async()=>{try{await updateUserData({id:userId, userData:email});setShowBoxes(0);showSuccessPopup('با موفقیت ذخیره شد!');}catch(e){console.error(e)}}} type="submit">ذخیره</button>
        </div>
        <div className="flex-col gap-2" style={{display:showBoxes===3?'flex':'none'}}>
        <label className="flex gap-2 flex-wrap justify-center">تاریخ تولد: 
        <DatePicker
        className="bg-sky-50 p-2 rounded-2xl"
        calendar={persian}
        locale={persianFa}
        value={birthDateCalendar}
        onChange={(date)=>{if (date) setBDate({birthDay:date.day,birthMonth:date.monthIndex,birthYear:date.year});}}
        /></label>
            <button onClick={async()=>{try{await updateUserData({id:userId, userData:bDate});setShowBoxes(0);showSuccessPopup('با موفقیت ذخیره شد!');}catch(e){console.error(e)}}} type="submit">ذخیره</button>
        </div>
        <div className="flex-col gap-2" style={{display:showBoxes===4?'flex':'none'}}>
        <label>میزان تحصیلات: <select onChange={(e)=>{setEdu({education:Number(e.target.value)})}} className="bg-sky-50 p-2 rounded-2xl" name="edu" defaultValue={userData.education}>
            <option value="0">زیر دیپلم</option>
            <option value="1">دیپلم</option>
            <option value="2">فوق دیپلم</option>
            <option value="3">لیسانس</option>
            <option value="4">فوق لیسانس</option>
            <option value="5">دکتری</option>
            <option value="6">پسا دکتری</option>
        </select></label>
            <button onClick={async()=>{try{await updateUserData({id:userId, userData:edu});setShowBoxes(0);showSuccessPopup('با موفقیت ذخیره شد!');}catch(e){console.error(e)}}} type="submit">ذخیره</button>
        </div>
        <div className="flex-col gap-2" style={{display:showBoxes===5?'flex':'none'}}>
            <input  onChange={(e)=>{setMobile({mobile:Number(e.target.value)})}} type='number' placeholder="09xx-xxx-xxxx" defaultValue={userData.mobile}/>
            <button onClick={async()=>{try{await updateUserData({id:userId, userData:mobile});setShowBoxes(0);showSuccessPopup('با موفقیت ذخیره شد!');}catch(e){console.error(e)}}} type="submit">ذخیره</button>
        </div>
        <div className="flex-col gap-2" style={{display:showBoxes===6?'flex':'none'}}>
            <textarea  onChange={(e)=>{setAddress({address:e.target.value})}} placeholder="محل سکونت" defaultValue={userData.address}/>
            <button onClick={async()=>{try{await updateUserData({id:userId, userData:address});setShowBoxes(0);showSuccessPopup('با موفقیت ذخیره شد!');}catch(e){console.error(e)}}} type="submit">ذخیره</button>
        </div>
        {/*<div className="flex flex-col gap-2" style={{display:showBoxes===7?'flex':'none'}}>
            <input ref={passwordOldRef} type="password" placeholder="رمزعبور الان"/>
            <input ref={passwordNewRef} type="password" placeholder="رمزعبور جدید"/>
            <input ref={passwordNewRepRef} type="password" placeholder="تکرار رمزعبور جدید"/>
            <button onClick={()=>{
                if (passwordOldRef.current?.value===userData.password){
                    if (passwordNewRef.current?.value === passwordOldRef.current?.value){
                        alert('رمزعبور جدید با رمزعبور قبلی یکسان است')
                    } else if (passwordNewRef.current?.value===passwordNewRepRef.current?.value){
                        userData.password = passwordNewRef.current?.value
                        setShowBoxes(0)
                    } else {
                        alert('رمزعبور ها یکسان نیستند')
                    }
                } else {
                    alert('رمزعبور صحیح نیست')
                }
            }} type="submit">ذخیره</button>
        </div>*/}
        <div className="flex-col gap-2" style={{display:showBoxes===8?'flex':'none'}}>
            <button>فعال سازی رمزعبور با شماره تماس</button>
            <button>فعال سازی رمزعبور با ایمیل</button>
        </div>
        <input className="hidden" ref={pfpImageFileInputRef}
             type="file"
             onChange={async(e)=>{
                if (e.target.files) try{
                await uploadProfileImage({id:userId, file:e.target.files![0]})
                setShowBoxes(0);
                showSuccessPopup('با موفقیت ذخیره شد!');
                setPfpImageSrc(pfpImageSrc.split('?t=').shift()+'?t='+Date.now());
                }catch(e){console.error(e)}
        }}/>
    </div>
    <div onClick={()=>{setShowBoxes(0)}} className="absolute top-0 z-10 bg-gray-300 bg-opacity-50 w-full h-full duration-500"/>
    </div>);
}
