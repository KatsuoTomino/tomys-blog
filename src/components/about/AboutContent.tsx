"use client";

import Link from "next/link";
import { motion } from "framer-motion";

/* ============================================================
   プロフィールデータ（後で microCMS API に差し替え可能）
   ============================================================ */
const profile = {
  name: "Your Name",
  initial: "Y",
  avatarUrl: "", // 画像 URL があれば設定（空の場合はイニシャルアバター）
  tagline: "仕事・技術・日常を書き留めるメモ帳",
  about: `このブログは、日々の仕事で得た気づき、技術的なメモ、読書の記録、
そして何でもない日常の断片を残す場所です。
完成した文章より、思考の途中を大切にしています。`,
} as const;

const categories = [
  {
    key: "work",
    name: "仕事・業務効率化",
    description: "タスク管理、ツール活用、チームコミュニケーションなど、仕事をもっとシンプルにするためのメモ。",
    color: "var(--color-category-work)",
    bg: "rgba(107,124,92,0.08)",
  },
  {
    key: "tech",
    name: "技術・開発",
    description: "プログラミング、フレームワーク、設計のこと。手を動かしながら学んだことを残します。",
    color: "var(--color-category-tech)",
    bg: "rgba(92,107,124,0.08)",
  },
  {
    key: "daily",
    name: "日常・雑記",
    description: "コーヒーのこと、散歩のこと、気になったものごと。日々の小さな発見の記録。",
    color: "var(--color-category-daily)",
    bg: "rgba(124,107,92,0.08)",
  },
  {
    key: "reading",
    name: "読書・インプット",
    description: "読んだ本、見た映像、聴いたポッドキャスト。知識と感情の輪郭を言葉にする試み。",
    color: "var(--color-category-reading)",
    bg: "rgba(124,92,107,0.08)",
  },
] as const;

const links = [
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
] as const;

/* ============================================================
   アニメーション設定
   ============================================================ */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

function FadeSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================
   メインコンポーネント
   ============================================================ */
export function AboutContent() {
  return (
    <div className="mx-auto max-w-2xl space-y-16 py-4">

      {/* 1. プロフィールセクション */}
      <FadeSection>
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
          {/* アバター */}
          <div className="shrink-0">
            {profile.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="size-[120px] rounded-full object-cover"
                style={{ border: "3px solid var(--color-border-warm)" }}
              />
            ) : (
              <div
                className="flex size-[120px] items-center justify-center rounded-full font-serif text-4xl"
                style={{
                  backgroundColor: "var(--color-bg-muted)",
                  border: "3px solid var(--color-border-warm)",
                  color: "var(--color-accent-warm)",
                }}
              >
                {profile.initial}
              </div>
            )}
          </div>

          {/* テキスト */}
          <div className="flex flex-col gap-2">
            <h1
              className="font-serif text-3xl font-normal sm:text-4xl"
              style={{ color: "var(--color-text-primary)" }}
            >
              {profile.name}
            </h1>
            <p
              className="text-base"
              style={{ color: "var(--color-text-secondary)" }}
            >
              {profile.tagline}
            </p>

            {/* SNS リンク */}
            <div className="mt-3 flex items-center gap-3">
              {links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={l.label}
                  className="transition-opacity hover:opacity-60"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {l.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </FadeSection>

      {/* 区切り線 */}
      <div className="h-px" style={{ backgroundColor: "var(--color-border-warm)" }} />

      {/* 2. このブログについて */}
      <FadeSection>
        <h2
          className="mb-5 font-serif text-2xl font-normal"
          style={{ color: "var(--color-text-primary)" }}
        >
          このブログについて
        </h2>
        <div
          className="rounded-xl p-6"
          style={{
            backgroundColor: "var(--color-bg-card)",
            border: "1px solid var(--color-border-warm)",
          }}
        >
          <p
            className="whitespace-pre-line leading-loose"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {profile.about}
          </p>
        </div>
      </FadeSection>

      {/* 3. カテゴリ紹介 */}
      <FadeSection>
        <h2
          className="mb-5 font-serif text-2xl font-normal"
          style={{ color: "var(--color-text-primary)" }}
        >
          扱うカテゴリ
        </h2>
        <ul className="space-y-4">
          {categories.map((cat) => (
            <motion.li
              key={cat.key}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
            >
              <Link
                href={`/category/${cat.key}`}
                className="group block rounded-xl p-5 transition-opacity hover:opacity-80"
                style={{
                  backgroundColor: cat.bg,
                  border: "1px solid var(--color-border-warm)",
                  borderLeft: `4px solid ${cat.color}`,
                }}
              >
                <p
                  className="mb-1 text-sm font-medium"
                  style={{ color: cat.color }}
                >
                  {cat.name}
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {cat.description}
                </p>
              </Link>
            </motion.li>
          ))}
        </ul>
      </FadeSection>

    </div>
  );
}
