import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container">
      <h1>ShopEasy Mini</h1>
      <p>Simple E-commerce demo (MERN)</p>
      <Link className="btn" to="/products">
        Start Shopping
      </Link>
    </div>
  );
}
