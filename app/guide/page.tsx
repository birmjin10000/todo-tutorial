import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "사용법 | todo",
  description: "할 일 앱 사용법 안내",
}

const STEPS: { title: string; body: string }[] = [
  {
    title: "할 일 추가",
    body: "입력창에 할 일을 쓰고 Enter를 누르세요. 새 항목은 목록 맨 위에 추가되고, 필터는 자동으로 \"전체\"로 돌아갑니다.",
  },
  {
    title: "완료 표시",
    body: "항목 왼쪽 체크박스를 누르면 완료로 바뀌고 글자에 취소선이 생깁니다. 다시 누르면 진행중으로 돌아갑니다.",
  },
  {
    title: "내용 수정",
    body: "항목의 글자를 더블클릭하면 수정할 수 있습니다. Enter 또는 다른 곳을 눌러 저장하고, Esc로 취소합니다. 빈 값이면 원래 내용이 유지됩니다.",
  },
  {
    title: "삭제",
    body: "항목 오른쪽 휴지통 아이콘을 누르면 그 항목이 삭제됩니다.",
  },
  {
    title: "필터로 골라 보기",
    body: "\"전체\", \"진행중\", \"완료\" 탭으로 보고 싶은 항목만 골라 볼 수 있습니다.",
  },
  {
    title: "완료한 일 지우기",
    body: "완료한 항목이 있으면 목록 아래에 \"완료한 일 지우기\" 버튼이 나타납니다. 누르면 완료한 항목이 한꺼번에 삭제됩니다.",
  },
]

export default function GuidePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
      <ol className="flex flex-col gap-4">
        {STEPS.map(({ title, body }, i) => (
          <li key={title} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
              {i + 1}
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-semibold">{title}</h2>
              <p className="text-sm text-muted-foreground">{body}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-xs text-muted-foreground">
        할 일은 이 브라우저(localStorage)에 저장되며, 다른 기기와는 공유되지 않습니다.
      </p>
      <Link href="/" className="text-sm underline underline-offset-4">
        ← 내 할 일로 돌아가기
      </Link>
    </main>
  )
}
