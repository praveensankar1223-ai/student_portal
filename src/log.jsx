import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handlesumit = (e) => {
    e.preventDefault();
    if (password === '1234') {
      toast.success('login Successful', {
        position: "top-center"
      });
      setTimeout(() => navigate('/frontpage'), 1000);
    } else {
      toast.error('Invalid Password', {
        position: "top-center",
      });
    }
  };

  return (
    <div className="l-container">
      <div className="main-container">
        <div className="lft-container">
          <h2>Log in</h2>
          <form onSubmit={handlesumit}>
            <input type="email" id="mail" placeholder="Email" /><br />
            <input
              type="password"
              id="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            /><br />
            <p><a href="">Forgot Password?</a></p>
            <button id="login" type="submit">Login</button>
            <p>Already have an account? <a href="">sign up</a></p>
          </form>
          <ToastContainer />
        </div>
      </div>
    </div>
  );
}

// import React, { useState } from "react";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { useNavigate } from "react-router-dom";

// export default function Login() {

//   const [password, setPassword] = useState("");
//   const [email, setEmail] = useState("");
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const res = await fetch("https://dummyjson.com/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include",
//         body: JSON.stringify({
//           username: email,
//           password: password,
//           expiresInMins: 30
//         })
//       });

//       if (!res.ok) {
//         throw new Error("Invalid Credentials");
//       }

//       const data = await res.json();

//       localStorage.setItem("accessToken", data.accessToken);
//       localStorage.setItem("user", JSON.stringify(data));

//       toast.success("Login Successful", { position: "top-center" });

//       setTimeout(() => navigate("/frontpage"), 1000);

//     } catch (err) {
//       toast.error(err.message, { position: "top-center" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="l-container">
//       <div className="main-container">
//         <div className="lft-container">
//           <h2>Log in</h2>

//           <form onSubmit={handleSubmit}>
            
//             <input
//               type="email"
//               placeholder="Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             /><br />

//             <input
//               type="password"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             /><br />

//             <button id="login" type="submit" disabled={loading}>
//               {loading ? "Logging in..." : "Login"}
//             </button>

//             <p>Already have an account? <a href="">Sign up</a></p>
//           </form>

//           <ToastContainer />
//         </div>
//       </div>
//     </div>
//   );
// }