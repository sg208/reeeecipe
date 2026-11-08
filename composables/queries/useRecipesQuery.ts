import { useQuery, useQueryClient } from '@tanstack/vue-query';
import { computed, type ComputedRef } from 'vue';
import type { Recipe, RecipesResponse } from '~/types';
import { createSlug } from '~/utils/slugify';

export const recipeKeys = {
  all: ['recipes'] as const,
  lists: () => [...recipeKeys.all, 'list'] as const,
  list: () => [...recipeKeys.lists()] as const,
  details: () => [...recipeKeys.all, 'detail'] as const,
  detail: (id: number) => [...recipeKeys.details(), id] as const,
};

const addSlugToRecipe = (recipe: Recipe): Recipe => ({
  ...recipe,
  slug: createSlug(recipe.name),
});

export const useRecipesQuery = (): ReturnType<typeof useQuery<Recipe[]>> => {
  return useQuery({
    queryKey: recipeKeys.list(),
    queryFn: async (): Promise<Recipe[]> => {
      // The API returns 30 by default; limit=0 returns the whole set
      const response = await $fetch<RecipesResponse>(
        'https://dummyjson.com/recipes?limit=0'
      );

      if (!response || !response.recipes || !Array.isArray(response.recipes)) {
        throw new Error('Invalid response from recipes API');
      }

      return response.recipes.map(addSlugToRecipe);
    },
  });
};

export const useRecipeQuery = (
  recipeId: ComputedRef<number> | number
): ReturnType<typeof useQuery<Recipe>> => {
  const queryClient = useQueryClient();
  const id = computed(() =>
    typeof recipeId === 'number' ? recipeId : recipeId.value
  );

  return useQuery({
    queryKey: computed(() => recipeKeys.detail(id.value)),
    queryFn: async (): Promise<Recipe> => {
      const cachedRecipes = queryClient.getQueryData<Recipe[]>(
        recipeKeys.list()
      );

      if (cachedRecipes) {
        const cachedRecipe = cachedRecipes.find((r) => r.id === id.value);
        if (cachedRecipe) {
          return cachedRecipe;
        }
      }

      const response = await $fetch<Recipe>(
        `https://dummyjson.com/recipes/${id.value}`
      );
      return addSlugToRecipe(response);
    },
    enabled: computed(() => !!id.value),
  });
};
