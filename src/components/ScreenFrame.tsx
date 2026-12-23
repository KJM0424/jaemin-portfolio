import Image from "next/image";

import type { Screen } from "@/data/screens";

type Props = {
  shot: Screen;
  /** 화면 캡처의 표시 폭(px) */
  width?: number;
  className?: string;
};

/**
 * 케이스 상세 머리 아래 실제 화면 캡처 한 장. --tint 면 위에 1px 테두리와 12px 모서리로만 놓는다.
 * 틀은 캡처 폭에 맞추고 화면 폭을 가득 채우지 않는다.
 */
export function ScreenFrame({ shot, width = 240, className = "" }: Props) {
  return (
    <figure className={`screen-frame inline-block p-4 md:p-6 ${className}`}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        priority
        sizes={`${width}px`}
        className="screen-shot"
        style={{ width, maxWidth: "100%" }}
      />
    </figure>
  );
}
