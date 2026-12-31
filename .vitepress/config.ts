import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: '/nest-docs/',
  // Repository guidance is not part of the published documentation.
  srcExclude: ['README.md', 'AGENTS.md', '.ai/**'],
  lang: 'fa-IR',
  dir: 'rtl',
  title: "مستندات NestJS",
  description: "مستندات شخصی NestJS",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'خانه', link: '/' },
      { text: 'آشنایی با NestJS', link: '/overview/introduction' }
    ],

    sidebar: [
      {
        text: 'آشنایی با NestJS',
        items: [
          { text: 'معرفی و قابلیت‌ها', link: '/overview/introduction' },
          { text: 'راه‌اندازی پروژه', link: '/getting-started/installation' }
        ]
      },
      {
        text: 'اجزای اصلی NestJS',
        items: [
          { text: 'کنترلرها (Controllers)', link: '/fundamentals/controllers' }
        ]
      },
      {
        text: 'مفاهیم مهم',
        items: [
          { text: 'وابستگی کم (Loosely Coupled)', link: '/concepts/loosely-coupled' }
        ]
      }
    ],

    outline: { label: 'در این صفحه' },
    docFooter: { prev: 'صفحه قبل', next: 'صفحه بعد' },
    sidebarMenuLabel: 'فهرست مطالب',
    returnToTopLabel: 'بازگشت به بالا',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/hirschadway/nest-docs' }
    ]
  }
})
