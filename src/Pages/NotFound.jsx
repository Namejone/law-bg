import React from "react";
import DragonImg from "/dragon.png";
import { Link } from "react-router";
import Header from "../components/Header/Header";

const NotFound = () => {
  return (
    <>
      <Header></Header>
      <div className="bg-[#0ea106] py-20 lg:py-40">
        <div className="container">
          <div className="text-center">
            <img
              src={DragonImg}
              alt="404 img"
              className="max-w-full inline-block"
            />
            <div className="text-center">
              <h2 className="text-white font-extrabold text-4xl mb-6">
                Oops it seems you follow backlink
              </h2>
              <Link to={"/"} className="btn bg-white text-black rounded-4xl">
                Back to home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
