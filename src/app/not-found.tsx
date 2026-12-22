import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "없는 주소",
};

export default function NotFound() {
  return (
    <Container className="py-16 md:py-24">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="type-h1 mt-3">없는 주소입니다</h1>
      <p className="mt-4 text-muted">주소가 바뀌었거나 아직 만들지 않은 페이지입니다. 아래 링크로 첫 화면에 돌아가 프로젝트를 볼 수 있습니다.</p>
      <Link href="/" className="mt-8 inline-block text-accent underline underline-offset-4">
        첫 화면으로 돌아가기
      </Link>
    </Container>
  );
}
