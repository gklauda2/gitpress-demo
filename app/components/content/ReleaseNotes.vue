<script setup lang="ts">
// The release notes of the software this blog runs on. They come out of the
// installed package while the blog is built, so the page never lags behind
// the version it describes. The notes are written in English: they say so to
// screen readers, and run from left to right in every language of the blog.
import changelog from 'nuxt-gitpress/CHANGELOG.md?raw'

const versions = changelog.split(/^## /m).slice(1).map((section) => {
  const [head = '', ...lines] = section.split('\n')
  const [, version = head, date = ''] = /^(\S+) \((\d{4}-\d{2}-\d{2})\)/.exec(head) ?? []
  return { version, date, changes: lines.filter(line => line.startsWith('- ')).map(line => line.slice(2)) }
})

const { locale } = useI18n()
const dateOf = (date: string) => new Intl.DateTimeFormat(locale.value, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))
</script>

<template>
  <section
    v-for="entry in versions"
    :key="entry.version"
  >
    <h2 :id="`v${entry.version.replaceAll('.', '-')}`">
      {{ entry.version }}
    </h2>
    <p
      v-if="entry.date"
      class="text-sm opacity-75"
    >
      <time :datetime="entry.date">{{ dateOf(entry.date) }}</time>
    </p>
    <ProseUl
      lang="en"
      dir="ltr"
    >
      <ProseLi
        v-for="change in entry.changes"
        :key="change"
      >
        {{ change }}
      </ProseLi>
    </ProseUl>
  </section>
</template>
