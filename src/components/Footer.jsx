
// import React from "react";
// import { Container, Row, Col } from "react-bootstrap";


// // import discover from "../assets/Payment/discover.png";

// function Footer() {
//   return (
//     <footer className="footer-section">
//       <Container fluid className="px-4 px-md-5">

//         <Row className="g-4">

//           <Col lg={2} md={4} sm={6}>
//             <h6>MY ACCOUNT</h6>
//             <ul>
//               <li>My account</li>
//               <li>Checkout</li>
//               <li>Contact us</li>
//               <li>Shopping Cart</li>
//               <li>Wishlist</li>
//             </ul>
//           </Col>

//           <Col lg={2} md={4} sm={6}>
//             <h6>QUICK LINKS</h6>
//             <ul>
//               <li>Store Location</li>
//               <li>Orders Tracking</li>
//               <li>Size Guide</li>
//               <li><span className="footer-slash">//</span> My account</li>
//               <li>FAQs</li>
//             </ul>
//           </Col>

//           <Col lg={2} md={4} sm={6}>
//             <h6>INFORMATION</h6>
//             <ul>
//               <li>Privacy Page</li>
//               <li>About us</li>
//               <li>Careers</li>
//               <li>Delivery Information</li>
//               <li>Term & Conditions</li>
//             </ul>
//           </Col>

//           <Col lg={2} md={4} sm={6}>
//             <h6>CUSTOMER SERVICE</h6>
//             <ul>
//               <li>Shipping Policy</li>
//               <li>Help & Contact Us</li>
//               <li>Returns & Refunds</li>
//               <li>Online Stores</li>
//               <li>Terms and Conditions</li>
//             </ul>
//           </Col>

//           <Col lg={4} md={8} sm={12}>
//                 <h6>ABOUT OUR SHOP</h6>
//                 <p>
//                 Lorem ipsum dolor sit amet, consectetur
//                 adipisicing elit, sed do eiusmod incididunt
//                 ut labore et dolore
//                 </p>

//                 <div className="shop-contact">
//                     <p>
//                         <i className="bi bi-geo-alt"></i>
//                         Brooklyn, New York, United States
//                     </p>

//                     <p>
//                         <i className="bi bi-telephone"></i>
//                         +0123-456789
//                     </p>

//                     <p>
//                         <i className="bi bi-envelope"></i>
//                         example@example.com
//                     </p>


//                 </div>
//             </Col>

//         </Row>
//       </Container>

//       <div className="footer-bottom">
//         <span>© 2026 - JUST FOR YOU</span>

//         <div className="footer-social">
//           <span>□</span>
//           <span>□</span>
//           <span>□</span>
//           <span>□</span>
//         </div>
//       </div>
//     </footer>
//   );
// }

// export default Footer;



import { Container, Row, Col, Nav, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaInstagram,
  FaCcVisa,
  FaCcPaypal,
  FaCcMastercard,
  FaCcAmex,
  FaCcDiscover,
  FaAngleUp,
} from "react-icons/fa";


const footerGroups = [
  {
    title: "MY ACCOUNT",
    links: [
      ["My account", "/account"],
      ["Checkout", "/checkout"],
      ["Contact us", "/contact"],
      ["Shopping Cart", "/cart"],
      ["Wishlist", "/wishlist"],
    ],
  },
  {
    title: "QUICK LINKS",
    links: [
      ["Store Location", "/location"],
      ["Orders Tracking", "/account"],
      ["Size Guide", "/shop"],
      ["My account", "/account"],
      ["FAQs", "/faq"],
    ],
  },
  {
    title: "INFORMATION",
    links: [
      ["Privacy Page", "/privacy"],
      ["About us", "/about"],
      ["Careers", "/about"],
      ["Delivery Information", "/about"],
      ["Term & Conditions", "/about"],
    ],
  },
  {
    title: "CUSTOMER SERVICE",
    links: [
      ["Shipping Policy", "/about"],
      ["Help & Contact Us", "/contact"],
      ["Returns & Refunds", "/about"],
      ["Online Stores", "/shop"],
      ["Terms and Conditions", "/about"],
    ],
  },
];

const contactDetails = [
  {
    icon: <FaMapMarkerAlt />,
    text: "Brooklyn, New York, United States",
  },
  {
    icon: <FaPhoneAlt />,
    text: "+0123-456789",
  },
  {
    icon: <FaEnvelope />,
    text: "example@example.com",
  },
];

const paymentIcons = [
  <FaCcVisa key="visa" />,
  <FaCcPaypal key="paypal" />,
  <FaCcMastercard key="mastercard" />,
  <FaCcAmex key="amex" />,
  <FaCcDiscover key="discover" />,
];

const socialLinks = [
  { icon: <FaFacebookF />, label: "Facebook" },
  { icon: <FaTwitter />, label: "Twitter" },
  { icon: <FaPinterestP />, label: "Pinterest" },
  { icon: <FaInstagram />, label: "Instagram" },
];

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="fiama-footer">
      <Container fluid className="fiama-footer-container">
        <Row className="footer-main-row g-4">

          {/* Footer Link Groups */}
          {footerGroups.map((group) => (
            <Col xl={2} lg={2} md={4} sm={6} key={group.title}>
              <h5>{group.title}</h5>

              <Nav className="footer-nav flex-column">
                {group.links.map(([label, path]) => (
                  <Nav.Link
                    as={Link}
                    to={path}
                    key={`${label}-${path}`}
                    className="footer-nav-link"
                  >
                    {label}
                  </Nav.Link>
                ))}
              </Nav>
            </Col>
          ))}

          {/* About Our Shop */}
          <Col xl={4} lg={4} md={8} sm={12}>
            <h5>ABOUT OUR SHOP</h5>

            <p className="footer-about">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit,
              sed do eiusmod incididunt ut labore et dolore.
            </p>

            {/* Contact Details */}
            <div className="footer-contact">
              {contactDetails.map((item) => (
                <p key={item.text}>
                  {item.icon}
                  <span>{item.text}</span>
                </p>
              ))}
            </div>

            {/* Payment Methods */}
            <div className="footer-payments">
              {paymentIcons}
            </div>
          </Col>
        </Row>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <Row className="align-items-center">
            <Col md={6}>
              <p className="copyright">
                © 2026 - JUST FOR YOU
              </p>
            </Col>

            <Col md={6}>
              <Nav className="footer-social">
                {socialLinks.map((item) => (
                  <Nav.Link
                    as={Link}
                    to="/"
                    key={item.label}
                    aria-label={item.label}
                  >
                    {item.icon}
                  </Nav.Link>
                ))}
              </Nav>
            </Col>
          </Row>
        </div>
      </Container>

      {/* Back To Top */}
      <Button
        type="button"
        variant="light"
        className="footer-back-top"
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <FaAngleUp />
      </Button>
    </footer>
  );
}

export default Footer;