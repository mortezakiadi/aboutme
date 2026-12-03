# About me
A small site about my work on AI agents, LLMs and Kubernetes. The home page is a map: a road with one sticky note per topic, and each note opens that topic's own page. Every topic page has its own road through its projects.

**See it here:** https://mortezakiadi.github.io/aboutme/

## Where things live
- `index.html`: the home map, the stack diagram, skills and contact.
- `foundations/`, `agents/`, `data/`, `llms/`, `research/`, `kubernetes/` (deep dives), `designs/`, `aws/`: one page per topic.
- `assets/site.css`: the shared styles. `assets/road.js`: the road and the trip log.

## Adding a stop to the road
Give any section or project group `data-stop` plus a colour, an icon and two trip-log lines, for example:
```html
<div class="cluster cluster--yellow" id="agents" data-stop data-c="#FFE873" data-icon="robot"
     data-title="AI agents" data-say="First line." data-say2="Second line.">
```
Icons: robot, db, net, chat, cloud, helm, nodes, blueprint, doc, wrench, mail.

## Making a design private
In `designs/index.html`, add `data-private` to the design's `<li>`:
```html
<li id="design-sandboxing" data-private>
```
The design's name stays on the page, but it no longer links to the blog. It shows "Contact me for more information" instead, which jumps to the contact section. Remove `data-private` to make it public again.

## Old links
Links from before the split, such as `/aboutme/#designs`, are sent to the page that now holds that part.

## Links to the blog
Deep dive and design links point at the post ids on the blog, for example `https://mortezakiadi.github.io/Kubernetes-deep-dives/#design-sandboxing`. They keep working through a redesign as long as each post's `id` in its front matter stays the same.
