import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <main>
      <Container className="py-24">
        <h1 className="text-3xl font-semibold">404</h1>
        <p className="mt-4 max-w-[36ch] leading-7">页面不存在。This page is not in the catalog.</p>
        <Link href="/" className="mt-6 inline-flex min-h-11 items-center text-brand">
          首页 / Home
        </Link>
      </Container>
    </main>
  );
}
