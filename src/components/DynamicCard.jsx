import React from "react";
import { Link, useLoaderData, useParams } from "react-router";
import { toast } from "react-toastify";

const DynamicCard = () => {
  const data = useLoaderData();
  const { id } = useParams();
  console.log(data, id);

  const singleItems = data.find((item) => item.id == id);
  console.log(singleItems);
  const {
    name,
    category,
    date,
    thumbnail,
    location,
    description,
    entryFee,
    rating,
  } = singleItems;
  if (!singleItems) {
    return (
      <div className="text-2xl font-bold text-center py-10">Item not found</div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();
  
    if (email && password) {
      const confirmBooking = {
        email,
        password,
      };
      toast.success("Booking confirmed!");
      console.log(confirmBooking);
    } else {
      toast.error("Please fill in both fields.");
    }
  };
  
  return (
    <div className="container mx-auto mt-20 mb-10">
      <div className="card bg-base-100 shadow-sm">
        <figure>
          <img className="w-4/5 rounded-2xl lg:h-96" src={thumbnail} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-4xl py-5">{name}</h2>
          <p className="text-xl">{description}</p>
          <p className="text-xl">
            Category : <span className="font-bold">{category}</span>
          </p>
          <p className="text-xl">
            Location : <span className="font-bold">{location}</span>
          </p>
          <p className="text-xl">
            Date : <span className="font-bold">{date}</span>
          </p>
          <p className="text-xl">
            EntryFee : <span className="font-bold">{entryFee}</span>
          </p>
          <p className="text-xl">
            rating : <span className="font-bold">{rating}</span>
          </p>
        </div>
        <div>
          <Link className="btn btn-primary" to={"/"}>
            go to home
          </Link>
        </div>

        <hr className="mt-10" />

        <div className="w-full max-w-md mx-auto bg-drc p-8 space-y-3 rounded-xl dark:bg-gray-50 dark:text-gray-800">
          {/* <h1 className="text-2xl font-bold text-center">Login</h1> */}
          <form onSubmit={handleSubmit} noValidate="" action="" className="space-y-6">
            <div className="space-y-1 text-sm">
              <label htmlFor="email" className="block dark:text-gray-600">
              Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="enter your email"
                className="border w-full px-4 py-3 rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800 focus:dark:border-violet-600"
              />
            </div>
            <div className="space-y-1 text-sm">
              <label htmlFor="password" className="block dark:text-gray-600">
                Password
              </label>
              <input
                type="password"
                name="password"
                id="password"
                placeholder="Password"
                className="border w-full px-4 py-3 rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800 focus:dark:border-violet-600"
              />
            </div>
            <button type="submit"  className="btn btn-primary block w-full p-3 text-center rounded-sm dark:text-gray-50 dark:bg-violet-600">
              Booking Now
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DynamicCard;
