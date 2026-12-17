import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Portal | Balaji Prime Media",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen selection:bg-indigo-600 selection:text-white antialiased">
      {children}
    </div>
  );
}
