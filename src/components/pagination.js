import React from "react"
import { Link } from "gatsby"

const linkClass =
  "inline-flex min-h-11 items-center text-base text-muted underline underline-offset-4 transition-colors duration-200 hover:text-ink"

const Pagination = ({
  numPages,
  prevPage,
  currentPage,
  nextPage,
  isFirst,
  isLast,
}) => {
  if (numPages <= 1) {
    return null
  }

  return (
    <nav
      aria-label="Pagination"
      className="mt-12 flex items-center justify-between border-t border-divider pt-6"
    >
      <span>
        {!isFirst && (
          <Link to={prevPage} rel="prev" className={linkClass}>
            ← Newer
          </Link>
        )}
      </span>
      <span
        aria-current="page"
        className="text-sm tabular-nums text-muted"
      >
        {currentPage} / {numPages}
      </span>
      <span>
        {!isLast && (
          <Link to={nextPage} rel="next" className={linkClass}>
            Older →
          </Link>
        )}
      </span>
    </nav>
  )
}

export default Pagination
