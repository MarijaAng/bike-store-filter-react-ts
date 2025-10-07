import Card from "./Card";
import type { Bike } from "../types";

interface CardsListProps {
  bikes: Bike[];
}

const CardsContainer = ({ bikes }: CardsListProps) => {
  return (
    <div className="row" id="bike-cards">
      {bikes.map((bike, id) => (
        <Card key={id} bike={bike} />
      ))}
    </div>
  );
};

export default CardsContainer;
