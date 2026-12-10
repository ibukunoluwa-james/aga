import Link from "next/link";
import { PageHeader, Section } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" intro="The page you are looking for does not exist or has moved." />
      <Section><Link href="/" className="font-semibold text-indigo underline">Back to home</Link></Section>
    </>
  );
}
