import { ArrowUpRight } from "lucide-react";

export default function CarCard({ car, index, onSelect }) {
  return (
    <article className="car-card reveal-card" data-card-index={index}>
      <button className="car-image-wrap" onClick={() => onSelect(car)} aria-label={`View ${car.name} details`}>
        <img src={car.image} alt={`${car.name} luxury sports car`} loading="lazy" />
        <span className="image-number">{car.number} / 12</span>
        <span className="image-action"><ArrowUpRight size={18}/></span>
      </button>
      <div className="flex items-start justify-between gap-4 pt-5">
        <div>
          <p className="eyebrow mb-2">{car.category}</p>
          <h3 className="font-display text-2xl md:text-3xl tracking-tight">{car.name}</h3>
          <p className="text-muted text-sm mt-2 max-w-xs">{car.description}</p>
        </div>
        <span className="text-xs text-muted whitespace-nowrap pt-1">{car.price}</span>
      </div>
    </article>
  );
}
