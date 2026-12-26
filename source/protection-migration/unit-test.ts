import { expect, test } from "vitest";
import {
  migrateProtection,
  PROTECTION_MIGRATION_TABLE,
  protectionMigrations,
} from "@sharadox/protection-web-library/protection-migrate";
import * as alias from "@sharadox/protection-web-library/protection-migration";

test("the old path re-exports the new one", () => {
  expect(alias.migrateProtection).toBe(migrateProtection);
  expect(alias.PROTECTION_MIGRATION_TABLE).toBe(PROTECTION_MIGRATION_TABLE);
  expect(alias.protectionMigrations).toBe(protectionMigrations);
});
