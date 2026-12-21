import Gallery from "./site/gallery";
import entries from "@/public/search.json";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ fixture?: string }>;
}) {
  if (
    process.env.TX_GALLERY_FIXTURE === "1" &&
    (await searchParams).fixture === "large"
  ) {
    const { large } = await import("../tests/fixtures/gallery");
    return <Gallery entries={large} />;
  }
  return <Gallery entries={entries} />;
}
