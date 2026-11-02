import React from "react"

import PostListItem from "./post-list-item"

// Chronological post list grouped under year headings.
// `posts` is the allMarkdownRemark edges array ({ node } items), sorted by date DESC.
const PostList = ({ posts }) => {
  const byYear = []
  posts.forEach(({ node }) => {
    const year = node.frontmatter.isoDate.slice(0, 4)
    const group = byYear[byYear.length - 1]
    if (group && group.year === year) {
      group.nodes.push(node)
    } else {
      byYear.push({ year, nodes: [node] })
    }
  })

  return byYear.map(group => (
    <section
      key={group.year}
      aria-labelledby={`year-${group.year}`}
      className="mb-14 grid gap-4 sm:grid-cols-[minmax(7rem,12rem)_minmax(0,1fr)] sm:gap-x-8"
    >
      <h2
        id={`year-${group.year}`}
        className="font-display text-year font-normal text-muted lining-nums sm:sticky sm:top-6 sm:self-start"
      >
        {group.year}
      </h2>
      <ul className="grid gap-1">
        {group.nodes.map(node => (
          <PostListItem key={node.fields.slug} node={node} />
        ))}
      </ul>
    </section>
  ))
}

export default PostList
