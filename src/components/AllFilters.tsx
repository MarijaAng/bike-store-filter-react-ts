import type { Bike } from "../types";
import { Filter } from "./Filter";

interface FiltersProps {
  bikes: Bike[];
  selectedFilter: string;
  setSelectedFilter: (id: string) => void;
}

export const AllFilters = ({
  bikes,
  selectedFilter,
  setSelectedFilter,
}: FiltersProps) => {
  const countBikes = (id: string) => {
    if (id === "all") return bikes.length;
    if (id.startsWith("gender-")) {
      const gender = id.split("-")[1].toUpperCase();
      return bikes.filter((b) => b.gender === gender).length;
    }
    const brand = id.replaceAll("-", " ").toUpperCase();
    return bikes.filter((b) => b.brand.replaceAll("-", " ") === brand).length;
  };

  const genderFilters = ["male", "female"];
  const brandFilters = [
    "le-grand-bikes",
    "kross",
    "explorer",
    "visitor",
    "pony",
    "force",
    "e-bikes",
    "ideal",
  ];

  return (
    <div className="col-2">
      <h3>Filter by:</h3>
      <Filter
        id="all"
        label="Show all"
        count={countBikes("all")}
        isActive={selectedFilter === "all"}
        onClick={setSelectedFilter}
      />
      <div className="gender-filter section-border section-padding">
        <h4>Gender</h4>
        {genderFilters.map((gender) => (
          <Filter
            key={gender}
            id={`gender-${gender}`}
            label={gender.charAt(0).toUpperCase() + gender.slice(1)}
            count={countBikes(`gender-${gender}`)}
            isActive={selectedFilter === `gender-${gender}`}
            onClick={setSelectedFilter}
          />
        ))}
      </div>
      <div className="brand-filter section-padding">
        <h4>Brand</h4>
        {brandFilters.map((brand) => (
          <Filter
            key={brand}
            id={brand}
            label={brand.replaceAll("-", " ").toUpperCase()}
            count={countBikes(brand)}
            isActive={selectedFilter === brand}
            onClick={setSelectedFilter}
          />
        ))}
      </div>
    </div>
  );
};
