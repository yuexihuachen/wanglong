import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/blog',
    component: ComponentCreator('/blog', '609'),
    exact: true
  },
  {
    path: '/blog/archive',
    component: ComponentCreator('/blog/archive', '182'),
    exact: true
  },
  {
    path: '/blog/authors',
    component: ComponentCreator('/blog/authors', '0b7'),
    exact: true
  },
  {
    path: '/blog/authors/wanglong',
    component: ComponentCreator('/blog/authors/wanglong', '355'),
    exact: true
  },
  {
    path: '/blog/browser-multi-process',
    component: ComponentCreator('/blog/browser-multi-process', '547'),
    exact: true
  },
  {
    path: '/blog/browser-render',
    component: ComponentCreator('/blog/browser-render', 'd55'),
    exact: true
  },
  {
    path: '/blog/first-blog-post',
    component: ComponentCreator('/blog/first-blog-post', '5c7'),
    exact: true
  },
  {
    path: '/blog/long-blog-post',
    component: ComponentCreator('/blog/long-blog-post', '4f6'),
    exact: true
  },
  {
    path: '/blog/mdx-blog-post',
    component: ComponentCreator('/blog/mdx-blog-post', 'e9f'),
    exact: true
  },
  {
    path: '/blog/tags',
    component: ComponentCreator('/blog/tags', '287'),
    exact: true
  },
  {
    path: '/blog/tags/browser',
    component: ComponentCreator('/blog/tags/browser', 'b16'),
    exact: true
  },
  {
    path: '/blog/tags/docusaurus',
    component: ComponentCreator('/blog/tags/docusaurus', '096'),
    exact: true
  },
  {
    path: '/blog/tags/hello',
    component: ComponentCreator('/blog/tags/hello', '731'),
    exact: true
  },
  {
    path: '/blog/tags/hola',
    component: ComponentCreator('/blog/tags/hola', '4fa'),
    exact: true
  },
  {
    path: '/blog/welcome',
    component: ComponentCreator('/blog/welcome', 'dfe'),
    exact: true
  },
  {
    path: '/markdown-page',
    component: ComponentCreator('/markdown-page', '53a'),
    exact: true
  },
  {
    path: '/search',
    component: ComponentCreator('/search', '5de'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', '492'),
    routes: [
      {
        path: '/docs',
        component: ComponentCreator('/docs', '4eb'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', '5dd'),
            routes: [
              {
                path: '/docs/angular22/2026-12-20-angular-ngrx/',
                component: ComponentCreator('/docs/angular22/2026-12-20-angular-ngrx/', 'd05'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/angular22/congratulations',
                component: ComponentCreator('/docs/angular22/congratulations', '8e9'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/angular22/create-a-blog-post',
                component: ComponentCreator('/docs/angular22/create-a-blog-post', '2c7'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/angular22/create-a-document',
                component: ComponentCreator('/docs/angular22/create-a-document', '2d5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/angular22/create-a-page',
                component: ComponentCreator('/docs/angular22/create-a-page', 'c2b'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/angular22/deploy-your-site',
                component: ComponentCreator('/docs/angular22/deploy-your-site', '7d9'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/angular22/markdown-features',
                component: ComponentCreator('/docs/angular22/markdown-features', 'bb5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/angular-22',
                component: ComponentCreator('/docs/category/angular-22', '9bc'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/express',
                component: ComponentCreator('/docs/category/express', 'f6f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/hono',
                component: ComponentCreator('/docs/category/hono', '523'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/javascript',
                component: ComponentCreator('/docs/category/javascript', '59a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/koa',
                component: ComponentCreator('/docs/category/koa', '59f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/linux',
                component: ComponentCreator('/docs/category/linux', 'd2f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/nestjs',
                component: ComponentCreator('/docs/category/nestjs', '69b'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/react-19',
                component: ComponentCreator('/docs/category/react-19', '787'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/vue-3',
                component: ComponentCreator('/docs/category/vue-3', '3cb'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/express/promise',
                component: ComponentCreator('/docs/express/promise', 'bc5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/honojs/promise',
                component: ComponentCreator('/docs/honojs/promise', '015'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/intro',
                component: ComponentCreator('/docs/intro', '89a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/javascript/promise',
                component: ComponentCreator('/docs/javascript/promise', 'b3b'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/koa/promise',
                component: ComponentCreator('/docs/koa/promise', 'b96'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/linux/promise',
                component: ComponentCreator('/docs/linux/promise', '0d1'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/nestjs/promise',
                component: ComponentCreator('/docs/nestjs/promise', '64e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/react19/manage-docs-versions',
                component: ComponentCreator('/docs/react19/manage-docs-versions', 'fa4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/react19/translate-your-site',
                component: ComponentCreator('/docs/react19/translate-your-site', '5e7'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/vue3/promise',
                component: ComponentCreator('/docs/vue3/promise', '2d6'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', '2e1'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
