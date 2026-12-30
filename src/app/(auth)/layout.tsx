import { buildNoIndexMetadata } from "@/lib/seo";
import React, { ReactNode } from "react";

export const metadata = buildNoIndexMetadata("Account");

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="bg-white min-h-screen w-full min-w-0 overflow-x-hidden">
      {children}
    </div>
  );
};

export default AuthLayout;
