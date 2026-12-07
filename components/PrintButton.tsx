"use client";
// 이력서 페이지를 브라우저 인쇄 기능으로 PDF 저장할 수 있게 하는 버튼입니다.
export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print shrink-0 whitespace-nowrap rounded border border-hairline px-2.5 py-1 font-mono text-xs text-mute transition-colors hover:bg-chip hover:text-ink"
    >
      PDF로 저장
    </button>
  );
}
