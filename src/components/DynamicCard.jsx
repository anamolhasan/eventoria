import React from "react";
import { Link, useLoaderData, useParams } from "react-router";

const DynamicCard = () => {
  const data = useLoaderData();
  const { id } = useParams();
  console.log(data, id);

  const singleItems = data.find((item) => item.id == id);
  console.log(singleItems);
  const { name, category, date, thumbnail, location, description, entryFee, rating } =singleItems
  if (!singleItems) {
    return (
      <div className="text-2xl font-bold text-center py-10">Item not found</div>
    );
  }
  return (
    <div className='container mx-auto '>
      <div className="card bg-base-100 shadow-sm">
        <figure>
          <img className="w-4/5 rounded-2xl"
            src={thumbnail}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-4xl py-5">{name}</h2>
          <p>{description}</p>
          <div className="card-actions justify-end">
            <div className="badge badge-outline">Fashion</div>
            <div className="badge badge-outline">Products</div>
          </div>
        </div>
        <div>
          <Link className="btn btn-primary" to={'/'}>go to home</Link>
        </div>
      </div>
    </div>
  );
};

export default DynamicCard;
