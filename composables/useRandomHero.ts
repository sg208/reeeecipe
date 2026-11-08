import { ref, computed, onMounted, type ComputedRef, type Ref } from 'vue';
import type { Recipe } from '~/types';

interface RandomHeroReturn {
  heroRecipe: ComputedRef<Recipe | null>;
  overlayClass: Ref<string>;
  isReady: Ref<boolean>;
}

// Predefined overlay classes for Tailwind v4 compatibility
const OVERLAY_CLASSES = [
  'absolute inset-0 bg-black/30',
  'absolute inset-0 bg-black/40',
  'absolute inset-0 bg-black/50',
  'absolute inset-0 bg-black/60',
  'absolute inset-0 bg-black/70',
] as const;

/**
 * Composable for randomly selecting a hero recipe and overlay styling
 * Uses client-side randomization to avoid SSR hydration mismatches
 * Randomness is influenced by the number of available recipes
 */
export const useRandomHero = (
  recipes: Readonly<Ref<Recipe[] | undefined>>
): RandomHeroReturn => {
  const selectedIndex = ref<number>(0);
  const overlayClass = ref<string>(OVERLAY_CLASSES[2]); // Default: bg-black/50
  const isReady = ref<boolean>(false);

  const heroRecipe = computed<Recipe | null>(() => {
    if (!recipes.value || recipes.value.length === 0) return null;
    if (!isReady.value) {
      return recipes.value[0] ?? null;
    }
    return recipes.value[selectedIndex.value] ?? null;
  });

  // Picked on the client so prerendered HTML and hydration agree
  onMounted(() => {
    if (!recipes.value || recipes.value.length === 0) {
      isReady.value = true;
      return;
    }

    const recipeCount = recipes.value.length;

    selectedIndex.value = Math.floor(Math.random() * recipeCount);

    const overlayIndex = Math.floor(Math.random() * OVERLAY_CLASSES.length);
    overlayClass.value = OVERLAY_CLASSES[overlayIndex] ?? OVERLAY_CLASSES[2];

    isReady.value = true;
  });

  return {
    heroRecipe,
    overlayClass,
    isReady,
  };
};
