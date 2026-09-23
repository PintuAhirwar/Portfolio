import type { Metadata } from "next";
import { Urbanist, Playfair_Display, DM_Mono } from "next/font/google";
import "@/public/assets/css/vendors/bootstrap.min.css";
import "@/public/assets/css/vendors/swiper-bundle.min.css";
import "@/public/assets/css/vendors/carouselTicker.css";
import "@/public/assets/css/vendors/magnific-popup.css";
import "@/public/assets/fonts/remixicon/remixicon.css";
import "@/public/assets/css/main.css";

const urbanist = Urbanist({
    weight: ["300", "400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--urbanist",
    display: "swap",
});
const playfair_display = Playfair_Display({
    weight: ["400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--playpair",
    display: "swap",
});
const dmMono = DM_Mono({
    weight: ["300", "400", "500"],
    subsets: ["latin"],
    variable: "--dmMono",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Pintu Ahirwar — Full Stack Developer & Creative Designer",
    description: "Portfolio of Pintu Ahirwar — Full Stack Developer building real-world web applications with Django & Next.js, and Graphic & Notes Designer with 3+ years experience and 50+ published study notes.",
    keywords: ["Pintu Ahirwar", "Full Stack Developer", "Next.js", "Django", "Graphic Designer", "Notes Designer", "Indore Developer"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" data-bs-theme="dark" className="zelio">
            <body className={`${urbanist.variable} ${playfair_display.variable} ${dmMono.variable}`}>{children}</body>
        </html>
    );
}
