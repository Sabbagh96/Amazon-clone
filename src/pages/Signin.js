import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { signInWithEmailAndPassword } from "firebase/auth";
import { darkLogo } from "../assets";
import { auth, firebaseConfigured } from "../firebase/config";

const authMessage = (error) => {
  if (error?.code === "auth/invalid-credential") return "Email or password is incorrect.";
  if (error?.code === "auth/too-many-requests") return "Too many attempts. Try again later.";
  return error?.message || "Could not sign in.";
};

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { userInfo, authReady } = useSelector((state) => state.amazonReducer);

  if (!authReady) {
    return <div className="min-h-screen grid place-items-center text-gray-500">Checking your account...</div>;
  }

  if (userInfo) return <Navigate to="/" replace />;

  const handleLogin = async (event) => {
    event.preventDefault();
    if (!email || !password) return setError("Enter your email and password.");
    if (!firebaseConfigured) return setError("Firebase is not configured yet. Add the values to .env.local.");
    try {
      setLoading(true); setError("");
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err) { setError(authMessage(err)); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <form onSubmit={handleLogin} className="mx-auto w-full max-w-sm">
        <Link to="/" className="mb-5 block"><img className="mx-auto w-32" src={darkLogo} alt="Amazon" /></Link>
        <div className="rounded-2xl border bg-white p-7 shadow-xl shadow-slate-200/60">
          <h1 className="mb-1 text-3xl font-semibold">Sign in</h1>
          <p className="mb-6 text-sm text-gray-500">Your cart and favorites follow your account.</p>
          {location.state?.message && <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">{location.state.message}</p>}
          <label className="mb-4 block text-sm font-medium">Email<input value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" className="mt-2 w-full rounded-lg border px-3 py-2.5 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100" /></label>
          <label className="mb-4 block text-sm font-medium">Password<input value={password} onChange={(e) => setPassword(e.target.value)} type="password" autoComplete="current-password" className="mt-2 w-full rounded-lg border px-3 py-2.5 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100" /></label>
          {error && <p role="alert" className="mb-4 text-sm font-medium text-red-600">{error}</p>}
          <button disabled={loading} className="w-full rounded-lg bg-amazon_yellow py-2.5 font-semibold transition hover:bg-orange-400 disabled:opacity-60">{loading ? "Signing in..." : "Continue"}</button>
          <p className="mt-5 text-center text-sm text-gray-500">New here? <Link to="/registration" className="font-semibold text-orange-600 hover:underline">Create an account</Link></p>
        </div>
      </form>
    </main>
  );
};

export default Signin;
