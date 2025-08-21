"use client";

import { usePathname } from "next/navigation";
import Sidebar from "@/components/Sidebar";

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const hideSidebarRoutes = ["/signup", "/login"];
  const shouldHideSidebar = hideSidebarRoutes.includes(pathname);

  return (
    <div className="flex min-h-screen">
      {!shouldHideSidebar && <Sidebar />}
      <main
        className={`flex-1 ${
          shouldHideSidebar ? "" : "bg-gray-100 p-6"
        }`}
      >
        {children}
      </main>
    </div>
  );
}
