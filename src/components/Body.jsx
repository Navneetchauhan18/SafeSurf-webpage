import { useState } from "react";
import { ImSearch } from "react-icons/im";
import axios from "axios";
const Body = () => {
  const [showResult, setShowResult] = useState('');
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setUrl(e.target.value);
  }

  const handleClick = async () => {
    if (!url) return;
    setLoading(true);
    setShowResult('');
    try {
      const response = await axios.post("https://phishing-backend-l0yg.onrender.com/predict", {
        url: url
      });
      console.log(response.data);
      if (response.data.prediction === "Phishing") {
        setShowResult("The Given URL is NOT SAFE ⚠️");
      } else {
        setShowResult("The Given URL appears to be SAFE✅");
      }
    } catch (error) {
      console.error("Error checking URL:", error);
      setShowResult("Error checking the URL. Please try again.");
    } finally {
      setLoading(false); // Hide spinner once result is set
    }
  };


  return (
    <>
      <div className="body">
        <div>
          <h1 className="sub-title" style={{ color: "#02023b", fontSize: "60px" }}>Welcome to the Phising web site detector</h1>
        </div>

        <div>
          <p className="site-info">Check if a website is safe or potentially harmful. Enter any URL below to scan for phishing indicators.</p>
        </div>

        <div>
          <div className="input-button-container" style={{ position: 'relative', display: 'inline-block' }}>
            <input className="body-input" placeholder="Enter a URL to check (e.g., https://example.com)" type="text" value={url} onChange={handleChange} />
            <button type="button" className="btn btn-warning search-button" onClick={handleClick}  disabled={loading}>{loading ? <span className="spinner-border spinner-border-sm" /> : <ImSearch />}</button>
          </div>
        </div>
        {loading && (<div className="d-flex justify-content-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>)}
        {!loading && showResult && ( <h3 style={{ fontFamily: "sans-serif", color: "#d90429", textAlign: "center", fontWeight: "600" }}>{showResult}</h3> )}
      </div>
    </>
  )
}

export default Body;