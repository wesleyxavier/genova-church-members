import type { Metadata } from "next";
import { Alata, Instrument_Sans } from "next/font/google";
import { AppLayout, ThemeScript, type NavItem } from "genova-church-ui";
import "./globals.css";

const alata = Alata({
  variable: "--font-alata",
  subsets: ["latin"],
  weight: "400",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Membros",
  description: "Cadastro de membros — IPB Jardim Alvorada",
};

const navItems: NavItem[] = [{ href: "/", label: "Membros", icon: "●" }];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${alata.variable} ${instrumentSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body>
        <AppLayout appName="Genova Membros" navItems={navItems}>
          {children}
        </AppLayout>
      </body>
    </html>
  );
}
