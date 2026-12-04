
import React from "react";
import { Modal, Image } from "react-bootstrap";
import { FaCheckCircle } from "react-icons/fa";


function AddToCartPopup({ show, onHide, product }) {
  if (!product) return null;

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      className="shop-cart-popup"
      dialogClassName="shop-cart-popup-dialog"
    >
      <Modal.Body>

        {/* CLOSE BUTTON */}
        <button
          type="button"
          className="shop-popup-close"
          onClick={onHide}
        >
          ×
        </button>

        {/* PRODUCT DETAILS */}
        <div className="shop-popup-product">

          <div className="shop-popup-image">
            <Image
              src={product.image}
              alt={product.name}
            />
          </div>

          <div className="shop-popup-info">

            <h5>{product.name}</h5>

            <p className="shop-popup-success">
              <FaCheckCircle />
              Successfully added to your Cart
            </p>

            <div className="shop-popup-buttons">

              <button
                type="button"
                className="shop-popup-view"
                onClick={onHide}
              >
                View Cart
              </button>

              <button
                type="button"
                className="shop-popup-checkout"
                onClick={onHide}
              >
                Checkout
              </button>

            </div>

          </div>
        </div>

        {/* DISCOUNT MESSAGE */}
        <div className="shop-popup-discount">
          <p>
            We want to give you <span>10% discount</span> for your first order,
            <br />
            Use (fiamal0) discount code at checkout
          </p>
        </div>

        {/* PAYMENT LOGOS */}
        <div className="shop-popup-payments">
          <span className="visa">VISA</span>
          <span className="master">●●</span>
          <span className="paypal">PayPal</span>
          <span className="amex">AMERICAN<br />EXPRESS</span>
          <span className="discover">VISA<br />Electron</span>
          <span className="maestro">MAESTRO</span>
          <span className="cirrus">Cirrus</span>
          <span className="jcb">JCB</span>
          <span className="unionpay">UP</span>
          <span className="solo">SOLO</span>
        </div>

      </Modal.Body>
    </Modal>
  );
}

export default AddToCartPopup;
