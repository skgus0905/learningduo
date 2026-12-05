import type { ReactNode } from "react";

/** 앱 화면을 담는 틀 — 폰 모양이나 가짜 상태 바 없이, 화면 전체(최대 430px 폭)를 UX/UI로만 채웁니다. */
export function PhoneFrame({
	children,
}: {
	children: ReactNode;
	bareStatusBar?: boolean;
}) {
	return <div className="app-frame">{children}</div>;
}
