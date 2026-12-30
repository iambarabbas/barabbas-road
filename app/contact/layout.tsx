import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Barabbas Road Church in Miramar, San Diego. Call 858.330.1223, email info@barabbas.com, or visit us at 7340 Miramar Rd, Suite 106, San Diego, CA 92126 every Sunday at 10am.",
  alternates: { canonical: "https://barabbas.com/contact/" },
  openGraph: {
    title: "Contact | Barabbas Road Church — San Diego",
    description:
      "Get in touch with Barabbas Road Church. 7340 Miramar Rd, Suite 106, San Diego, CA 92126. Call 858.330.1223.",
    url: "https://barabbas.com/contact/",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
