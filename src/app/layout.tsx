import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

// Police principale : Simple, Pro, Gratuite
const inter = Inter({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
});

// Police pour les badges et les chiffres (Aspect technique)
const robotoMono = Roboto_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
    display: "swap",
});

export const metadata: Metadata = {
    title: "SANTÉGAB — SIH Roadmap",
    description: "Plan d'implémentation du SIH",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="fr" suppressHydrationWarning>
        <body className={`${inter.variable} ${robotoMono.variable} font-sans antialiased`}>
        <ThemeProvider defaultTheme="dark">
            {children}
        </ThemeProvider>
        </body>
        </html>
    );
}