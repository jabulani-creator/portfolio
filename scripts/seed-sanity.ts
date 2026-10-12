/**
 * Seed case studies into Sanity (write token required).
 *
 * Usage:
 *   1. .env.local: NEXT_PUBLIC_SANITY_PROJECT_ID + SANITY_API_TOKEN
 *   2. npm run seed:sanity
 *
 * Optional: SEED_PUBLISH=true — sets isPublished on seeded docs
 */

import { config as loadEnv } from "dotenv";
import { resolve } from "path";

loadEnv({ path: resolve(process.cwd(), ".env.local") });
loadEnv({ path: resolve(process.cwd(), ".env") });

async function main() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();
  if (!projectId) {
    console.error(
      "Missing NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local\n" +
        "sanity.io/manage → your project → Settings → copy Project ID into .env.local"
    );
    process.exit(1);
  }

  const token = process.env.SANITY_API_TOKEN?.trim();
  if (!token) {
    console.error(
      "Missing SANITY_API_TOKEN in .env.local\n" +
        "sanity.io/manage → your project → API → Tokens → Editor"
    );
    process.exit(1);
  }

  const dataset =
    process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";
  const publish = process.env.SEED_PUBLISH === "true";

  const { createClient } = await import("@sanity/client");
  const { buildEmmasdaleCaseStudyDocument } = await import(
    "./seed/case-studies/emmasdale"
  );
  const { buildNikwisaCaseStudyDocument } = await import(
    "./seed/case-studies/nikwisa"
  );
  const { buildRoadstarCaseStudyDocument } = await import(
    "./seed/case-studies/roadstar"
  );

  const client = createClient({
    projectId,
    dataset,
    apiVersion: "2023-08-29",
    token,
    useCdn: false,
  });

  type CaseStudySeedDocument = {
    _id: string;
    _type: "caseStudy";
    isPublished?: boolean;
    [key: string]: unknown;
  };

  const only = process.env.SEED_ONLY?.trim().toLowerCase();
  const documents: CaseStudySeedDocument[] = [
    buildEmmasdaleCaseStudyDocument({ isPublished: publish }) as CaseStudySeedDocument,
    buildNikwisaCaseStudyDocument({ isPublished: publish }) as CaseStudySeedDocument,
    buildRoadstarCaseStudyDocument({ isPublished: publish }) as CaseStudySeedDocument,
  ].filter((doc) => !only || doc._id.toLowerCase().includes(only));

  if (documents.length === 0) {
    console.error(`SEED_ONLY=${only} matched no case studies.`);
    process.exit(1);
  }

  for (const doc of documents) {
    const result = await client.createOrReplace(doc);
    console.log(
      `Upserted ${result._type} ${result._id} (published: ${doc.isPublished ?? false})`
    );
  }

  console.log(
    "\nDone. Open /admin → Case Study. Add hero and What I built screenshots, then Publish."
  );
  console.log(
    "  Roadstar is seeded as text only (slug roadstar). It stays off the public site until you publish it."
  );
  console.log(
    "  Manual only: heroImage, whatBuilt[].image, storyThreads[].cardImage, proofMedia[], seoTitle/seoDescription, quote attribution."
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
