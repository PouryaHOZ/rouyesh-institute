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
    roleFilter: Number(params.get('role')) || 0,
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
    params.set('role', filterState.roleFilter.toString());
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
          <label>نقش: <select
              onChange={(e) => filterChangeHandle(e)}
              className="bg-slate-100 rounded-2xl py-2 px-4"
              value={filterState.roleFilter}
              name="roleFilter"
            >
            <option value={0}>All</option>
            <option value={1}>Anonymous</option>
            <option value={2}>Student</option>
            <option value={3}>Teacher</option>
            <option value={4}>Admin</option>
            <option value={5}>Translator</option>
            <option value={6}>Developer</option>
            <option value={7}>Designer</option>
            </select></label>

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
