export default function RequestForm(){
    return(
        <div className="flex flex-col gap-2 container mx-auto mt-10">
            <h1 className="w-fit pb-2 border-b-2 shadow-sm border-pink-300 font-bold text-2xl">درخواست ترجمه</h1>
        <form className="flex items-stretch flex-col flex-wrap gap-5 bg-pink-200 rounded-xl shadow-lg p-5 text-lg">
        <div className="flex flex-wrap gap-5 justify-center">
        <select name="TranslationChoice" defaultValue="0" className="bg-white border-4 border-pink-400 rounded-2xl py-2 px-4 shadow-md hover:bg-pink-50 focus:ring focus:ring-pink-300">
            <option value="0">ترجمه اسناد</option>
            <option value="1">ترجمه مدارک</option>
            <option value="2">ترجمه مقالات</option>
            <option value="3">ترجمه غیره</option>
        </select>
        <label> ترجمه از: <select name="TranslateFrom" defaultValue="4" className="bg-white border-4 border-pink-400 rounded-2xl py-2 px-4 shadow-md hover:bg-pink-50 focus:ring focus:ring-pink-300">
            <option value="0">انگلیسی</option>
            <option value="1">ترکی</option>
            <option value="2">آلمانی</option>
            <option value="3">فرانسوی</option>
            <option value="4">فارسی</option>
        </select></label>
        <label> ترجمه به: <select name="TranslateTo" defaultValue="0" className="bg-white border-4 border-pink-400 rounded-2xl py-2 px-4 shadow-md hover:bg-pink-50 focus:ring focus:ring-pink-300">
            <option value="0">انگلیسی</option>
            <option value="1">ترکی</option>
            <option value="2">آلمانی</option>
            <option value="3">فرانسوی</option>
            <option value="4">فارسی</option>
        </select></label>
        <button className="bg-white hover:bg-pink-50 py-2 px-4 border-pink-400 border-4 rounded-2xl shadow-md focus:ring focus:ring-pink-300" type='submit'>ارسال</button>
        </div>
        <textarea name="description" placeholder="توضیحات" className="bg-white hover:bg-pink-50 py-2 px-4 border-pink-400 border-4 rounded-2xl shadow-md accent-pink-300"></textarea>
    </form></div>)
}