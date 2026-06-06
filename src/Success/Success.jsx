import React from "react";
import { useLoaderData } from "react-router";
import SuccessCard from "./SuccessCard";

const Success = () => {
  const { successDatas } = useLoaderData();
  return (
    <div className="py-8 lg:py-15">
      <div className="container">
        <div className="mb-6 lg:mb-10 text-center">
          <h2 className="text-2xl lg:text-4xl font-bold mb-4">
            We Provide Best Law Services
          </h2>
          <p>
            Our platform connects you with verified, experienced Lawyers across
            various specialities — all at your convenience.{" "}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* counter card Item */}

          {successDatas.map((successItem) => (
            <SuccessCard
              key={successItem.id}
              successItem={successItem}
            ></SuccessCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Success;
