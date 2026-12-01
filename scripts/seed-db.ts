import { blocks, templates } from "../data/catalog";
import { closeDb, getDb, resourceItems } from "../server/db";

async function seed() {
  const db = await getDb();
  if (!db) throw new Error("DATABASE_URL is required for db:seed");

  for (const item of blocks) {
    await db
      .insert(resourceItems)
      .values({
        id: item.id,
        kind: "block",
        nameAr: item.nameAr,
        nameEn: item.nameEn,
        category: item.category,
        categoryAr: item.categoryAr,
        program: item.program,
        unit: item.unit,
        insertionPoint: item.insertionPoint,
        license: item.license,
        views: item.views,
        size: item.size,
        accent: item.accent,
        description: item.description,
        tags: item.tags,
        isPublished: 1,
      })
      .onDuplicateKeyUpdate({
        set: {
          nameAr: item.nameAr,
          nameEn: item.nameEn,
          category: item.category,
          categoryAr: item.categoryAr,
          program: item.program,
          unit: item.unit,
          insertionPoint: item.insertionPoint,
          license: item.license,
          views: item.views,
          size: item.size,
          accent: item.accent,
          description: item.description,
          tags: item.tags,
          isPublished: 1,
        },
      });
  }

  for (const item of templates) {
    await db
      .insert(resourceItems)
      .values({
        id: item.id,
        kind: "template",
        nameAr: item.nameAr,
        nameEn: item.nameEn,
        category: item.category,
        categoryAr: item.category,
        views: [],
        tags: [],
        description: item.description,
        format: item.format,
        scale: item.scale,
        license: "نسخة تعليمية تجريبية",
        isPublished: 1,
      })
      .onDuplicateKeyUpdate({
        set: {
          nameAr: item.nameAr,
          nameEn: item.nameEn,
          category: item.category,
          categoryAr: item.category,
          views: [],
          tags: [],
          description: item.description,
          format: item.format,
          scale: item.scale,
          license: "نسخة تعليمية تجريبية",
          isPublished: 1,
        },
      });
  }

  console.log(`[Database] Seeded ${blocks.length + templates.length} published resources`);
}

seed()
  .catch((error) => {
    console.error("[Database] Seed failed", error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDb();
  });
