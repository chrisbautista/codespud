import React from "react"
import { Link } from "gatsby"
import _ from "lodash"

// Inline tag links for a byline: "react, javascript and frontend".
export default function TagLinks({ tags }) {
  if (!tags || tags.length === 0) return null
  return tags.map((tag, i) => (
    <React.Fragment key={tag}>
      {i > 0 && (i === tags.length - 1 ? " and " : ", ")}
      <Link
        to={`/tags/${_.kebabCase(tag)}`}
        className="underline decoration-signal underline-offset-[0.2em] hover:decoration-2"
      >
        {tag}
      </Link>
    </React.Fragment>
  ))
}
