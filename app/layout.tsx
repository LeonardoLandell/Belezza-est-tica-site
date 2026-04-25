import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Bellezza Estética",
  description: "Sua beleza, nossa arte — clínica de estética e bem-estar.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-white text-gray-900 font-sans">
        <Navbar />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
