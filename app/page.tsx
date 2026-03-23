import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full h-screen flex items-center justify-center gap-10">
      <Link
        href={"/react"}
        className="px-10 py-5 rounded-2xl border border-gray-400 hover:bg-blue-500 transition-all"
      >
        ReactJS
      </Link>
      <Link
        href={"/nextjs"}
        className="px-10 py-5 rounded-2xl border border-gray-400 hover:bg-blue-500 transition-all"
      >
        NextJS
      </Link>
    </div>
  );
}
