import { cn } from "@/lib/utils";

type FetchErrorBannerProps = {
  show?: boolean;
  className?: string;
};

/** microCMS 取得失敗時に一覧系ページへ表示 */
export function FetchErrorBanner({ show, className }: FetchErrorBannerProps) {
  if (!show) return null;

  return (
    <div
      role="alert"
      className={cn(
        "mb-6 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-950 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-50",
        className
      )}
    >
      <p className="font-medium">microCMS に接続できませんでした</p>
      <p className="mt-1 text-pretty text-amber-900/90 dark:text-amber-100/90">
        ネットワーク、VPN、ファイアウォール、または{" "}
        <code className="rounded bg-amber-500/15 px-1">.env.local</code> の{" "}
        <code className="rounded bg-amber-500/15 px-1">
          MICROCMS_SERVICE_DOMAIN
        </code>{" "}
        /{" "}
        <code className="rounded bg-amber-500/15 px-1">
          MICROCMS_API_KEY
        </code>{" "}
        を確認してください。
      </p>
    </div>
  );
}
