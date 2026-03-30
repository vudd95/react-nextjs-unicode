import Link from "next/link";
import { MENU_NEXTJS_LIST } from "../data";
import ActiveLink from "@/components/ActiveLink";

const MenuNextJS = () => {
  return (
    <div className="flex flex-col gap-10 w-100 h-screen px-5 py-6 border-r border-r-gray-700">
      <h1 className="text-[36px] font-semibold text-shadow-white">
        Learn NextJS
      </h1>
      <div className="flex flex-col gap-4">
        {MENU_NEXTJS_LIST.map((item) => (
          <ActiveLink
            key={item.id}
            url={item.url}
            title={item.title}
            exact={item.exact}
          />
        ))}
      </div>
    </div>
  );
};

export default MenuNextJS;
