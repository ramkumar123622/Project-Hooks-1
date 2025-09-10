import { Button } from "@heroui/button";
import React, { useState } from "react";

export default function InputSaver() {
  const [input, setInput] = useState("input");
  const handleChange = (event) => {
    setInput(event.target.value);
  };

  const clearInput = () => {
    setInput("");
  };

  return (
    <div className="w-80 h-40 bg-gray-300 text-center mx-auto flex flex-col gap-4 items-center justify-center p-4">
      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Type Somethings..."
        className=" border-1 "
      />
      <Button onClick={clearInput} className="bg-blue-500">
        Clear
      </Button>
    </div>
  );
}
