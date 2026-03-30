import React from "react";
import MenuNextJS from "./_components/MenuNextJS";

interface LayoutProps {
  children: Readonly<React.ReactNode>;
}

const NextJSLayoutPage = ({ children }: LayoutProps) => {
  return (
    <div className="w-full flex">
      <MenuNextJS />
      <div className="w-full px-6 py-10">{children}</div>
    </div>
  );
};

export default NextJSLayoutPage;
