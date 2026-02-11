import { formatNumber } from '../utils/formatNumber';

const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card h-100">
      <img src={img} className="card-img-top" alt={`Pizza ${name}`} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-center">Pizza {name}</h5>
        <hr />
        <p className="text-center mb-2 fw-bold">Ingredientes:</p>
        <p className="text-center text-muted"> {ingredients.join(', ')}</p>
        <hr />
        <h4 className="text-center mb-3 fw-bold">Precio: ${formatNumber(price)}</h4>
        <div className="mt-auto d-flex justify-content-around gap-2">
          <button className="btn btn-outline-dark flex-fill">Ver más </button>
          <button className="btn btn-dark flex-fill">Añadir </button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;
