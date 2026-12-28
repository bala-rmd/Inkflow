import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    setUser(currentUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
  };
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <span className="tag">WEBSITES</span>

          <h1>
           Start writing,<br/> even if it’s messy.
          </h1>

          <p>
            Because every great story begins with flowing ink.
            
          </p>

          <button className="btn" onClick={()=>navigate("/blog")}>GET STARTED</button>
        </div>

        <div className="hero-image">
          <img src="/logo.png" alt="Website Preview" />
        </div>
      </section>
    </>
  );
}

export default Home;
