import React from "react"
import { Link } from "gatsby"
import _ from "lodash"

export default function Tags({ tags, count }) {
  if (!tags || tags.length <= 0) {
    return null
  }

  tags = tags.slice(0, count)

  return (
    <span className="flex flex-wrap gap-1.5">
      {tags.map(tag => (
        <Link
          key={tag}
          to={`/tags/${_.kebabCase(tag)}`}
          className="rounded border border-edge px-2 py-1 text-xs leading-4 text-muted transition-colors duration-200 hover:border-ink hover:text-ink"
        >
          {tag}
        </Link>
      ))}
    </span>
  )
}
