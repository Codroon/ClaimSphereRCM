// Image URL helpers. Which photo goes where lives in data/page-images.js, where
// every photo is assigned to exactly one place so nothing repeats across the site.
import {
  HOME_IMAGES,
  SERVICE_IMAGES,
  SPECIALTY_IMAGES,
  BLOG_IMAGES,
} from "../data/page-images";

export function img(id, w = 1100) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
}

// A missing entry fails the build rather than quietly falling back to a photo
// that is already used somewhere else.
function lookup(table, key, slot, what) {
  const id = slot ? table[key]?.[slot] : table[key];
  if (!id) {
    throw new Error(`No image for ${what} "${key}"${slot ? ` (${slot})` : ""}: add a new photo in data/page-images.js`);
  }
  return id;
}

export const homeImage = (slot, w) => img(lookup(HOME_IMAGES, slot, null, "home section"), w);
export const serviceImage = (slug, slot, w) => img(lookup(SERVICE_IMAGES, slug, slot, "service"), w);
export const specialtyImage = (slug, slot, w) => img(lookup(SPECIALTY_IMAGES, slug, slot, "specialty"), w);
// A post's hero, listing card and "related" card all use its one photo.
export const blogImage = (blogId, w) => img(lookup(BLOG_IMAGES, blogId, null, "blog post"), w);
