import React from "react";
import { Link } from "react-router";

const CardDetails = ({ evantoria }) => {
//   console.log(evantoria);
  const { name, category, date, id, thumbnail,location,entryFee } = evantoria;
  return (
    <div>
      <div className=" rounded-md shadow-md dark:bg-gray-50 dark:text-gray-800 border">
        <img
          src={thumbnail}
          alt=""
          className=" object-center w-full rounded-t-md h-48 dark:bg-gray-500"
        />
        <div className="flex flex-col justify-between p-6 space-y-4">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-wide">{name.slice(0,18)}..</h2>
            <p>Category : {category}</p>
            <p>Location : {location}</p>
            <div className="flex justify-between pr-10">
              <p>Date : {date}</p>
              <p>Entry fee : {entryFee}</p>
            </div>
          </div>
          <Link to={`dynamic/${id}`}
            type="button"
            className="flex items-center justify-center w-full p-3 font-semibold tracking-wide rounded-md dark:bg-violet-600 dark:text-gray-50 btn btn-outline btn-success"
          >
            View More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CardDetails;
