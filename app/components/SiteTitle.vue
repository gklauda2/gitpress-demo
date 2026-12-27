<script setup lang="ts">
// The word mark of the software in the header, in place of the plain name of
// the site: this file replaces the one of the theme.
const settings = await useBlogSettings()
const { blog } = useAppConfig()
</script>

<template>
  <!-- Decoration: the name beside it says what the icon stands for. -->
  <img
    :src="settings.icon"
    alt=""
    width="32"
    height="32"
    :class="blog.ui.bannerIcon"
  >
  <span><span class="font-normal text-muted">nuxt-</span>gitpress</span>
</template>
