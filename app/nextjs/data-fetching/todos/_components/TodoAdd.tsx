"use client";

import { FormEvent } from "react";
import { mutate } from "swr";

const TodoAdd = () => {
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const title = formData.get("title") as string;
    const body = formData.get("body") as string;
    const response = await fetch("http://localhost:3001/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, body }),
    });
    if (!response.ok) {
      throw new Error("Failed to post data");
    }

    const newTodo = await response.json();

    mutate(
      "/todos",
      (data: { id: number; title: string; body: string }[] | undefined) => {
        if (data) {
          return [...data, newTodo];
        }
      },
      {
        revalidate: false,
      },
    );
    (e.target as HTMLFormElement).reset();
  };
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="">Title</label>
        <input type="text" name="title" placeholder="Title..." />
      </div>
      <div>
        <label htmlFor="">Body</label>
        <input type="text" name="body" placeholder="Body..." />
      </div>
      <button type="submit">Add</button>
    </form>
  );
};

export default TodoAdd;
