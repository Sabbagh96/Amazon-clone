import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const FooterTop = () => {
  const userInfo = useSelector((state) => state.amazonReducer.userInfo);

  if (userInfo) return null;

  return (
    <div className="w-full bg-white py-6">
      <div className="w-full border-t-[1px] border-b-[1px] py-8">
        <div className="w-64 mx-auto text-center font-titleFont">
          <p className="text-sm">See personalized recommendations</p>
          <Link to="/signin" className="block w-full bg-yellow-400 rounded-md py-1 font-semibold cursor-pointer hover:bg-yellow-500 active:bg-yellow-700">
            Sign In
          </Link>
          <p className="text-xs mt-1">
            New Customer?{" "}
            <span className="text-blue-600 ml-1 cursor-pointer">
              <Link to="/registration">Start here.</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default FooterTop;
