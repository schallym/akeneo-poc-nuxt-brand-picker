import type {Product} from "@schally/node-akeneo-api-client";

export default defineEventHandler(async (event) => {
  const product: Product = (await readBody(event)).product;

  const competitionSkuNumberValue = product.values.competition_sku_number?.at(0)?.data as Array<{
    supplier: string;
    skus: string;
  }>;

  if (!competitionSkuNumberValue) {
    return { errors: [] };
  }

  // Collect all SKUs from all suppliers
  const allSkus: string[] = [];

  for (const entry of competitionSkuNumberValue) {
    const skus = entry.skus.split(',').map((sku: string) => sku.trim());
    allSkus.push(...skus);
  }

  // Check for duplicates
  const skuSet = new Set(allSkus);
  const hasDuplicates = skuSet.size !== allSkus.length;

  if (hasDuplicates) {
    // Find which SKUs are duplicated
    const skuCounts = new Map<string, number>();
    for (const sku of allSkus) {
      skuCounts.set(sku, (skuCounts.get(sku) || 0) + 1);
    }

    const duplicates = Array.from(skuCounts.entries())
      .filter(([_, count]) => count > 1)
      .map(([sku]) => sku);

    return {
      errors: [
        {
          attribute: {
            code: 'competition_sku_number',
            scope: null,
            locale: null,
            invalid_value: JSON.stringify(competitionSkuNumberValue),
          },
          message: `Duplicate SKUs found: ${duplicates.join(', ')}`
        }
      ]
    };
  }

  return { errors: [] };
});
