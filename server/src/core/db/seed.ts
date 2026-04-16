import { db } from "./index.js";
import { CategoryGroups, Categories } from "./schema.js";

const muscleGroups = [
  { name: "Chest", sub: ["Upper Chest", "Middle Chest", "Lower Chest"] },
  {
    name: "Back",
    sub: ["Upper Back", "Middle Back", "Lower Back", "Traps", "Lats"],
  },
  { name: "Shoulders", sub: ["Front Delts", "Side Delts", "Rear Delts"] },
  { name: "Arms", sub: ["Biceps", "Triceps", "Forearms"] },
  { name: "Legs", sub: ["Quads", "Hamstrings", "Glutes", "Calves"] },
  { name: "Abs", sub: ["Upper Abs", "Lower Abs"] },
  { name: "Cardio", sub: ["HIIT", "LISS", "Cardio"] },
];

export async function seedDatabase() {
  try {
    const existingGroups = await db.select().from(CategoryGroups);

    if (existingGroups.length === 0) {
      console.log("Seeding muscle groups...");

      for (const group of muscleGroups) {
        const [insertedGroup] = await db
          .insert(CategoryGroups)
          .values({ name: group.name })
          .returning();

        console.log(`Seeding Categories for group: ${group.name}...`);

        for (const subName of group.sub) {
          await db.insert(Categories).values({
            categoryGroupId: insertedGroup.id,
            name: subName,
          });
        }
      }

      console.log("Seeding completed successfully.");
    } else {
      console.log(
        "Category groups already exist. Checking for missing Categories...",
      );
    }
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

// Allow direct execution
const isDirectRun =
  process.argv[1]?.endsWith("seed.ts") || process.argv[1]?.endsWith("seed.js");

if (isDirectRun) {
  seedDatabase()
    .then(() => {
      console.log("Seed finished.");
      process.exit(0);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
