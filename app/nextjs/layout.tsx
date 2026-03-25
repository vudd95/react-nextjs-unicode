import React from "react";
import MenuNextJS from "./_components/MenuNextJS";

interface LayoutProps {
  children: Readonly<React.ReactNode>;
}

const NextJSLayoutPage = ({ children }: LayoutProps) => {
  return (
    <div className="w-full flex">
      <MenuNextJS />
      <div>{children}</div>
    </div>
  );
};

export default NextJSLayoutPage;
