import { Form } from "@heroui/form";
import { Button, Input } from "@heroui/react";
import { useState } from "react";

export default function SecondForm() {
  const [errors, setErrors] = useState({});
  const onSubmit = (e) => {
    e.preventDefault();

    const data = object.formEnteries(new FormData(e.current.target));
    if (!data.username) {
      setErrors({ username: "Username is requried" });
      return;
    }
    const result = callSever(data);
    setErrors(result.errors);
  };
  return (
    <Form
      className="w-full max-w-xs flex flex-col gap-3"
      validationsErrors={errors}
      onSubmit={onSubmit}
    >
      <Input
        isRequired
        label="Username"
        labelPlacement="outside"
        name="username"
        placeholder="Enter Your username"
        validate={(value) => {
          if (value.length < 3) {
            return "USername must be at least 3 characters long";
          }
          return value === "admin" ? "Nice try!" : null;
        }}
      />

      <Button type="submit" varient="flat">
        Submit
      </Button>
    </Form>
  );
}

// function callSever(data) {
//   return {
//     errors: {
//       username: "sorry, this username is taken.",
//     },
//   };
// }
