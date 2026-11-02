import React from "react"
import { Link, graphql } from "gatsby"

import Layout from "../components/layout"
import SEO from "../components/seo"

const NotFoundPage = ({ data }) => {
  const siteTitle = data.site.siteMetadata.title
  const posts = data.allMarkdownRemark.edges

  return (
    <Layout title={siteTitle}>
      <h1 className="font-display text-3xl font-normal text-ink sm:text-4xl">
        Not Found
      </h1>
      <p className="mt-3 leading-relaxed text-muted">
        You just hit a route that doesn&#39;t exist... the sadness. Maybe one of
        these recent posts is what you were looking for:
      </p>
      <ul className="mt-8 divide-y divide-divider">
        {posts.map(({ node }) => {
          const title = node.frontmatter.title || node.fields.slug
          return (
            <li key={node.fields.slug} className="py-3">
              <Link
                to={node.fields.slug}
                className="inline-flex min-h-11 items-center text-ink underline underline-offset-4 hover:decoration-2"
              >
                {title}
              </Link>
            </li>
          )
        })}
      </ul>
    </Layout>
  )
}

export default NotFoundPage

export const Head = () => <SEO title="404: Not Found" />

export const pageQuery = graphql`
  query {
    site {
      siteMetadata {
        title
      }
    }
    allMarkdownRemark(
      filter: { frontmatter: { draft: { ne: true } } }
      sort: { frontmatter: { date: DESC } }
      limit: 20
    ) {
      edges {
        node {
          fields {
            slug
          }
          frontmatter {
            title
          }
        }
      }
    }
  }
`
