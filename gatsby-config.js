module.exports = {
  trailingSlash: `always`,
  siteMetadata: {
    title: `CodeSpud`,
    author: `@codespud`,
    description: `A coding nerd taking life one line of code at a time.`,
    siteUrl: `https://www.codespud.com`,
    social: {
      twitter: `chrisbautista`,
      linkedin: `https://www.linkedin.com/in/cabautista/`,
      github: `https://github.com/chrisbautista`,
    },
  },
  plugins: [
    `gatsby-plugin-sitemap`,
    `gatsby-plugin-postcss`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/content/blog`,
        name: `blog`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/content/works`,
        name: `works`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/content/assets`,
        name: `assets`,
      },
    },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        excerpt_separator: `<!--more-->`,
        plugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 672,
            },
          },
          {
            resolve: `gatsby-remark-responsive-iframe`,
            options: {
              wrapperStyle: `margin-bottom: 1.0725rem`,
            },
          },
          {
            resolve: `gatsby-remark-autolink-headers`,
            options: {
              icon: `<span aria-hidden="true">#</span>`,
              className: `heading-anchor`,
            },
          },
          `gatsby-remark-prismjs`,
          `gatsby-remark-copy-linked-files`,
          `gatsby-remark-smartypants`,
          {
            resolve: "@weknow/gatsby-remark-codepen",
            options: {
              theme: "dark",
              height: 400,
            },
          },
        ],
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-feed`,
      options: {
        query: `
          {
            site {
              siteMetadata {
                title
                description
                siteUrl
                site_url: siteUrl
              }
            }
          }
        `,
        feeds: [
          {
            serialize: ({ query: { site, allMarkdownRemark } }) => {
              return allMarkdownRemark.nodes.map(node => {
                return Object.assign({}, node.frontmatter, {
                  description: node.excerpt,
                  date: node.frontmatter.date,
                  url: site.siteMetadata.siteUrl + node.fields.slug,
                  guid: site.siteMetadata.siteUrl + node.fields.slug,
                  custom_elements: [{ "content:encoded": node.html }],
                })
              })
            },
            query: `
              {
                allMarkdownRemark(
                  sort: { frontmatter: { date: DESC } }
                  filter: { frontmatter: { draft: { ne: true } } }
                ) {
                  nodes {
                    excerpt
                    html
                    fields {
                      slug
                    }
                    frontmatter {
                      title
                      date
                    }
                  }
                }
              }
            `,
            output: "/rss.xml",
            title: "CodeSpud RSS Feed",
          },
        ],
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Codespud`,
        short_name: `codespud`,
        start_url: `/`,
        background_color: `#ffffff`,
        theme_color: `#2540D9`,
        theme_color_in_head: false, // gatsby-ssr.js emits light/dark theme-color metas
        display: `minimal-ui`,
        icon: "content/assets/potato.png", // This path is relative to the root of the site.
      },
    },
    `gatsby-plugin-remove-serviceworker`,
    // NOTE: `gatsby-redirect-from` was removed deliberately. It queried every
    // markdown node with a `redirect_from` field, including `draft: true` posts
    // whose pages are never created — producing redirect stubs that pointed at
    // 404s. Redirects are now created in gatsby-node.js, which shares the same
    // draft filter as page creation. See `createRedirectsFromFrontmatter`.
    "gatsby-plugin-meta-redirect", // make sure this is always the last one
  ],
}
