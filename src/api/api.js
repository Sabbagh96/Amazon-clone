import axios from "axios";

// ================= Products Data Fetching Start here ===============
export async function productsData() {
  const { data } = await axios.get("https://fakestoreapi.com/products");
  return data;
}

export async function productDetails({ params }) {
  const { data } = await axios.get(
    `https://fakestoreapi.com/products/${params.productId}`
  );
  return data;
}
// ================= Products Data Fetching End here =================
