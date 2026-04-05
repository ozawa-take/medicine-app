import Link from "next/link";

export default function Home() {
  return (
    <main className="container page">
      <section className="hero">
        <h2>家族の薬・通院管理を、もっとわかりやすく。</h2>
        <p>
          家族が薬の飲み忘れや通院予定の管理に困っていたため、
          スマホでも使いやすいWebアプリとして開発しています。
        </p>

        <div className="buttonRow">
          <Link href="/dashboard" className="primaryButton linkButton">
            ダッシュボードを見る
          </Link>
          <Link href="/medicines" className="secondaryButton linkButton">
            薬一覧へ
          </Link>
        </div>
      </section>
    </main>
  );
}