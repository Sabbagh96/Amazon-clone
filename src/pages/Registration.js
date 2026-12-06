import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { darkLogo } from "../assets";
import { auth, firebaseConfigured } from "../firebase/config";

const Registration = () => {
  const [form, setForm] = useState({ name: "", email: "", photoURL: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { userInfo, authReady } = useSelector((state) => state.amazonReducer);
  const change = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  if (!authReady) {
    return <div className="min-h-screen grid place-items-center text-gray-500">Checking your account...</div>;
  }

  if (userInfo) return <Navigate to="/" replace />;

  const submit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email || !form.password) return setError("Complete all fields.");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    if (!firebaseConfigured) return setError("Firebase is not configured yet. Add the values to .env.local.");
    try {
      setLoading(true); setError("");
      const credential = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await updateProfile(credential.user, {
        displayName: form.name.trim(),
        photoURL: form.photoURL.trim() || null,
      });
      navigate("/");
    } catch (err) {
      setError(err.code === "auth/email-already-in-use" ? "This email already has an account." : err.message);
    } finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <form onSubmit={submit} className="mx-auto w-full max-w-md">
        <Link to="/" className="mb-4 block"><img className="mx-auto w-32" src={darkLogo} alt="Amazon" /></Link>
        <div className="rounded-2xl border bg-white p-7 shadow-xl shadow-slate-200/60">
          <h1 className="mb-6 text-3xl font-semibold">Create account</h1>
          <label className="mb-4 block text-sm font-medium">Your name<input value={form.name} onChange={change("name")} autoComplete="name" className="mt-2 w-full rounded-lg border px-3 py-2.5 outline-none focus:border-orange-500" /></label>
          <label className="mb-4 block text-sm font-medium">Email<input value={form.email} onChange={change("email")} type="email" autoComplete="email" className="mt-2 w-full rounded-lg border px-3 py-2.5 outline-none focus:border-orange-500" /></label>
          <label className="mb-4 block text-sm font-medium">Profile photo URL <span className="font-normal text-gray-400">(optional)</span><input value={form.photoURL} onChange={change("photoURL")} type="url" placeholder="https://..." className="mt-2 w-full rounded-lg border px-3 py-2.5 outline-none focus:border-orange-500" /></label>
          <label className="mb-4 block text-sm font-medium">Password<input value={form.password} onChange={change("password")} type="password" autoComplete="new-password" className="mt-2 w-full rounded-lg border px-3 py-2.5 outline-none focus:border-orange-500" /></label>
          <label className="mb-4 block text-sm font-medium">Confirm password<input value={form.confirm} onChange={change("confirm")} type="password" autoComplete="new-password" className="mt-2 w-full rounded-lg border px-3 py-2.5 outline-none focus:border-orange-500" /></label>
          {error && <p role="alert" className="mb-4 text-sm font-medium text-red-600">{error}</p>}
          <button disabled={loading} className="w-full rounded-lg bg-amazon_yellow py-2.5 font-semibold hover:bg-orange-400 disabled:opacity-60">{loading ? "Creating account..." : "Create account"}</button>
          <p className="mt-5 text-center text-sm text-gray-500">Already registered? <Link to="/signin" className="font-semibold text-orange-600 hover:underline">Sign in</Link></p>
        </div>
      </form>
    </main>
  );
};

export default Registration;
