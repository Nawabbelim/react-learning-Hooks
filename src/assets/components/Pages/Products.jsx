import datacard from "./Datacard";
import { Link } from "react-router";
export default function Products() {
  return (
    <div>
      <h1 className="text-2xl text-center md:m-1 bg-yellow-200 text-shadow-2xs  text-shadow-amber-50">
        Mens Shirt
      </h1>
      <div className="grid md:grid-cols-4 grid-cols-2 gap-1 	justify-items-center">
        {datacard.map((obj) => {
          return <Card key={obj.id} data={obj} />;
        })}
      </div>
    </div>
  );
}

function Card({ data }) {
  const { name, description, images, discountPrice, price, discount, id } =
    data;
  return (
    <div
      key={id}
      className="md:w-63  md:mt-5 mt-2 border-2 border-blue-100 p-1 hover:rotate-8 group shadow-lg shadow-gray-400 transition-all duration-500 "
    >
      <figure>
        <div className="overflow-hidden relative md:size-60 size-45  bg-red-100 group">
          <img
            src={images[0]}
            alt={name}
            className="size-full object-cover group-hover:-translate-x-60 transition-all duration-400"
          />
          <img
            src={images[1]}
            alt={name}
            className=" absolute inset-0 size-60 translate-x-60 group-hover:-translate-x-60 transition-all duration-2000 easy-in-out"
          />
          <img
            src={images[2]}
            alt={name}
            className="absolute inset-0 size-60 translate-x-120 group-hover:-translate-x-120 transition-all duration-4000 easy-in-out"
          />
          <img
            src={images[3]}
            alt={name}
            className="absolute inset-0 size-60 translate-x-180 group-hover:-translate-x-180 transition-all duration-6000 easy-in-out"
          />
        </div>

        <h1 className="text-lg text-left text-black! font-bold">{name}</h1>
      </figure>
      <p className="text-xs mt-1">{description}</p>
      <span className="text-black! font-bold text-lg">Rs. {discountPrice}</span>
      <span className="ml-2 text-sm line-through text-black!">{price}</span>
      <span className=" ml-2 text-red-500!  group-hover:text-2xl ">
        ({discount})
      </span>
      <div className="flex justify-between p-1">
        <button className="bg-yellow-300 p-1 rounded-lg hover:animate-pulse active:translate-y-1 active:scale-95 transition-all-ease duration-300">
          <span>Add to Cart</span>
        </button>
        <Link to={`/product/${id}`}>
          <button className="bg-yellow-300 p-1 rounded-lg hover:animate-pulse active:translate-y-1 active:scale-95 transition-all-ease duration-300">
            <span>View</span>
          </button>
        </Link>
      </div>
    </div>
  );
}
