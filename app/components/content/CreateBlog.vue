<script setup lang="ts">
// The button that creates a blog: Vercel copies the starting blog into the
// GitHub account of whoever presses it, and puts it online.
defineProps<{ label: string }>()

const address = 'https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fgklauda2%2Fgitpress-starter&project-name=my-blog&repository-name=my-blog'
</script>

<template>
  <div class="my-6">
    <UButton
      :label="label"
      :to="address"
      target="_blank"
      size="xl"
      color="neutral"
      icon="i-lucide-rocket"
      class="create-blog"
    />
  </div>
</template>

<style scoped>
/* A link within a text takes the colour and the underline of the theme; on
   the dark button it would not be readable. */
.create-blog {
  color: var(--ui-text-inverted) !important;
  text-decoration: none !important;
}
</style>
