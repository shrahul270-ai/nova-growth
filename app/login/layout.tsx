import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Login | Balaji Prime Media",
  description: "Sign in to your Balaji Prime Media client portal.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
