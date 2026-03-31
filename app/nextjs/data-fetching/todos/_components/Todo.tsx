"use client";
import { notFound } from "next/navigation";
import useSWR from "swr";

interface TodoProps {
  id: string;
}

interface CustomError extends Error {
  status?: number;
  message: string;
}

const getPost = async ({ id, token }: { id: string; token?: string }) => {
  const headers: HeadersInit = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const response = await fetch(`http://localhost:3001/todos/${id}`, {
    headers,
  });
  if (response.status === 404) {
    const error: CustomError = new Error("Post not found");
    error.status = response.status;
    throw error;
  }
  if (!response.ok) {
    throw new Error("Failed to fetch todo details");
  }
  return response.json();
};

const Todo = ({ id }: TodoProps) => {
  const {
    data: todo,
    isLoading,
    error,
  } = useSWR(`/posts/${id}`, () => {
    const token = localStorage.getItem("token") ?? "";
    return getPost({ id, token });
  });
  if (isLoading) {
    return <h2>Loading...</h2>;
  }
  if (error?.status === 404) {
    return notFound();
  }
  if (error) {
    return <h2>{error.message}</h2>;
  }
  return <div>{todo.body}</div>;
};

export default Todo;
