"use client";
import Link from "next/link";
import useSWR from "swr";

const getPosts = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }
  return response.json();
};

const TodoList = () => {
  const {
    data: posts,
    isLoading,
    error,
  } = useSWR("posts", getPosts, {
    fallbackData: [],
  });
  if (isLoading) {
    return <h2>Loading...</h2>;
  }
  if (error) {
    return <h2>{error.message}</h2>;
  }
  return (
    <div className="w-full flex flex-col gap-5">
      <span>Todo List Clone</span>
      {posts.map((post: { id: number; title: string; body: string }) => (
        <div className="" key={post.id}>
          <h2>
            <Link href={`/nextjs/data-fetching/todos/${post.id}`}>
              {post.id}: {post.title}
            </Link>
          </h2>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
