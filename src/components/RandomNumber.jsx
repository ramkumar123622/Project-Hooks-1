import { Button } from "@heroui/button";
import React, { useState } from "react";

export default function RandomNumber() {
  const [random, setRandom] = useState(0);

  const handleRandom = () => {
    const randNum = Math.floor(Math.random() * 100) + 1; // 1–100
    setRandom(randNum);
  };

  return (
    <div className="flex flex-col gap-4 items-center justify-center min-h-screen">
      <div className="text-center">
        <p className="text-lg font-semibold">Random Number: {random}</p>
        {random > 50 ? (
          <p className="text-green-600">You are senior</p>
        ) : random < 20 ? (
          <p className="text-red-600">You are junior</p>
        ) : (
          <p className="text-yellow-600">You are regular</p>
        )}
      </div>
      <Button
        onClick={handleRandom}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Generate Random Number
      </Button>
    </div>
  );
}
