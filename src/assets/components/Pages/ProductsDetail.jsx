import { useParams } from "react-router-dom";
import Datacard from "./Datacard.jsx";
import { useState } from "react";
import { FaArrowLeft } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa6";
import { TbArrowBackUp } from "react-icons/tb";

import { Link } from "react-router-dom";
export default function ProductsDetail() {
  let obj = useParams(); //always gives a object,use: get dynamic value
  //url end point num , inshort product num
  let Cards = Datacard.filter((data) => data.id == obj.id);

  return (
    <div className="md:min-h-[73vh] ">
      {Cards.map((Card) => {
        return <Detail key={Card.id} data={Card} />;
      })}
    </div>
  );
}

function Detail({ data }) {
  const { name, description, images, discountPrice, price, discount, id } =
    data;
  const [imgm, setimgm] = useState(images[0]);

  return (
    <div key={id} className="md:px-5 px-1 flex md:flex-row flex-col md:gap-10 ">
      <div className=" md:sticky md:top-5 md:size-[50%] ">
        <div>
          <button
            onClick={() => setimgm(images[-1])}
            className="hover:scale-105 active:scale-92 active:-translate-x-3 md:hidden absolute left-2 top-60 transform-all duration-500"
          >
            <FaArrowLeft />
          </button>
          <Link to={"/product"}>
            <button className="absolute right-2 top-20 md:hidden hover:bg-blue-400 border border-red-500 hover:border-black bg-yellow-300 p-1 rounded-2xl active:translate-y-50 active:opacity-20 active:rotate-60 transition-all duration-700">
              <TbArrowBackUp />
            </button>
          </Link>
          <button
            onClick={() => setimgm(images[+1])}
            className="hover:scale-105 active:scale-92 active:translate-x-3 md:hidden absolute right-2 top-60 transform-all duration-500"
          >
            <FaArrowRight />
          </button>
        </div>

        <img
          src={imgm}
          alt={name}
          className=" object-cover md:h-[60vh] md:w-[40vw] size-[80vw] mx-auto border-2 rounded-lg border-red-400 "
        />

        <div className="flex flex-row m-3 justify-between">
          <button className="hover:bg-blue-400 border border-red-500 hover:border-black bg-yellow-300 p-2 rounded-lg hover:animate-pulse active:translate-y-1 active:scale-95 transition-all-ease duration-300">
            Add to cart
          </button>
          <button className="hover:bg-blue-400 border border-red-500 hover:border-black bg-yellow-300 p-2 rounded-lg hover:animate-pulse active:translate-y-1 active:scale-95 transition-all-ease duration-300">
            Buy Now
          </button>
        </div>
      </div>

      <div className="border border-gray-400 m-3 p-1">
        <Link to={"/product"}>
          <button className="absolute md:right-50 hidden md:block hover:bg-blue-400 border border-red-500 hover:border-black bg-yellow-300 p-1 rounded-2xl active:translate-y-50 active:opacity-20 active:rotate-60 transition-all duration-700">
            Back
          </button>
        </Link>
        <h1 className=" text-3xl">{name}</h1>
        <span className="text-black! font-bold text-sm">
          Rs. {discountPrice}
        </span>
        <span className="ml-2 text-xs line-through text-black!">{price}</span>
        <span className=" ml-2 text-red-500!  group-hover:text-base ">
          ({discount})
        </span>
        <p>{description}</p>
        <div className="flex flex-row gap-2 pt-10">
          {images.map((img, idx) => {
            return (
              <button
                key={idx}
                onClick={() => {
                  setimgm(images[idx]);
                }}
              >
                <img
                  src={images[idx]}
                  alt={name}
                  className=" size-15 border border-gray-400   active:border-purple-500"
                />
              </button>
            );
          })}
        </div>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Placeat,
          error voluptate quisquam culpa ad nisi illo harum est voluptatem
          tenetur esse <br /> reiciendis aperiam iste facilis? Ab temporibus aut
          repellat facilis. Et quasi minus non nostrum explicabo temporibus
          accusamus, labore nulla iste unde, quod ipsam fugiat laboriosam
          incidunt reprehenderit a autem, hic ad? <br /> Aspernatur explicabo
          minima quibusdam. Quae excepturi beatae ad! Iure sint doloribus
          delectus, dolorum provident quibusdam et aliquam blanditiis quaerat ad
          corrupti maiores eaque, labore esse! Officia optio praesentium <br />{" "}
          impedit voluptatibus odio nam, non eos ad voluptas placeat autem.
          Repellendus ullam aliquam exercitationem <br /> veritatis facilis
          eveniet facere beatae. Itaque, quasi amet ea possimus ullam
          consectetur ducimus alias inventore velit <br /> fugiat? Voluptatibus
          numquam quam hic quia voluptatem vero inventore est! Vero illum eius
          maxime iure eum. Nulla error <br /> facilis modi rerum totam inventore
          soluta ratione? Commodi illo cupiditate magni error natus eum sit,
          repellendus vitae do <br /> lorem iste dolor et tempora. Quidem,
          consectetur minima sint ullam minus neque, <br /> nihil iste corporis
          maiores omnis ipsa officiis eius molestiae impedit. Nihil rem
          provident voluptates eius! Pariatur rem explicabo incidunt, commodi
          saepe porro quia. Sapiente sunt, dolores, <br /> porro temporibus eum
          minima eligendi natus quam alias blanditiis aperiam! Esse quam natus
          culpa fuga, quaerat animi quisquam deserunt, dignissimos incidunt
          fugiat maiores corrupti aliquam in tempore? Possimus saepe quidem,
          ducimus <br /> doloribus doloremque nesciunt, quas vel odio ullam quam
          omnis est laborum dolore rerum id? Dolores dolorum labore architecto
          consectetur repellat non hic id, dolorem accusantium sed. Corporis
          repellat accusamus maiores <br /> libero nihil voluptatum voluptate
          exercitationem perferendis dicta quisquam ex porro ut natus, magni
          eveniet consequuntur laboriosam deserunt repellendus magnam dolore? A
          necessitatibus maxime unde doloremque distinctio. Corporis soluta
          inventore, quas assumenda <br /> et atque doloremque quia, blanditiis
          ipsa placeat quis veritatis tenetur esse, quaerat officia nulla ad!
          Inventore aperiam necessitatibus voluptatibus explicabo iusto numquam
          quaerat ea labore?
        </p>
      </div>
    </div>
  );
}
