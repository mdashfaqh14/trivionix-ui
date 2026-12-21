import { decode, registryTheme, themeId } from "../../site/theme";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ item: string }> },
) {
  const { item } = await params;
  const id = /^theme-([\w-]{1,512})\.json$/.exec(item)?.[1];
  if (id) {
    const settings = decode(Buffer.from(id, "base64url").toString("utf8"));
    if (themeId(settings) === id) return Response.json(registryTheme(settings));
  }
  return new Response("Unknown theme", { status: 404 });
}
