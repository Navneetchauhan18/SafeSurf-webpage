import { BiShield } from "react-icons/bi";
const Header = () => {
  return (
<header className="p-3 header" style={{ background: "#02023b" }}>
  <div className="container">
    <div className="d-flex  align-items-center justify-content-center">
    <BiShield style={{"color": "yellow", fontSize: "40px"}}/>
    <h1 className="title">SafeSurf</h1>
    </div>
    <div className="text-end btn-box">
      <button type="button" className="btn btn-outline-light me-2" style={{"margin": "2px", "fontWeight": "600"}}>Login</button>
      <button type="button" className="btn btn-warning">Sign-up</button>
   </div>
  </div>
</header>
  )
};

export default Header;


