import React from "react";
import Header from "../../components/Header";

export default function Home() {
  return (
    <div>
      <Header />
      <div className="p-20 w-full text-center bg-white ">
        <b className="text-5xl">JANE BLOGLIFE</b>
        <div className="flex justify-center gap-2 items-center mt-10">
          <p className="">Welcome to the blog of</p>
          <span className="px-2 bg-black text-white">Jane's world</span>
        </div>
      </div>
      <div className="relative auto-fit h-[130vh] bg-center bg-cover bg-no-repeat bg-[url('https://www.w3schools.com/w3images/jane.jpg')] bg-cover bg-center">
        <div className="absolute top-0 ml-5 mt-75 text-white space-y-5">
          <h1 className="text-4xl">Jane's</h1>
          <b className="text-6xl ">FASHION BLOG</b>
          <h1 className="bg-gray-300 p-2 w-25 mt-5 text-black">SUBSCRIBE</h1>
        </div>
      </div>
    </div>
  );
}
