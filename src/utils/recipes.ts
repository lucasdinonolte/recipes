import type { CollectionEntry } from 'astro:content';
import { getCollection, getEntry, getEntries } from 'astro:content';

export function getCategoryForRecipe(recipe: CollectionEntry<'recipes'>) {
  const pathParts = recipe.filePath?.split('/');

  if (!pathParts || pathParts.length < 2) return null;

  const category = pathParts[pathParts.length - 2];

  if (!category) return null;

  return category.charAt(0).toUpperCase() + category.slice(1);
}

export async function getVariantRecipes(id: string) {
  const entry = await getEntry('recipes', id);
  if (!entry) return [];
  return await getEntries(entry.data.variants);
}

export async function getParentRecipe(id: string) {
  const recipes = await getCollection('recipes');
  for (const recipe of recipes) {
    if (recipe.data.variants.some(v => v.id === id)) {
      return recipe;
    }
  }
  return null;
}

export async function getSiblingVariants(id: string) {
  const parent = await getParentRecipe(id);
  if (!parent) return [];
  return (await getVariantRecipes(parent.id));
}
