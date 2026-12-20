import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account | Balaji Prime Media",
  description: "Sign up for a Balaji Prime Media client account.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
