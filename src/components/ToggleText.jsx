import { Button } from "@heroui/button";
import React, { useState } from "react";

export default function ToggleText() {
  const [text, setText] = useState(true);
  const handleText = () => {
    setText((preview) =>
      preview === "Hello Friend" ? "Good Bye Friend" : "Hello Friend"
    );
  };
  return (
    <div className=" w-100 h-4 mx-auto mt-30 text-center space-y-5">
      <h1 className=" p-5 ml-30 w-40 bg-blue-200 ">{text}</h1>
      <Button onClick={handleText} className="bg-yellow-400">
        Toggle Text
      </Button>
    </div>
  );
}
