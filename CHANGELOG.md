# Changelog

What changed in each version of `@sharadox/protection-web-library`, newest first.

## 0.2.4

Documentation from its JSDoc: documentation.json, llms.txt and a short README, written by documentation-generate; a shorter agent guide.

## 0.2.3

Release: Sharadox Calendar and Sharadox Credentials

## 0.2.2

Uses the newest development builds (web-library 0.12.1-development.75 and the libraries below it), so the Luis Pires Decor sites install one copy of each.

## 0.2.1

limitRate joins a caller's transaction (so an operation acting as an Application Account can rate limit)

## 0.2.0

Actions named by their verb: `solution-redemption` → `solution-redeem`, `protection-migration` → `protection-migrate` (the old paths stay as deprecated aliases while other repositories import them); the type `Verification` → `VerifySolutionResult`.

## 0.1.1

- Start @sharadox/protection-web-library from the Sharadox library template

## 0.1.0

First version:

- `takeToken`: token-bucket rate limits.
- `addressGroup`: IPv6 counted per /64.
- `createChallenge`, `verifySolution` and `solveChallenge`: a signed, stateless proof of work.
- `adaptiveDifficulty`.
- Every protection table has a UUIDv7 `id` primary key, and challenge ids are UUIDv7 (migration
  `0003-identifier-version-7`: expired challenges recorded with older ids are pruned).
- `leadingZeroBits` and `sha256`.
- In Postgres: `limitRate` (layered rate limits, all or nothing), `pruneRateLimits`, `spendFromCap` (hard
  spending caps per day or month), `redeemSolution` and `pruneUsedChallenges` (single-use proof-of-work
  solutions) and `migrateProtection` for their tables.
