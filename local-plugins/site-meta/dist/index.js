// Search-engine metadata for the site.
//
// 1. Writes /robots.txt with a Sitemap: line. (Cloudflare's managed robots.txt
//    rules get added on top of this file at the edge.)
// 2. Pages in `noindexSlugs` get <meta name="robots" content="noindex"> and are
//    marked unlisted, so content-index leaves them out of sitemap.xml, the RSS
//    feed and the search index. They stay reachable by direct URL.
//
// 3. Every page says "no AI training / text and data mining": the TDM
//    Reservation Protocol (<meta name="tdm-reservation"> plus
//    /.well-known/tdmrep.json, a machine-readable rights reservation under
//    Art. 4(3) of EU Directive 2019/790) and the informal noai/noimageai
//    robots values. Search indexing is unaffected.
// 4. The home page gets WebSite structured data (JSON-LD) so search engines
//    can show `siteName` as the site's name without changing anything
//    visible on the page.
//
// Unlisting happens here (an emitter) rather than in a transformer so that it
// also covers virtual pages such as tags/index, which never pass through
// transformers. Quartz starts emitters in `order`, and content-index reads
// file.data synchronously, so this plugin must have a lower order (it has 1)
// and must mark pages before its first `await`.
import path from "node:path"
import fs from "node:fs/promises"
import { h } from "preact"

export const SiteMeta = (opts) => {
  const slugs = new Set(opts?.noindexSlugs ?? ["feedback", "no-page", "tags/index"])
  const siteName = opts?.siteName
  const alternateNames = opts?.alternateNames ?? []
  return {
    name: "SiteMeta",
    externalResources(ctx) {
      const baseUrl = ctx.cfg.configuration.baseUrl?.replace(/\/+$/, "")
      return {
        additionalHead: [
          (fileData) =>
            slugs.has(fileData?.slug) ? h("meta", { name: "robots", content: "noindex" }) : null,
          h("meta", { name: "robots", content: "noai, noimageai" }),
          h("meta", { name: "tdm-reservation", content: "1" }),
          (fileData) => {
            if (fileData?.slug !== "index" || !siteName || !baseUrl) return null
            const data = {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: siteName,
              ...(alternateNames.length ? { alternateName: alternateNames } : {}),
              url: `https://${baseUrl}/`,
              ...(fileData.frontmatter?.description
                ? { description: fileData.frontmatter.description }
                : {}),
              inLanguage: ctx.cfg.configuration.locale ?? "en",
            }
            // "<" escaped so note text can never close the script tag
            const json = JSON.stringify(data).replace(/</g, "\\u003c")
            return h("script", { type: "application/ld+json", dangerouslySetInnerHTML: { __html: json } })
          },
        ],
      }
    },
    async emit(ctx, content) {
      // must stay synchronous (see header comment)
      for (const [, file] of content) {
        if (file?.data && slugs.has(file.data.slug)) file.data.unlisted = true
      }

      const baseUrl = ctx.cfg.configuration.baseUrl
      const lines = ["User-agent: *", "Allow: /"]
      if (baseUrl) lines.push("", `Sitemap: https://${baseUrl.replace(/\/+$/, "")}/sitemap.xml`)
      const out = path.join(ctx.argv.output, "robots.txt")
      await fs.mkdir(path.dirname(out), { recursive: true })
      await fs.writeFile(out, lines.join("\n") + "\n")

      const tdm = path.join(ctx.argv.output, ".well-known", "tdmrep.json")
      await fs.mkdir(path.dirname(tdm), { recursive: true })
      await fs.writeFile(tdm, JSON.stringify([{ location: "/", "tdm-reservation": 1 }], null, 2) + "\n")
      return [out, tdm]
    },
    async *partialEmit() {},
  }
}

export default SiteMeta
