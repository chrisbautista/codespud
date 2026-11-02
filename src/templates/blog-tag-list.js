import React from "react"
import { graphql } from "gatsby"

import Layout from "../components/layout"
import SEO from "../components/seo"
import PostList from "../components/post-list"

const PerTagIndex = ({ data, pageContext }) => {
  const { tag } = pageContext
  const siteTitle = data.site.siteMetadata.title
  const { edges: posts, totalCount } = data.allMarkdownRemark

  return (
    <Layout title={siteTitle}>
      <header className="border-b border-divider pb-6">
        <h1 className="font-display text-3xl font-normal text-ink">
          #{tag}
        </h1>
        <p className="mt-2 text-sm text-muted">
          {totalCount} post{totalCount === 1 ? "" : "s"}
        </p>
      </header>
      <PostList posts={posts} />
    </Layout>
  )
}

export default PerTagIndex

export const Head = ({ pageContext }) => (
  <SEO title={`Tag #${pageContext.tag}`} keywords={[pageContext.tag, `blog`]} />
)

export const pageQuery = graphql`
  query($tag: String) {
    site {
      siteMetadata {
        title
      }
    }
    allMarkdownRemark(
      limit: 2000
      sort: { frontmatter: { date: DESC } }
      filter: { frontmatter: { tags: { in: [$tag] }, draft: { ne: true } } }
    ) {
      totalCount
      edges {
        node {
          excerpt
          fields {
            slug
          }
          frontmatter {
            date(formatString: "MMM DD")
            isoDate: date(formatString: "YYYY-MM-DD")
            title
            tags
          }
        }
      }
    }
  }
`
