import React from "react";
import { Link } from "react-router";

const CardDetails = ({ evantoria }) => {
//   console.log(evantoria);
  const { name, category, date, id, thumbnail } = evantoria;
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
            <p className="dark:text-gray-800">
              Curabitur luctus erat nunc, sed ullamcorper erat vestibulum eget.
            </p>
          </div>
          <Link to={`dynamic/${id}`}
            type="button"
            className="flex items-center justify-center w-full p-3 font-semibold tracking-wide rounded-md dark:bg-violet-600 dark:text-gray-50 bg-primary"
          >
            Read more
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CardDetails;
