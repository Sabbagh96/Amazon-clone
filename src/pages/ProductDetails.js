import React from "react";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLoaderData, useNavigate } from "react-router-dom";
import StarIcon from "@mui/icons-material/Star";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import { addToCart, toggleFavorite } from "../redux/amazonSlice";
import { normalizeProduct } from "../components/home/Products";
import { removeFavorite, saveCartItem, saveFavorite } from "../firebase/accountData";

const ProductDetails = () => {
  const item = useLoaderData();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo, favorites, products } = useSelector((state) => state.amazonReducer);
  const favorite = favorites.some((product) => product.id === item.id);

  const requireAccount = () => {
    if (userInfo) return true;
    navigate("/signin", { state: { message: "Sign in to save this item." } });
    return false;
  };

  const addItem = async () => {
    if (!requireAccount()) return;
    const existing = products.find((product) => product.id === item.id);
    dispatch(addToCart(normalizeProduct(item)));
    await saveCartItem(userInfo.uid, normalizeProduct(item, (existing?.quantity || 0) + 1));
  };

  const toggle = async () => {
    if (!requireAccount()) return;
    dispatch(toggleFavorite(normalizeProduct(item)));
    if (favorite) await removeFavorite(userInfo.uid, item.id);
    else await saveFavorite(userInfo.uid, normalizeProduct(item));
  };

  return (
    <main className="min-h-[70vh] bg-gradient-to-b from-slate-50 to-white px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 text-sm text-gray-500"><Link to="/" className="hover:text-orange-600">Home</Link> / <span className="capitalize">{item.category}</span></div>
        <div className="grid gap-10 rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/60 md:grid-cols-2 md:p-10">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="relative flex min-h-[420px] items-center justify-center rounded-2xl bg-slate-50 p-10">
            <img src={item.image} alt={item.title} className="max-h-[390px] w-full object-contain" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col justify-center">
            <span className="mb-3 w-fit rounded-full bg-orange-100 px-3 py-1 text-xs font-bold capitalize text-orange-700">{item.category}</span>
            <h1 className="text-3xl font-bold leading-tight text-amazon_blue md:text-4xl">{item.title}</h1>
            <div className="my-4 flex items-center text-yellow-500">
              {[...Array(5)].map((_, star) => <StarIcon key={star} className={star < Math.round(item.rating?.rate || 4) ? "" : "opacity-25"} />)}
              <span className="ml-2 text-sm text-gray-500">{item.rating?.rate || 4} · {item.rating?.count || 0} reviews</span>
            </div>
            <p className="text-3xl font-bold">${item.price.toFixed(2)}</p>
            <p className="my-6 leading-7 text-gray-600">{item.description}</p>
            <div className="mb-6 grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3"><LocalShippingOutlinedIcon className="text-orange-500" /> Fast delivery</div>
              <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3"><VerifiedUserOutlinedIcon className="text-green-600" /> Secure checkout</div>
            </div>
            <div className="flex gap-3">
              <button onClick={addItem} className="flex-1 rounded-xl bg-amazon_yellow px-6 py-3 font-bold transition hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-lg">Add to cart</button>
              <button onClick={toggle} aria-label="Toggle favorite" className="grid h-12 w-12 place-items-center rounded-xl border border-gray-300 transition hover:border-red-400 hover:bg-red-50">
                {favorite ? <FavoriteIcon className="text-red-500" /> : <FavoriteBorderIcon />}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetails;
