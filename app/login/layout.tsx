import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Portal Sign In | Balaji Prime Media",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
