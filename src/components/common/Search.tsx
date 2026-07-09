import { FiSearch } from "react-icons/fi";
import Sort from "./Sort";

const Search = () => {
  return (
    <div className="px-8 pb-4">
      <div className="flex w-full">
        <div className="flex flex-1 items-center border rounded-md mr-4">
          <FiSearch className="text-gray-40"/>
          <input
            type="text"
            placeholder="Search Database"
            className="flex-1 outline-none"
          >
          </input>
        </div>
        <div className="flex-1">
          <Sort />
        </div>
      </div>
    </div>

  );
}

export default Search;