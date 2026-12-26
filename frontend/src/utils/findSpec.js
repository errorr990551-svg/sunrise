// First technical spec whose name contains one of the words, tried in order of preference.
export function findSpec(product, words) {
  for (const word of words) {
    const spec = product.technicalSpecs.find((item) => item.parameter.toLowerCase().includes(word));
    if (spec) return spec;
  }
  return undefined;
}
