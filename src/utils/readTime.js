export const readTime = (text) => Math.max(1, Math.round(text.split(/\s+/).length / 200));
