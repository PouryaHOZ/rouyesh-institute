export default function TranslationReqForm(){
    return(<form className="flex items-stretch flex-col flex-wrap gap-5 bg-sky-200 rounded-xl shadow-lg p-5 text-lg">
        <div className="flex flex-wrap gap-5 justify-center">
        <select name="TranslationChoice" defaultValue="0" className="bg-white border-4 border-sky-400 rounded-2xl py-2 px-4 shadow-md hover:bg-sky-50 focus:ring focus:ring-sky-300">
            <option value="0">ترجمه اسناد</option>
            <option value="1">ترجمه مدارک</option>
            <option value="2">ترجمه مقالات</option>
            <option value="3">ترجمه غیره</option>
        </select>
        <label> ترجمه از: <select name="TranslateFrom" defaultValue="4" className="bg-white border-4 border-sky-400 rounded-2xl py-2 px-4 shadow-md hover:bg-sky-50 focus:ring focus:ring-sky-300">
            <option value="0">انگلیسی</option>
            <option value="1">ترکی</option>
            <option value="2">آلمانی</option>
            <option value="3">فرانسوی</option>
            <option value="4">فارسی</option>
        </select></label>
        <label> ترجمه به: <select name="TranslateTo" defaultValue="0" className="bg-white border-4 border-sky-400 rounded-2xl py-2 px-4 shadow-md hover:bg-sky-50 focus:ring focus:ring-sky-300">
            <option value="0">انگلیسی</option>
            <option value="1">ترکی</option>
            <option value="2">آلمانی</option>
            <option value="3">فرانسوی</option>
            <option value="4">فارسی</option>
        </select></label>
        <button className="bg-white hover:bg-sky-50 py-2 px-4 border-sky-400 border-4 rounded-2xl shadow-md focus:ring focus:ring-sky-300" type='submit'>ارسال</button>
        </div>
        <label>آپلود فایل: <input type="file"/></label>
        <textarea name="description" placeholder="توضیحات" className="bg-white hover:bg-sky-50 py-2 px-4 border-sky-400 border-4 rounded-2xl shadow-md accent-sky-300"></textarea>
    </form>)
}