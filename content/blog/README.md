# Blog posts

Each post is one Markdown file in this folder. The file name (without `.md`)
becomes the post's web address, so `my-first-trip.md` is served at
`/blog/my-first-trip`. Use lowercase letters, numbers, and hyphens.

Every file starts with a small block of settings between `---` lines
(the "front matter"), then the post itself in Markdown.

```markdown
---
title: "A title for the post"
place: "Where it's about, e.g. Japan or About me"
date: 2026-03-02
excerpt: "One or two sentences shown on the blog index card."
image: "/blog/my-photo.jpg"
imageAlt: "A short description of the photo"
---

Write the post here. A blank line starts a new paragraph.

You can use **bold**, *italics*, [links](https://example.com),

## A subheading

- and
- bullet
- lists
```

Notes:

- `date` sorts the posts (newest first) and is shown as the month and year,
  e.g. `2026-03-02` displays as "March 2026". You can also just write a year
  like `date: 2025`.
- `excerpt` is optional. If you leave it out, the first paragraph is used.
- `place` is optional and shows as a small label on the card.
- `image` / `imageAlt` are optional. Put the image file in `public/blog/`
  (e.g. `public/blog/my-photo.jpg`) and reference it as `/blog/my-photo.jpg`.
  When set, it appears to the right of the title at the top of the post, like
  the photo on the home page. Leave it out and the title just spans the top.
- To publish a post, add its `.md` file here. To unpublish, delete it.
- To keep a draft unpublished, start its file name with an underscore, e.g.
  `_draft-kyoto.md`. Files starting with `_` (and this README) are ignored.
