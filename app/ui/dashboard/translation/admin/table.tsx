import supabase from "@/app/lib/supabaseClient";
import Row from './row'
import { checkFileExists, getFile } from "@/app/lib/actions";



export default async function Table({ params }: { params: { [key: string]: string | string[] | undefined } | undefined }) {
  try {
    const page = Number(params?.p) || 1;
    const query = params?.q || null;
    const translateType = Number(params?.type);
    const translateFrom = Number(params?.from);
    const translateTo = Number(params?.to);
    const translateFlag = Number(params?.flag);
    const N_OVER_EVERY_PAGE = Number(params?.count) || 5;
    const startRange = (page - 1) * N_OVER_EVERY_PAGE;
    const endRange = page * N_OVER_EVERY_PAGE-1;

    const queries = {
      users: query ? `firstName.ilike.%${query}%, lastName.ilike.%${query}%` : 'firstName.neq.null',
      translationReq: [
        translateType ? [translateType-1]:[0,1,2,3],
        translateFrom ? [translateFrom-1]:[0,1,2,3],
        translateTo ? [translateTo-1]:[0,1,2,3],
        translateFlag ? [translateFlag-1]:[0,1,2,3]
      ]
    };

    const { data, error } = await supabase
      .from('translationReq')
      .select('*, users!inner (*)')
      .order('created_at', { ascending: false })
      .in('translateType',queries.translationReq[0])
      .in('translateFrom',queries.translationReq[1])
      .in('translateTo',queries.translationReq[2])
      .in('flag',queries.translationReq[3])
      .or(queries.users, { foreignTable: 'users' })
      .range(startRange, endRange)
    if (error) throw error;

    // Fetch the additional data for profile images and file URLs before rendering
    const profileImages = data && data.length>0 && await Promise.all(data.map(async (e) => {
      const profileImageSrc = await checkFileExists(e.users.id, 'profile-images') ?
        getFile(`profile-images/${e.users.id}`)!.publicUrl : '/img/noprofile.svg';

      const translateFileSrc = await checkFileExists(e.reqId, 'translateReq') ?
        getFile(`translateReq/${e.reqId}`)!.publicUrl : '';

      return { e, profileImageSrc, translateFileSrc };
    }));

    return (
      <div className="w-screen shadow-lg border-2 border-slate-100 overflow-x-auto rounded-2xl"><table className="text-xs md:text-sm lg:text-lg whitespace-nowrap text-right border-spacing-6 border-separate">
        <thead className="shadow-sm">
          <tr>
            <th>پروفایل</th>
            <th>نام و نام خانوادگی</th>
            <th>تاریخ ثبت</th>
            <th>نوع درخواست</th>
            <th>زبان مبدا</th>
            <th>زبان مقصد</th>
            <th>فایل</th>
            <th>نشانه گذاری</th>
            <th>توضیحات</th>
          </tr>
        </thead>
        <tbody className="text-gray-700">
          {profileImages && profileImages.map(({ e, profileImageSrc, translateFileSrc }, i) => (
            <Row e={e} key={i} profileImageSrc={profileImageSrc} translateFileSrc={translateFileSrc} />
          ))}
        </tbody>
      </table></div>
    );
  } catch (error) {
    console.error(error);
    return <div>Error loading data</div>;  // Add a fallback UI for errors
  }
}
