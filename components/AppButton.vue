<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router';

interface Props {
  label?: string;
  to?: RouteLocationRaw | string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  icon?: string;
  trailingIcon?: string;
  block?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  label: undefined,
  to: undefined,
  size: 'md',
  disabled: false,
  loading: false,
  type: 'button',
  icon: undefined,
  trailingIcon: undefined,
  block: false,
});

interface Emits {
  (e: 'click', event: MouseEvent): void;
}

const emit = defineEmits<Emits>();

const handleClick = (event: MouseEvent): void => {
  if (!props.disabled && !props.loading) {
    emit('click', event);
  }
};

// One flat, square-cornered accent button across the site
const baseClasses =
  'min-h-11 rounded-none bg-accent px-4 font-semibold text-accent-ink transition-[background-color,transform] duration-150 hover:bg-accent-hover active:translate-y-px disabled:opacity-60 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus)]';
</script>

<template>
  <UButton
    v-if="to"
    :to="to"
    :label="label"
    :size="size"
    :disabled="disabled"
    :loading="loading"
    :icon="icon"
    :trailing-icon="trailingIcon"
    :block="block"
    :class="baseClasses"
  >
    <slot />
  </UButton>
  <UButton
    v-else
    :label="label"
    :size="size"
    :disabled="disabled"
    :loading="loading"
    :type="type"
    :icon="icon"
    :trailing-icon="trailingIcon"
    :block="block"
    :class="baseClasses"
    @click="handleClick"
  >
    <slot />
  </UButton>
</template>
