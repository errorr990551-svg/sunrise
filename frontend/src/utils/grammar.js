// "a" or "an" before a name, including letter names such as "an SS nipple"
export const article = (name) => (/^(?:[AEIOU]|SS\b|MS\b)/i.test(name) ? 'an' : 'a');

const isPlural = (name) => /[^s]s$/i.test(name);

// "What Is an SS Hex Nipple?" or "What Are Brass Bushes?"
export const whatIs = (name) => (isPlural(name) ? `What Are ${name}?` : `What Is ${article(name)} ${name}?`);
