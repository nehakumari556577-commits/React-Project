
import React from "react";
import { Link } from "react-router-dom";

function ProductCardDetails({
  image,
  name,
  price,
  oldPrice,
  badge,
  onAction
}) {
  const product = { image, name, price, oldPrice };

  return (
    <div className="new-arrival-card">

      <div className="product-image-wrapper">

        {badge && (
          <span
            className={`product-badge ${
              badge === "HOT" ? "hot" : "discount"
            }`}
          >
            {badge}
          </span>
        )}

        <Link
          to="/shop-details"
          state={{ product }}
          className="product-image-link"
          aria-label={`View details for ${name}`}
        >
          <img src={image} alt={name} className="img-fluid" />
        </Link>


        <div className="product-icons">

          {/* Quick View */}
          <button
            type="button"
            className="product-icon-btn"
            title="Quick View"
            aria-label="Quick View"
            onClick={() => onAction(product, "preview")}
          >
            <i className="bi bi-search"></i>
          </button>

          {/* Add To Cart */}
          <button
            type="button"
            className="product-add-cart-btn"
            onClick={() => onAction(product, "cart")}
          >
            ADD TO CART
          </button>

          {/* Compare / Shuffle */}
          <button
            type="button"
            className="product-icon-btn"
            title="Compare"
            aria-label="Compare"
            onClick={() => onAction(product, "preview")}
          >
            <i className="bi bi-shuffle"></i>
          </button>

        </div>
      </div>

      {/* Product Details */}
      <h6 className="mt-3">{name}</h6>

      <div className="product-price">
        <span className="text-dark fw-bold">{price}</span>

        {oldPrice && (
          <span className="text-secondary text-decoration-line-through ms-2">
            {oldPrice}
          </span>
        )}
      </div>

    </div>
  );
}

export default ProductCardDetails;
