
const MetaDataForm = () => {
  return(
    <div className="flex flex-col">
      <div className="grid grid-cols-2 gap-4 px-8 py-6">
        {/* LEFT COLUMN - top left */}
        <div className="flex flex-col">
          <label htmlFor="title" className="text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            id="title"
            type="text"
            placeholder="ex. Sophia Policy"
            className="mt-1 p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-mauve-200 focus:outline-none"
          />
        </div>

        {/* RIGHT COLUMN - top right */}
        <div className="flex flex-col">
          <label htmlFor="department" className="text-sm font-medium text-gray-700 ">
            Department
          </label>
          <select
            id="department"
            className="mt-1 p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-mauve-200 focus:outline-none">
            <option>Research and Development</option>
            <option>Human Resources</option>
            <option>Finance</option>
            <option>Marketing</option>
            <option>Events</option>
          </select>
        </div>

        {/* LEFT COLUMN - middle left */}
        <div className="flex flex-col">
          <label htmlFor="tags" className="text-sm font-medium text-gray-700">
            Year
          </label>
          <input
            id="tags"
            type="text"
            placeholder="ex. 2026"
            className="mt-1 p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-mauve-200 focus:outline-none"
          />
        </div>

        {/* RIGHT COLUMN - bottom right */}
        <div className="flex flex-col row-span-2">
          <label htmlFor="rightInput2" className="text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            id="rightInput2"
            placeholder="ex. Brief summary of the document"
            className="mt-1 p-2 border border-gray-300 rounded-md h-full focus:ring-1 focus:ring-mauve-200 focus:outline-none"
          />
        </div>

        {/* LEFT COLUMN - bottom left */}
        <div className="flex flex-col md:col-span-1">
          <label htmlFor="desc" className="text-sm font-medium text-gray-700">
            Project
          </label>
          <textarea
            id="desc"
            placeholder="ex. Case Clash"
            className="mt-1 p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-mauve-200 focus:outline-none"
          />
        </div>
      </div>
      <div className="flex justify-end items-center px-8 py-3 gap-3">
        <button className="px-8 py-2 bg-[#e7e7e4] font-semibold rounded-md">Cancel</button>
        <button className="px-8 py-2 bg-amber-300 font-bold rounded-md"> Submit</button>
      </div>
    </div>
  );
}

export default MetaDataForm;