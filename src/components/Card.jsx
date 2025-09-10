import React from "react";

export default function Card(props) {
  return (
    <div>
      <label htmlFor="text" className="ml-25 text-2xl ">
        Text:
      </label>

      <input
        type="text"
        onChange={(e) => props.setName(e.target.value)}
        className="p-1 rounded-xl border-1 mt-10 ml-2"
      />
      <p className="ml-25 mt-5 p-2 font-semibold">
        Name state variable ki value inside the Card: {props.name}
      </p>
    </div>
  );
}
