# About me

A one-page site about my work on AI agents, LLMs and Kubernetes. It has a sticky note for each project I've published, every Kubernetes deep dive, and my platform designs.

**See it here:** https://mortezakiadi.github.io/aboutme/

## Making a design private

In `index.html`, add `data-private` to the design's `<li>`:

```html
<li id="design-sandboxing" data-private>
```

The design's name stays on the page, but it no longer links to the blog. It shows "Contact me for more information" instead, which jumps to the contact section. Remove `data-private` to make it public again.

## Links to the blog

Deep dive and design links point at the post ids on the blog, for example `https://mortezakiadi.github.io/Kubernetes-deep-dives/#design-sandboxing`. They keep working through a redesign as long as each post's `id` in its front matter stays the same.
