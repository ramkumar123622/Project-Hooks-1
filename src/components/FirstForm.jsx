import { Button, Form, Input } from "@heroui/react";
import React, { useState } from "react";

export default function FirstForm() {
  const [submitted, setSubmitted] = useState(null);
  const onSubmit = () => {
    e.preventDefault();
    const data = object.formEntries(new FormData(e.current.target));
    setSubmitted(data);
  };
  return (
    <Form
      className="w-full max-w-xs mx-auto mt-20 space-y-5"
      onSubmit={onSubmit}
    >
      <Input
        isRequired
        errorMessage="Please enter a valid email"
        label="Email"
        labelPlacement="outside"
        name="email"
        type="email"
        placeholder="Enter your email"
      />
      <Button type="submit" varient="bordered">
        Submit
      </Button>
      {submitted && (
        <div className="text-small text-default-500">
          You submitted: <code>{JSON.stringify(submitted)}</code>
        </div>
      )}
    </Form>
  );
}
