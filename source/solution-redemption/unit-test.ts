import { expect, test } from "vitest";
import { redeemSolution } from "@sharadox/protection-web-library/solution-redeem";
import { redeemSolution as aliasedRedeemSolution } from "@sharadox/protection-web-library/solution-redemption";

test("the old path re-exports the new one", () => {
  expect(aliasedRedeemSolution).toBe(redeemSolution);
});
