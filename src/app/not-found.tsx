import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "없는 주소",
};

export default function NotFound() {
  return (
    <Container className="section">
      <div className="text-measure">
        <h1 className="type-h1">없는 주소입니다</h1>
        <p className="type-lead mt-4">주소가 바뀌었거나 아직 만들지 않은 페이지입니다.</p>
        <p className="mt-1 text-muted">첫 화면에서 프로젝트 목록을 볼 수 있습니다.</p>
        <p className="mt-8">
          <Link href="/" className="btn btn-primary">
            첫 화면으로 돌아가기
          </Link>
        </p>
      </div>
    </Container>
  );
}
