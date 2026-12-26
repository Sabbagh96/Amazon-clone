import React from "react";
import { motion } from "framer-motion";
import { Link, useLoaderData, useNavigate, useSearchParams } from "react-router-dom";
import StarIcon from "@mui/icons-material/Star";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, toggleFavorite } from "../../redux/amazonSlice";
import { removeFavorite, saveCartItem, saveFavorite } from "../../firebase/accountData";

export const normalizeProduct = (item, quantity = 1) => ({
  id: item.id, title: item.title, description: item.description,
  price: item.price, category: item.category, image: item.image,
  rating: item.rating || null, quantity,
});

const Products = () => {
  const loaderData = useLoaderData();
  const productsData = Array.isArray(loaderData) ? loaderData : [];
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") || "").trim().toLowerCase();
  const visibleProducts = query
    ? productsData.filter((item) =>
        `${item.title} ${item.category} ${item.description}`
          .toLowerCase()
          .includes(query)
      )
    : productsData;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo, favorites, products } = useSelector((state) => state.amazonReducer);

  const requireAccount = () => {
    if (userInfo) return true;
    navigate("/signin", { state: { message: "Sign in to save your cart and favorites." } });
    return false;
  };

  const handleCart = async (item) => {
    if (!requireAccount()) return;
    const existing = products.find((product) => product.id === item.id);
    dispatch(addToCart(normalizeProduct(item)));
    await saveCartItem(userInfo.uid, normalizeProduct(item, (existing?.quantity || 0) + 1));
  };

  const handleFavorite = async (item) => {
    if (!requireAccount()) return;
    const favorite = favorites.some((product) => product.id === item.id);
    dispatch(toggleFavorite(normalizeProduct(item)));
    if (favorite) await removeFavorite(userInfo.uid, item.id);
    else await saveFavorite(userInfo.uid, normalizeProduct(item));
  };

  return (
    <section className="max-w-screen-2xl mx-auto px-4 relative z-20">
      <div className="mb-6 flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[.25em] text-orange-600">Explore</p>
          <h1 className="text-2xl md:text-3xl font-bold text-amazon_blue">
            {query
              ? `${visibleProducts.length} result${visibleProducts.length === 1 ? "" : "s"} for "${query}"`
              : "Today's recommendations"}
          </h1>
        </div>
        <Link to="/favorites" className="text-sm font-semibold text-amazon_blue hover:text-orange-600">Favorites ({favorites.length})</Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {visibleProducts.map((item, index) => {
          const favorite = favorites.some((product) => product.id === item.id);
          return (
            <motion.article key={item.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: Math.min(index * 0.035, 0.25) }} whileHover={{ y: -6 }} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-xl">
              <div className="relative h-64 overflow-hidden bg-gradient-to-b from-gray-50 to-white p-7">
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[11px] font-semibold capitalize shadow-sm">{item.category}</span>
                <button onClick={() => handleFavorite(item)} aria-label={favorite ? "Remove from favorites" : "Add to favorites"} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white shadow-md transition hover:scale-110">
                  {favorite ? <FavoriteIcon className="text-red-500" /> : <FavoriteBorderIcon />}
                </button>
                <Link to={`/product/${item.id}`}><img className="h-full w-full object-contain transition duration-500 group-hover:scale-105" src={item.image} alt={item.title} /></Link>
              </div>
              <div className="flex min-h-[220px] flex-col p-5">
                <div className="mb-2 flex text-yellow-500">
                  {[...Array(5)].map((_, star) => <StarIcon key={star} sx={{ fontSize: 18 }} className={star < Math.round(item.rating?.rate || 4) ? "" : "opacity-25"} />)}
                  <span className="ml-2 text-xs text-gray-500">({item.rating?.count || 0})</span>
                </div>
                <Link to={`/product/${item.id}`} className="line-clamp-2 font-semibold text-amazon_blue hover:text-orange-600">{item.title}</Link>
                <p className="mt-2 line-clamp-2 text-sm text-gray-500">{item.description}</p>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="text-xl font-bold">${item.price.toFixed(2)}</span>
                  <div className="flex gap-2">
                    <Link to={`/product/${item.id}`} aria-label="View details" className="grid h-10 w-10 place-items-center rounded-full border hover:border-orange-400 hover:text-orange-600"><ArrowCircleRightIcon /></Link>
                    <button onClick={() => handleCart(item)} aria-label="Add to cart" className="grid h-10 w-10 place-items-center rounded-full bg-amazon_yellow transition hover:scale-105 hover:bg-orange-400"><ShoppingCartIcon /></button>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {!visibleProducts.length && (
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
          <p className="text-lg font-semibold text-amazon_blue">
            No products match &ldquo;{query}&rdquo;
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Try a shorter word, a category like &ldquo;jewelery&rdquo;, or clear
            the search box.
          </p>
        </div>
      )}
    </section>
  );
};

export default Products;
