import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { toggleFavorite } from "../redux/amazonSlice";
import { removeFavorite } from "../firebase/accountData";

const Favorites = () => {
  const dispatch = useDispatch();
  const { favorites, userInfo } = useSelector((state) => state.amazonReducer);

  if (!userInfo) return <div className="min-h-[55vh] grid place-items-center p-6"><div className="text-center"><h1 className="text-3xl font-bold">Your favorites need an account</h1><Link to="/signin" className="mt-5 inline-block rounded-lg bg-amazon_yellow px-7 py-3 font-semibold">Sign in</Link></div></div>;

  return (
    <main className="min-h-[60vh] bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-7 text-3xl font-bold">Your favorites</h1>
        {favorites.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{favorites.map((item) => (
          <article key={item.id} className="rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <Link to={`/product/${item.id}`}><img src={item.image} alt={item.title} className="h-52 w-full object-contain" /><h2 className="mt-4 line-clamp-2 font-semibold hover:text-orange-600">{item.title}</h2></Link>
            <div className="mt-4 flex items-center justify-between"><strong>${Number(item.price).toFixed(2)}</strong><button onClick={async () => { dispatch(toggleFavorite(item)); await removeFavorite(userInfo.uid, item.id); }} aria-label="Remove favorite" className="rounded-full p-2 text-red-500 hover:bg-red-50"><DeleteOutlineIcon /></button></div>
          </article>
        ))}</div> : <div className="rounded-2xl bg-white p-12 text-center shadow-sm"><p className="text-xl font-semibold">Nothing saved yet.</p><Link to="/" className="mt-4 inline-block text-orange-600 hover:underline">Explore products</Link></div>}
      </div>
    </main>
  );
};

export default Favorites;
