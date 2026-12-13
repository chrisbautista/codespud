const path = require(`path`)
const _ = require("lodash")
const { createFilePath } = require(`gatsby-source-filesystem`)

// Works unpublished after they had already been indexed. Each is redirected to
// /works/ so the old URL does not 404. See "Retired pages" in createPages.
const RETIRED_PATHS = [
  `/billy-phone-usage-app/`,
  `/construc-tables/`,
  `/lewis-and-pearl-you-scent-it/`,
  `/plana-forma/`,
  `/surf-biggest-fan/`,
]

exports.createPages = ({ graphql, actions }) => {
  const { createPage, createRedirect } = actions

  const blogPost = path.resolve(`./src/templates/blog-post.js`)
  const blogIndex = path.resolve(`./src/templates/blog-list.js`)
  const worksIndex = path.resolve(`./src/templates/works-list.js`)
  const perTagIndex = path.resolve(`./src/templates/blog-tag-list.js`)
  return graphql(
    `
      {
        postsRemark:allMarkdownRemark(
          filter: { frontmatter: { draft: { ne: true } } }
          sort: { frontmatter: { date: DESC } }
          limit: 1000
        ) {
          edges {
            node {
              fields {
                slug
              }
              frontmatter {
                title
                contentType
                tags
                draft
                redirect_from
              }
            }
          }
        }
        tagsGroup: allMarkdownRemark(limit: 2000) {
          group(field: { frontmatter: { tags: SELECT } }) {
            fieldValue
          }
        }
      }
    `
  ).then(result => {
    if (result.errors) {
      throw result.errors
    }

    // create works directory
    createPage({
      path: `/works/`,
      component: worksIndex,
    })

    // Create blog posts pages.
    const posts = result.data.postsRemark.edges

    // get works
    const works = posts.filter(post => {
      return post.node.frontmatter.contentType === "works" && post.node.frontmatter.draft !== "true"
    })

    // get blogs
    const blogs = posts.filter(post => {
      return post.node.frontmatter.contentType !== "works" && post.node.frontmatter.draft !== "true"
    })

    blogs.forEach(post => {
      createPage({
        path: post.node.fields.slug,
        component: blogPost,
        context: {
          slug: post.node.fields.slug,
          tags: post.node.frontmatter.tags || [],
        },
      })
    })

    works.forEach(post => {
      createPage({
        path: `${post.node.fields.slug}`,
        component: blogPost,
        context: {
          slug: `${post.node.fields.slug}`,
          tags: [],
        },
      })
    })

    // Create blog post list pages
    const postsPerPage = 12

    const addPage = blogs.length % postsPerPage > 1 ? 1 : 0;
    const numPages = Math.floor(blogs.length / postsPerPage) + addPage;

    Array.from({ length: numPages }).forEach((_, i) => {
      createPage({
        path: i === 0 ? `/` : `/${i + 1}/`,
        component: blogIndex,
        context: {
          limit: postsPerPage,
          skip: i * postsPerPage,
          numPages,
          currentPage: i + 1,
        },
      })
    })

    // Extract tag data from query
    const tags = result.data.tagsGroup.group

    // Make tag pages
    tags.forEach(tag => {
      createPage({
        path: `/tags/${_.kebabCase(tag.fieldValue)}/`,
        component: perTagIndex,
        context: {
          tag: tag.fieldValue,
        },
      })
    })


    // ---------------------------------------------------------------
    // Redirects
    //
    // Every path we actually built a page for. Used to validate that no
    // redirect sends a crawler to a URL that does not exist. Google reports
    // those as "Page with redirect" and drops them from the index.
    const createdPaths = new Set([
      `/`,
      `/works/`,
      ...blogs.map(p => normalize(p.node.fields.slug)),
      ...works.map(p => normalize(p.node.fields.slug)),
      ...Array.from({ length: numPages }, (_, i) => (i === 0 ? `/` : `/${i + 1}/`)),
      ...tags.map(t => `/tags/${_.kebabCase(t.fieldValue)}/`),
    ])

    const redirects = []

    // Legacy-URL redirects declared via `redirect_from` frontmatter.
    //
    // This replaces the `gatsby-redirect-from` plugin, which had no way to
    // exclude drafts: it queried all markdown nodes, so unpublished posts
    // emitted redirect stubs pointing at pages that were never created.
    // `posts` is already filtered to `draft: { ne: true }` above.
    posts.forEach(({ node }) => {
      const from = node.frontmatter.redirect_from
      if (!from || !from.length) return

      const to = normalize(node.fields.slug)
      from.filter(Boolean).forEach(fromPath => {
        // A post listing its own current URL in `redirect_from` creates an
        // infinite redirect loop. Skip rather than emit it.
        if (normalize(fromPath) === to) {
          console.warn(
            `[redirects] skipped self-referential redirect on "${node.frontmatter.title}": ${fromPath}`
          )
          return
        }
        redirects.push({ fromPath: normalize(fromPath), toPath: to })
      })
    })

    // Hand-maintained redirects.
    redirects.push({ fromPath: `/tags/console/`, toPath: `/tags/cli/` })
    redirects.push({ fromPath: `/tags/cheatsheat/`, toPath: `/tags/cheatsheet/` })
    redirects.push({ fromPath: `/tags/reactjs/`, toPath: `/tags/react/` })
    redirects.push({ fromPath: `/tags/scripts/`, toPath: `/tags/script/` })
    redirects.push({ fromPath: `/tags/tools/`, toPath: `/tags/tooling/` })
    redirects.push({ fromPath: `/tags/development/`, toPath: `/tags/web-development/` })

    // Retired pages.
    //
    // These were published and indexed by Google, then set to `draft: true`.
    // Because they are drafts, their own `redirect_from` frontmatter is
    // (correctly) ignored, so the redirect has to live here — otherwise the
    // URLs 404 and Search Console reports "Submitted URL not found (404)"
    // against a sitemap that still lists them.
    //
    // Only remove an entry once the URL has aged out of the index.
    RETIRED_PATHS.forEach(fromPath => {
      redirects.push({ fromPath: normalize(fromPath), toPath: `/works/` })
    })

    // Validate before emitting. On GitHub Pages these become client-side
    // <meta http-equiv="refresh"> stubs, so a bad target is a silent SEO hole
    // that only surfaces weeks later in Search Console.
    const seen = new Map()
    const problems = []

    redirects.forEach(({ fromPath, toPath }) => {
      if (!createdPaths.has(toPath)) {
        problems.push(`${fromPath} -> ${toPath} (target page does not exist)`)
      }
      if (createdPaths.has(fromPath)) {
        problems.push(`${fromPath} -> ${toPath} (source shadows a real page)`)
      }
      if (seen.has(fromPath) && seen.get(fromPath) !== toPath) {
        problems.push(`${fromPath} declared twice with different targets`)
      }
      seen.set(fromPath, toPath)
    })

    // A redirect whose target is itself a redirect makes crawlers hop twice.
    redirects.forEach(({ fromPath, toPath }) => {
      if (seen.has(toPath)) {
        problems.push(`${fromPath} -> ${toPath} -> ${seen.get(toPath)} (redirect chain)`)
      }
    })

    if (problems.length) {
      throw new Error(
        `Invalid redirects (${problems.length}):\n  ` + problems.join(`\n  `)
      )
    }

    redirects.forEach(({ fromPath, toPath }) => {
      createRedirect({
        fromPath,
        toPath,
        isPermanent: true,
        redirectInBrowser: true,
      })
    })

    return null
  })
}

// `trailingSlash: 'always'` is set in gatsby-config.js. Redirect paths written
// by hand in frontmatter are inconsistent about it, so normalize before
// comparing them against generated page paths.
function normalize(p) {
  if (!p) return p
  const withLeading = p.startsWith(`/`) ? p : `/${p}`
  return withLeading.endsWith(`/`) ? withLeading : `${withLeading}/`
}

exports.onCreateNode = ({ node, actions, getNode }) => {
  const { createNodeField } = actions

  if (node.internal.type === `MarkdownRemark`) {
    const value = createFilePath({ node, getNode })
    createNodeField({
      name: `slug`,
      node,
      value,
    })
  }
}
