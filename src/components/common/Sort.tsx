import { useState } from "react";
import { IoFilterOutline } from "react-icons/io5";

const Sort = () => {
  const filters = [
    {
      label: "Sort",
      options: ["Most Recent", "Name", "Date"]
    },
  ];

  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* Change type to submit and "Filters" to a filter icon*/}
      <IoFilterOutline 
      className="h-8 w-auto"
      onClick={() => setOpen(!open)}/>

      {/* Dropdown Panel */}
      {open && (
        <div className="absolute mt-2 w-64 max-h-72 overflow-y-auto border rounded-md bg-white p-3 space-y-4">
          {filters.map((group) => (
            <div key={group.label}>
              <h3 className="text-sm font-semibold mb-2">
                {group.label}
              </h3>

              {/* Checkbox Options */}
              <div className="space-y-1">
                {group.options.map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-2 text-sm cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="h-4 w-4"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Sort;