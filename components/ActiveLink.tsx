"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

interface ActiveLinkProps {
  url: string;
  title: string;
  exact?: boolean;
  className?: string;
}

const normalizePath = (path: string) => {
  if (path !== "/" && path.endsWith("/")) {
    return path.slice(0, -1);
  }
  return path;
};

const isActivePath = ({
  currentPath,
  targetPath,
  exact,
}: {
  currentPath: string;
  targetPath: string;
  exact: boolean;
}) => {
  if (targetPath === "/") {
    return currentPath === "/";
  }

  if (exact) {
    return currentPath === targetPath;
  }

  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
};

const ActiveLink = ({
  url,
  title,
  exact = false,
  className,
}: ActiveLinkProps) => {
  const pathname = usePathname();
  const currentPath = normalizePath(pathname);
  const targetPath = normalizePath(url);

  const isActive = isActivePath({
    currentPath,
    targetPath,
    exact,
  });

  return (
    <Link
      href={url}
      className={clsx(
        "block px-4 py-3 rounded-xl border transition-all",
        isActive
          ? "bg-blue-500 text-white border-blue-500"
          : "text-gray-300 border-transparent hover:bg-gray-800 hover:text-white",
        className,
      )}
    >
      {title}
    </Link>
  );
};

export default ActiveLink;
