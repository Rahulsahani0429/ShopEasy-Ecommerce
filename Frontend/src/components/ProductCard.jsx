import { Link } from "react-router-dom";

export default function ProductCard({ p, onAdd }) {
  return (
    <div className="card">
      <img
        className="img"
        src={p.image || "https://via.placeholder.com/300"}
        alt={p.title}
      />
      <h3>{p.title}</h3>
      <p>₹ {p.price}</p>

      <div className="row">
        <Link className="btn" to={`/products/${p._id}`}>
          View
        </Link>
        <button className="btn outline" onClick={() => onAdd(p)}>
          Add
        </button>
      </div>
    </div>
  );
}
