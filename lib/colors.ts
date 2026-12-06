// 태그(기술 스택·과목 등)에 순서대로 돌려 쓰는 노션 스타일 색 — 실제 색은 globals.css의 .tag-0 ~ .tag-7
export function tagColor(index: number) {
  return `tag tag-${((index % 8) + 8) % 8}`;
}

// 같은 글자는 언제나 같은 색이 되도록 (과목 이름 등)
export function tagColorFor(label: string) {
  let h = 0;
  for (const ch of label) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return tagColor(1 + (h % 7));
}

// 예전 디자인의 그라데이션 제목 자리 — 이제는 차분한 기본 글자색
export const GRADIENT_TEXT = "text-ink";

// 테두리만 있는 상자 (노션 블록 느낌)
export const BOX = "rounded-lg border border-hairline bg-card";
