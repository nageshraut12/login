import React, { useState, useEffect } from "react";

export default function App() {
  const [page, setPage] = useState("login");
  const [slide, setSlide] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1551434678-e076c223a692",
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    "https://images.unsplash.com/photo-1552664730-d307ca884978"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSlide((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{display:"flex", height:"100vh", fontFamily:"Segoe UI"}}>

      {/* LEFT SLIDER */}
      <div style={{flex:1, position:"relative"}}>
        <img src={images[slide]} alt="" style={{width:"100%", height:"100%", objectFit:"cover"}}/>

        <div style={{
          position:"absolute",
          top:0,left:0,width:"100%",height:"100%",
          background:"rgba(0,0,0,0.5)",
          color:"#fff",
          display:"flex",
          flexDirection:"column",
          justifyContent:"center",
          alignItems:"center"
        }}>
          <h1>SmartHRO</h1>
          <p>Manage Employees Smartly 🚀</p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div style={{
        flex:1,
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        background:"linear-gradient(135deg,#0f2027,#203a43,#2c5364)"
      }}>

        <div style={{
          width:"350px",
          padding:"30px",
          borderRadius:"20px",
          background:"rgba(255,255,255,0.1)",
          backdropFilter:"blur(15px)",
          color:"#fff"
        }}>

          <h2>Welcome Back</h2>

          {page === "login" && (
            <>
              <input placeholder="Email" style={input}/>
              <input type="password" placeholder="Password" style={input}/>
              <button style={btn}>Login</button>

              <div style={{display:"flex", justifyContent:"space-between", marginTop:"10px"}}>
                <span style={link} onClick={()=>setPage("forgot")}>Forgot?</span>
                <span style={link} onClick={()=>setPage("register")}>Create</span>
              </div>
            </>
          )}

          {page === "register" && (
            <>
              <input placeholder="Name" style={input}/>
              <input placeholder="Email" style={input}/>
              <input placeholder="Emp ID" style={input}/>
              <input type="password" placeholder="Password" style={input}/>
              <button style={btn}>Register</button>
              <p style={link} onClick={()=>setPage("login")}>Back</p>
            </>
          )}

          {page === "forgot" && (
            <>
              <input placeholder="Email" style={input}/>
              <button style={btn}>Reset</button>
              <p style={link} onClick={()=>setPage("login")}>Back</p>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

const input = {
  width:"100%",
  padding:"12px",
  margin:"10px 0",
  borderRadius:"10px",
  border:"none",
  background:"rgba(255,255,255,0.2)",
  color:"#fff"
};

const btn = {
  width:"100%",
  padding:"12px",
  background:"linear-gradient(135deg,#00c6ff,#0072ff)",
  color:"#fff",
  border:"none",
  borderRadius:"10px",
  cursor:"pointer"
};

const link = {
  color:"#00c6ff",
  cursor:"pointer",
  marginTop:"10px"
};