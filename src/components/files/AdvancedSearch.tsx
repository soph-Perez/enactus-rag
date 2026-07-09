import { useState } from "react";

const AdvancedSearch = () => {
  const advancedFilters = [
    {
      label: "Year",
      options: ["2026", "2025", "2024", "2023", "2022"]
    },
    {
      label: "Department",
      options: ["Research and Development", "Human Resources", "Finance", "Marketing", "Events"]
    },
    {
      label: "Project",
      options: ["Case Clash", "UpSkill", "Second Cut", "HydraHerder"]
    },
  ];

  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  
  const handleToggle = (option: string) => {
    setSelectedFilters((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const clearFilters = () => {
    setSelectedFilters([]);
  }

  return(
    <div className="flex flex-col px-8 border border-gray-400 rounded-md">
      <h3 className="font-bold mb-3">Advanced Filters</h3>
      <div className="flex flex-col gap-3">
        {advancedFilters.map((filter) => (
        <div key={filter.label}>
          <h2 className="font-semibold">{filter.label}</h2>

          {filter.options.map((option) => (
            <label
              key={option}
              className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={selectedFilters.includes(option)}
                onChange={() => handleToggle(option)}
              />
              {option}
            </label>
          ))}
        </div>
        ))}
      </div>
      <div className="flex gap-3 my-4 w-full">
        <button 
          onClick={clearFilters}
          className="px-4 py-2 bg-[#e7e7e4] font-semibold rounded-md">
          Clear
        </button>
        <button
          className="px-4 py-2 bg-amber-300 font-bold rounded-md">
          Search
        </button>
      </div>
    </div>
  );
}

export default AdvancedSearch;