-- Owner decision 2026-12-18: sell every product at its original price, no offer/strike-through.
-- The original price was stored as "mrp" with the lower offer price in "price"; promote it and clear mrp.
UPDATE "ProductVariant"
SET "price" = "mrp", "mrp" = NULL, "updatedAt" = now()
WHERE "mrp" IS NOT NULL AND "mrp" > "price";
