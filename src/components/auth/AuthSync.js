import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { useDispatch } from "react-redux";
import { auth } from "../../firebase/config";
import { subscribeToAccount } from "../../firebase/accountData";
import {
  clearAccountData,
  setCart,
  setFavorites,
  setUser,
} from "../../redux/amazonSlice";

const AuthSync = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!auth) {
      dispatch(clearAccountData());
      return undefined;
    }

    let stopAccount = () => {};
    const stopAuth = onAuthStateChanged(auth, (user) => {
      stopAccount();
      if (!user) {
        dispatch(clearAccountData());
        return;
      }
      dispatch(
        setUser({
          uid: user.uid,
          name: user.displayName || user.email.split("@")[0],
          email: user.email,
          photoURL: user.photoURL,
        })
      );
      stopAccount = subscribeToAccount(
        user.uid,
        (items) => dispatch(setCart(items)),
        (items) => dispatch(setFavorites(items))
      );
    });

    return () => {
      stopAuth();
      stopAccount();
    };
  }, [dispatch]);

  return null;
};

export default AuthSync;
