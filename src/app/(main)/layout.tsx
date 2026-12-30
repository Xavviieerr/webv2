import { ReactNode } from "react";
import "../global.css";
import NewSubHeading from "@/components/newlayout/newsubheading";
import Footer from "@/components/layouts/Footer";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";

import NewHeader from "@/components/newlayout/newHeader";

const plusSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-sans",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  //  style={{ fontFamily: "system-ui" }}
  return (
    <div className={`bg-backg ${plusSans.className}`}>
      <div className="sticky top-0 z-50 bg-backg">
        {/* <NewSubHeading /> */}
        <NewHeader />
      </div>
      <div>{children}</div>
      <Footer />
    </div>
  );
}
