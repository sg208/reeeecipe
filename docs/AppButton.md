# AppButton

`AppButton` wraps Nuxt UI's `UButton` with the site's flat accent style. Pass `to` for a link, otherwise it renders a `<button>` and emits `click`.

## Examples

```vue
<AppButton to="/submit-recipe" label="Submit Recipe" />
```

```vue
<script setup lang="ts">
const handleSave = () => {
  // save the recipe
};
</script>

<template>
  <AppButton label="Save" @click="handleSave" />
</template>
```

## Props

| Prop           | Type                                   | Default     | Description                                 |
| -------------- | -------------------------------------- | ----------- | ------------------------------------------- |
| `label`        | `string`                               | `undefined` | Button text label                           |
| `to`           | `string \| RouteLocationRaw`           | `undefined` | Navigation target (converts button to link) |
| `size`         | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'`      | Button size                                 |
| `disabled`     | `boolean`                              | `false`     | Disables the button                         |
| `loading`      | `boolean`                              | `false`     | Shows loading spinner                       |
| `type`         | `'button' \| 'submit' \| 'reset'`      | `'button'`  | HTML button type                            |
| `icon`         | `string`                               | `undefined` | Leading icon name (from Iconify)            |
| `trailingIcon` | `string`                               | `undefined` | Trailing icon name (from Iconify)           |
| `block`        | `boolean`                              | `false`     | Makes button full width                     |

## Events

| Event    | Payload      | Description                                                      |
| -------- | ------------ | ---------------------------------------------------------------- |
| `@click` | `MouseEvent` | Emitted when button is clicked (only for non-navigation buttons) |

## Notes

- The component automatically determines whether to render as an `<a>` (when `to` prop is provided) or `<button>` element
- When in button mode, click events are only emitted when the button is not disabled or loading
- All Nuxt UI button features are supported through prop pass-through
- The accent colour comes from the `--accent` token in `assets/css/main.css` and changes with light and dark mode
