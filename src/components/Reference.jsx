import { Button, Input } from "@heroui/react";

import { useRef } from "react";

export default function Reference() {
  const some = useRef();
  const handleRef = () => {
    some.current.focus();
  };

  return (
    <div className="p-5 space-y-5">
      <div>
        <Input ref={some} label="Label" />
      </div>
      <Button onClick={handleRef}>Button</Button>
    </div>
  );
}
