// What this blog has different from its theme; see also `assets/css/accent.css`.
export default defineAppConfig({
  blog: {
    ui: {
      post: {
        // The button of the theme, in the accent. The whole value replaces
        // that of the theme.
        more: 'inline-block rounded-full bg-accent px-5 py-2.5 text-meta font-medium text-page hover:bg-accent/85'
      }
    }
  }
})
