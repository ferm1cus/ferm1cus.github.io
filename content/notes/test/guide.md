---
title: "Markdown Guide"
---

# h1
## h2
### h3
#### h4
##### h5
###### h6

`h4`, `h5`, and `h6` occupy the same font size. But the TOC only renders `h2` and `h3`. This is a paragraph and occupies a font size of `1 rem`. You can make things **bold**, *italic* (which also supports _this_ kinda of _italic_), ~strikethrough~, [links](https://neocities.org/) and `inline code`. You can also add footnotes [^1].

[^1]: This is a footnote. Put a `[^1]` next to the text and a `[^1]: something someting` below it.

## Lists

The site supports ordered and unordered list (this comes native with hugo). The one below is an ordered list:

1. Apples
2. Bananas
3. Oranges

Unordered lists can be done with `-`:

- Severance
- Dark
- Dark Matter

## Blockquotes and callouts

The site supports blockquotes which can be done with prepending text with a `>`:

> This is a blockquote. Text inside it stays centered with `text-align: center`. You'd use it for quotes or personal notes (or at least I do tehe).

A variant of a blockquote is a callout. You can use this using Github Flavored Markdown (GFM) syntax:

```markdown
> [!info] This callout is an info
> Info blah blah
```

> [!info] This callout is an info
> Info blah blah

A callout is collapsed when the text inside it is hidden. This is done by default. To make it fully expanded by default, append the `[!info]` string with a `+` sign:

```markdown
> [!question]+ This question callout is open
> Rawr
```

> [!question]+ This question callout is open
> Rawr

## Code blocks

The site also supports codeblocks with the help of [Chroma](https://github.com/alecthomas/chroma), which provides syntax highlighting among others. 

```rust{linenos=inline, hl_lines=[2]}
fn main() {
  println!("hello, world");
}
```

Number highlighting can be done with the `hl_lines` attribute. And `lineos` for enabling line numbers.

## Images, Figures

Hugo supports images out of the box. But you can also have images with captions using "shortcodes" (`layouts/shortcodes/figure.html`). Here's an ordinary image:

```markdown
![](./assets/cat_1.jpg)
```

![](./assets/cat_1.jpg)

It even supports lightbox with the help of [baguetteBox.js](https://github.com/feimosi/baguetteBox.js/). To make a figure (image with caption), you need to use hugo's shortcode syntax:

```markdown
wrap in {{ }}
< figure src="assets/inspo.jpeg" caption="That's right, be proud young one." >
```

Moreover, image captions are parsed with Markdownify, meaning you can add bold and italic texts, strikethroughts, inline code and links.

{{< figure src="assets/inspo.jpeg" caption="That's right, be proud young one." >}}

In the time of editing this document I have made a commit [efe2834513](https://codeberg.org/fermicus/pages/commit/efe2834513a147b222537a4e4646e8e5dda10aa9) that fixes the figure shortcode which wasn't working in `notes/`. 

But don't forget to remove the `./` in you're image link! The shortcode would otherwise not work. This is the same for post images in posts.

## Table

Hugo has built-in support for tables but with the help of some CSS I made it responsive. On smaller screens, wide tables become horizontally scrollable.

| column 1 | column 2 | column 3 | column 4 | column 5 |
|----------|:----------:|----------|----------|----------|
| 2A       | 2B       | 2C       | 2D       | 2E       |
| 3A       | 3B       | 3C       | 3D       | 3E       |
| 4A       | 4B       | 4C       | 4D       | 4E       |

## Math

The site also support math rendering with [KaTeX](https://katex.org/). This can be inline like $E=mc^2$ or block:

$$
\begin{aligned}
R_{\mu\nu}
&-\frac{1}{2}R g_{\mu\nu}
+\Lambda g_{\mu\nu}
\\[8pt]
&=\frac{8\pi G}{c^4}T_{\mu\nu}
\\[12pt]
R_{\mu\nu}
&= \partial_\lambda \Gamma^\lambda_{\mu\nu}
-\partial_\nu \Gamma^\lambda_{\mu\lambda}
+\Gamma^\lambda_{\lambda\rho}\Gamma^\rho_{\mu\nu}
-\Gamma^\lambda_{\nu\rho}\Gamma^\rho_{\mu\lambda}
\\[12pt]
\Gamma^\lambda_{\mu\nu}
&=\frac{1}{2}g^{\lambda\rho}
\left(
\partial_\mu g_{\rho\nu}
+\partial_\nu g_{\rho\mu}
-\partial_\rho g_{\mu\nu}
\right)
\end{aligned}
$$

## Other stuff

{{<def word="Tumultuous" def="Characterized by disorderly commotion." eg="the tumultuous years of the 1960s.">}}