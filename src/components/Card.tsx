import type { Bike } from "../types";

interface CardProps {
  bike: Bike;
}

const Card = ({ bike }: CardProps) => {
  return (
    <div className="col-4 mb-4">
      <div className="card h-100">
        <img
          className="card-img-top"
          src={`./img/${bike.image}.png`}
          alt={bike.name}
        />
        <div className="card-body bg-orange">
          <h4>{bike.name}</h4>
          <p>{bike.price} $</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
