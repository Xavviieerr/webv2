import { ReactNode } from "react";
import "../global.css";
import { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { SearchNav as Navbar } from "@/features/search/components/nav";

export const metadata: Metadata = {
    title: "Sports",
    robots: { index: false, follow: false },
};


const dmSans = DM_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-dm-sans",
});

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <div className={`${dmSans.className} bg-[#F2FEFF]`}>
            
            <Navbar />
            <div className="px-6 py-4">
                {children}
            </div>
        </div>
    );
}