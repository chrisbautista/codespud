# Tags

Tag pages are built automatically at /tags/<kebab-case>/. Renaming or removing a tag
from every post 404s its page, so add a redirect in gatsby-node.js (see ADR 0003).

## Core set (use 2-4 per new post)

ux, accessibility, frontend, css, javascript, typescript, react, forms,
performance, design, workflow, tooling, ai

## Avoid on new posts

web development, website, list, tip, tutorial, error, utility, webapps, blogging,
fun, personal. Too broad, or they describe format instead of topic. Old posts keep them.

## Legacy (WordPress era, leave on old posts, do not reuse)

angularjs, google, linux, bash, script, video, game, ide, vscode, vue, snippets,
cheatsheet, best-practice, browser, cli, devops, html, images, api, security,
animation, ui

## Fine as occasional extras

git, cms, productivity, cli, html

Merged: cheatsheat -> cheatsheet, reactjs -> react, scripts -> script,
tools -> tooling, development -> web development. Case is ignored in URLs (UX = ux).
