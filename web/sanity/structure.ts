import type { StructureResolver } from 'sanity/structure'

/**
 * Studio left navigation, grouped by website page rather than by document
 * type. Editors think in terms of "I want to change the About page" — not
 * "I want to edit a leadership document". This mapping mirrors the actual
 * site URL structure:
 *
 *   /          → Home
 *   /about     → About
 *   /products  → Products + Glove OEM
 *   /news      → News (list + article details)
 *   /contact   → Contact
 *
 * Documents that are referenced from multiple pages (e.g. articles show up
 * in /news AND on the homepage) are listed under their "primary" page only.
 * They remain queryable via Search at the top of the Studio.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('内容管理 · Content')
    .items([
      // ---------------------------------------------------------- 🏠 Home
      S.listItem()
        .title('🏠 首页 · Home')
        .child(
          S.list()
            .title('首页 · Home')
            .items([
              S.documentTypeListItem('homeHero')
                .title('Hero 轮播 · Hero Slides'),
            ]),
        ),

      // ---------------------------------------------------------- 📖 About
      S.listItem()
        .title('📖 关于我们 · About')
        .child(
          S.list()
            .title('关于我们 · About')
            .items([
              S.documentTypeListItem('leadership')
                .title('管理层 · Leadership'),
              S.documentTypeListItem('faq')
                .title('常见问答 · FAQ'),
            ]),
        ),

      // ---------------------------------------------------------- 📦 Products
      S.listItem()
        .title('📦 产品 · Products')
        .child(
          S.list()
            .title('产品 · Products')
            .items([
              S.documentTypeListItem('gloveProduct')
                .title('手套产品 · Glove Products'),
              S.documentTypeListItem('certification')
                .title('认证 · Certifications'),
            ]),
        ),

      // ---------------------------------------------------------- 📰 News
      S.listItem()
        .title('📰 新闻 · News')
        .child(
          S.list()
            .title('新闻 · News')
            .items([
              S.documentTypeListItem('article')
                .title('文章 · Articles'),
            ]),
        ),

      // ---------------------------------------------------------- 📞 Contact
      S.listItem()
        .title('📞 联系我们 · Contact')
        .child(
          S.list()
            .title('联系我们 · Contact')
            .items([
              S.documentTypeListItem('factory')
                .title('工厂 · Factories'),
              S.documentTypeListItem('companyEntity')
                .title('公司实体 · Company Entities'),
            ]),
        ),
    ])
