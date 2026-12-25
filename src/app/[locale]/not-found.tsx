import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { NotFoundSign } from "@/shared/components";

export default async function LocaleNotFound() {
  const t = await getTranslations("notFound");

  return (
    <NotFoundSign title={t("title")} desc={t("desc")}>
      <Link href="/" className="inline-flex min-h-12 items-center rounded-lg bg-route px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-white">
        {t("back")}
      </Link>
    </NotFoundSign>
  );
}
