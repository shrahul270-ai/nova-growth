import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Client Account | Balaji Prime Media",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
