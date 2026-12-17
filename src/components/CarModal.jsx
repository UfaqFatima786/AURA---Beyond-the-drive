import { X, ArrowUpRight } from "lucide-react";

export default function CarModal({ car, onClose }) {
  if (!car) return null;
  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <section className="car-modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={`${car.name} details`}>
        <button className="modal-close" onClick={onClose} aria-label="Close details"><X /></button>
        <img src={car.image} alt={car.name} />
        <div className="p-7 md:p-10">
          <p className="eyebrow">{car.category}</p>
          <h2 className="font-display text-4xl md:text-5xl mt-2">{car.name}</h2>
          <p className="text-muted mt-3">{car.description}</p>
          <div className="grid grid-cols-3 gap-3 border-y border-line py-6 my-7">
            {car.specs.map((s, i) => <div key={s}><p className="eyebrow">0{i+1}</p><p className="font-display text-sm md:text-base mt-2">{s}</p></div>)}
          </div>
          <a href="#contact" onClick={onClose} className="dark-button">Request a private viewing <ArrowUpRight size={16}/></a>
        </div>
      </section>
    </div>
  );
}
