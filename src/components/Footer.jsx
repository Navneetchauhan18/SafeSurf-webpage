import { BiShield } from "react-icons/bi";

const Footer = () => {
  return (
    <footer
  className="text-white px-3 py-2 mt-5 mb-0 d-flex align-items-center justify-content-center text-center"
  style={{
    flex: 1,
    width: "100%",
    overflowX: "hidden",
    padding: "20px",
    background: "#121254",
    borderTop: "1px solid #f5f5f7"
  }}
>
  <div className="container-fluid border-top border-light pt-3">
    <div className="row align-items-center">

      <div className="col-12 col-md-4 text-center text-md-start mb-2 mb-md-0">
        <p className="mb-0" style={{ fontSize: "1rem" }}>© 2025 SafeSurf. All rights reserved.</p>
      </div>

      <div className="col-12 col-md-4 text-center mb-2 mb-md-0">
        <h4 className="mb-0">
          <BiShield style={{ color: "yellow", fontSize: "24px", marginRight: "6px" }} />
          SafeSurf
        </h4>
      </div>

      <div className="col-12 col-md-4 text-center text-md-end">
        <ul className="nav justify-content-center justify-content-md-end">
          <li className="nav-item">
            <a href="#" className="nav-link px-2 text-white">FAQs</a>
          </li>
          <li className="nav-item">
            <a href="#" className="nav-link px-2 text-white">About</a>
          </li>
        </ul>
      </div>

    </div>
  </div>
</footer >
  )};


export default Footer;
