import { bulkTables, hsnFor } from './bulkTables';
import { tablesForCategory, tablesForProduct } from './referenceTables';

export { hsnFor };

// Products where a chart from the category page is the main thing a buyer came for
const KEEP = {
  'ss-slip-on-flange': ['class-150-flange-chart', 'class-300-flange-chart'],
  'ss-304-nipple': ['grade-chart'],
  'ss-316-nipple': ['grade-chart'],
  'ss-bsp-nipple': ['thread-chart'],
  'ss-npt-nipple': ['thread-chart'],
  'ss-304-sheet': ['sheet-weight-chart'],
  'ss-circle': ['circle-weight-chart'],
  'ms-round-tube': ['tube-weight-chart'],
  'cnc-thread-cutting': ['thread-chart']
};

// A product shows its own charts. Charts that already sit on its category page are linked, not repeated.
export function chartsForProduct(product) {
  const own = bulkTables[product.slug] || [];
  const general = tablesForProduct(product).filter((table) => !own.some((mine) => mine.id === table.id));
  if (!own.length) return { charts: general, links: [] };
  const onCategoryPage = tablesForCategory(product.categorySlug).map((table) => table.id);
  const linked = general.filter((table) => onCategoryPage.includes(table.id) && !KEEP[product.slug]?.includes(table.id));
  return { charts: [...own, ...general.filter((table) => !linked.includes(table))], links: linked };
}
