import { checkFileExists, getFile } from "@/app/lib/actions";
import supabase from "@/app/lib/supabaseClient";
import Row from "./row";
import { roleToText } from "@/app/lib/definitions";

export default async function Table({ params }: { params: { [key: string]: string | string[] | undefined } | undefined }) {
    try {
      const page = Number(params?.p) || 1;
      const query = params?.q || null;
      const role = Number(params?.role || null);
      const N_OVER_EVERY_PAGE = Number(params?.count) || 5;
      const startRange = (page - 1) * N_OVER_EVERY_PAGE;
      const endRange = page * N_OVER_EVERY_PAGE-1;
      const {data:courseList, error:courseListError} = await supabase
          .from('courses')
          .select('*')
          .order('created_at', { ascending: false })
      if (courseListError) throw courseListError
  
      const queries = {
        users: (query ? `firstName.ilike.%${query}%, lastName.ilike.%${query}%` : 'firstName.neq.null'),
        role: `{${roleToText[role]}}`,
      };
  
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false })
        .filter ('role', 'cs', queries.role)
        .or(queries.users)
        .range(startRange, endRange)

      if (error) throw error;
  
      // Fetch the additional data for profile images and file URLs before rendering
      const profileImages = data && data.length>0 && await Promise.all(data.map(async (e) => {
        const profileImageSrc = await checkFileExists(e.id, 'profile-images') ?
          getFile(`profile-images/${e.id}`)!.publicUrl : '/img/noprofile.svg';
  
        return { e, profileImageSrc };
      }));
  
      return (
        <div className="w-screen border-2 border-slate-100 shadow-lg overflow-x-auto rounded-2xl"><table className="text-xs md:text-sm lg:text-lg whitespace-nowrap text-right border-spacing-6 border-separate">
          <thead className="shadow-sm">
            <tr>
              <th>پروفایل</th>
              <th>نام و نام خانوادگی</th>
              <th>تاریخ ثبت</th>
              <th>نقش ها</th>
              <th>دوره ها</th>
              <th>تحصیلات</th>
              <th>شماره تماس</th>
              <th>ایمیل</th>
              <th>تاریخ تولد</th>
              <th>آدرس</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {profileImages && profileImages.map(({ e, profileImageSrc }, i) => (
              <Row e={e} key={i} existingCoursesList={courseList} profileImageSrc={profileImageSrc} />
            ))}
          </tbody>
        </table></div>
      );
    } catch (error) {
      console.error(error);
      return <div>اشکالی در دریافت اطلاعات پیش آمده!</div>;  // Add a fallback UI for errors
    }
  }