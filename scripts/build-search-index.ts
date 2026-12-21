import { catalog, write } from "./catalog";
write(
  "public/search.json",
  catalog().map(
    ({ slug, meta: { title, category, tags = [], summary, description } }) => ({
      slug,
      title,
      category,
      tags,
      summary: summary ?? description,
    }),
  ),
);
