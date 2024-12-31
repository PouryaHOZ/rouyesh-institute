'use client'
import Popup from "@/app/ui/popup";
import { FunnelIcon } from "@heroicons/react/24/outline";
import { usePathname, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { useDebouncedCallback } from 'use-debounce';
import { useRouter } from "next/navigation";

export default function Search() {
  const router = useRouter();
  const [popupState, setPopupState] = useState(false);


  const searchParams = useSearchParams();
  const pathname = usePathname();
  const params = new URLSearchParams(searchParams.toString());
  const [searchTerm, setSearchTerm] = useState(params.get('q') || '');
  const filterStateNow = {
    typeFilter: Number(params.get('type')) || 0,
    fromLangFilter: Number(params.get('from')) || 0,
    toLangFilter: Number(params.get('to')) || 0,
    flagFilter: Number(params.get('flag')) || 0,
    countFilter: Number(params.get('count')) || 0,
  };
  const [filterState, setFilterState] = useState(filterStateNow);
  const filterFormRef = useRef<HTMLFormElement>(null);

  const handleSearch = useDebouncedCallback((term: string) => {
    if (term) {
      params.set('q', term);
    } else {
      params.delete('q');
    }
    router.push(`${pathname}?${params.toString()}`);
  }, 300);

  const handleFilter = () => {
    params.set('flag', filterState.flagFilter.toString());
    params.set('from', filterState.fromLangFilter.toString());
    params.set('to', filterState.toLangFilter.toString());
    params.set('type', filterState.typeFilter.toString());
    params.set('count', filterState.countFilter.toString());
    // Update URL without reloading the page
    router.push(`${pathname}?${params.toString()}`);
  };

  const filterChangeHandle = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilterState({ ...filterState, [e.target.name]: Number(e.target.value) });
  };

  const filterFormReset = () => {
    if (filterFormRef.current) {
      filterFormRef.current.reset();
      setFilterState(filterStateNow);
    }
  };

  return (
    <>
      <div className="flex gap-2 w-full justify-center items-center">
        <input
          type="search"
          placeholder="جست و جو"
          value={searchTerm}
          className="w-1/2 border-2 border-gray-100 rounded-lg shadow-sm p-2 text-xl"
          onChange={(e) => {setSearchTerm(e.target.value); handleSearch(e.target.value);}}
        />
        <FunnelIcon
          onClick={() => { setPopupState(true); }}
          className="size-9 hover:cursor-pointer hover:opacity-50 duration-500"
        />
      </div>

      {/* Filter Popup */}
      <Popup show={popupState} setShow={setPopupState} onAccept={handleFilter} onCancel={filterFormReset}>
        <h1 className="text-2xl font-bold text-center border-b-2 border-gray-100 mb-10">فیلتر</h1>

        <form ref={filterFormRef} className="flex flex-col gap-4 justify-stretch">
          <label>نوع ترجمه:
            <select
              onChange={(e) => filterChangeHandle(e)}
              className="bg-slate-100 rounded-2xl py-2 px-4"
              value={filterState.typeFilter}
              name="typeFilter"
            >
              <option value={0}>همه</option>
              <option value={1}>ترجمه اسناد</option>
              <option value={2}>ترجمه مدارک</option>
              <option value={3}>ترجمه مقالات</option>
              <option value={4}>ترجمه غیره</option>
            </select>
          </label>

          <label>زبان مبدأ:
            <select
              onChange={(e) => filterChangeHandle(e)}
              className="bg-slate-100 rounded-2xl py-2 px-4"
              value={filterState.fromLangFilter}
              name="fromLangFilter"
            >
              <option value={0}>همه</option>
              <option value={1}>انگلیسی</option>
              <option value={2}>ترکی</option>
              <option value={3}>آلمانی</option>
              <option value={4}>فرانسوی</option>
              <option value={5}>فارسی</option>
            </select>
          </label>

          <label>زبان مقصد:
            <select
              onChange={(e) => filterChangeHandle(e)}
              className="bg-slate-100 rounded-2xl py-2 px-4"
              value={filterState.toLangFilter}
              name="toLangFilter"
            >
              <option value={0}>همه</option>
              <option value={1}>انگلیسی</option>
              <option value={2}>ترکی</option>
              <option value={3}>آلمانی</option>
              <option value={4}>فرانسوی</option>
              <option value={5}>فارسی</option>
            </select>
          </label>

          <label>نشانه گذاری:
            <select
              onChange={(e) => filterChangeHandle(e)}
              className="bg-slate-100 rounded-2xl py-2 px-4"
              value={filterState.flagFilter}
              name="flagFilter"
            >
              <option value={0}>همه</option>
              <option value={1}>بدون نشانه گذاره</option>
              <option value={2}>رد شده</option>
              <option value={3}>در صف</option>
              <option value={4}>تایید شده</option>
            </select>
          </label>

          <label>
            تعداد ردیف های هر صفحه:
            <select
              onChange={(e) => filterChangeHandle(e)}
              className="bg-slate-100 rounded-2xl py-2 px-4"
              value={filterState.countFilter}
              name="countFilter">
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </label>
        </form>
      </Popup>
    </>
  );
}
