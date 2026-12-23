import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/yuexihuachen/blog',
    component: ComponentCreator('/yuexihuachen/blog', 'bd4'),
    exact: true
  },
  {
    path: '/yuexihuachen/blog/archive',
    component: ComponentCreator('/yuexihuachen/blog/archive', '01a'),
    exact: true
  },
  {
    path: '/yuexihuachen/blog/authors',
    component: ComponentCreator('/yuexihuachen/blog/authors', '183'),
    exact: true
  },
  {
    path: '/yuexihuachen/blog/authors/all-sebastien-lorber-articles',
    component: ComponentCreator('/yuexihuachen/blog/authors/all-sebastien-lorber-articles', 'ad0'),
    exact: true
  },
  {
    path: '/yuexihuachen/blog/authors/yangshun',
    component: ComponentCreator('/yuexihuachen/blog/authors/yangshun', 'b62'),
    exact: true
  },
  {
    path: '/yuexihuachen/blog/first-blog-post',
    component: ComponentCreator('/yuexihuachen/blog/first-blog-post', '4bc'),
    exact: true
  },
  {
    path: '/yuexihuachen/blog/long-blog-post',
    component: ComponentCreator('/yuexihuachen/blog/long-blog-post', '583'),
    exact: true
  },
  {
    path: '/yuexihuachen/blog/mdx-blog-post',
    component: ComponentCreator('/yuexihuachen/blog/mdx-blog-post', 'e2d'),
    exact: true
  },
  {
    path: '/yuexihuachen/blog/tags',
    component: ComponentCreator('/yuexihuachen/blog/tags', 'a5b'),
    exact: true
  },
  {
    path: '/yuexihuachen/blog/tags/docusaurus',
    component: ComponentCreator('/yuexihuachen/blog/tags/docusaurus', '564'),
    exact: true
  },
  {
    path: '/yuexihuachen/blog/tags/facebook',
    component: ComponentCreator('/yuexihuachen/blog/tags/facebook', 'f58'),
    exact: true
  },
  {
    path: '/yuexihuachen/blog/tags/hello',
    component: ComponentCreator('/yuexihuachen/blog/tags/hello', 'b3c'),
    exact: true
  },
  {
    path: '/yuexihuachen/blog/tags/hola',
    component: ComponentCreator('/yuexihuachen/blog/tags/hola', '84b'),
    exact: true
  },
  {
    path: '/yuexihuachen/blog/welcome',
    component: ComponentCreator('/yuexihuachen/blog/welcome', 'bdb'),
    exact: true
  },
  {
    path: '/yuexihuachen/markdown-page',
    component: ComponentCreator('/yuexihuachen/markdown-page', '9af'),
    exact: true
  },
  {
    path: '/yuexihuachen/docs',
    component: ComponentCreator('/yuexihuachen/docs', 'adc'),
    routes: [
      {
        path: '/yuexihuachen/docs',
        component: ComponentCreator('/yuexihuachen/docs', '9b5'),
        routes: [
          {
            path: '/yuexihuachen/docs',
            component: ComponentCreator('/yuexihuachen/docs', 'eb9'),
            routes: [
              {
                path: '/yuexihuachen/docs/category/tutorial---basics',
                component: ComponentCreator('/yuexihuachen/docs/category/tutorial---basics', '021'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/yuexihuachen/docs/category/tutorial---extras',
                component: ComponentCreator('/yuexihuachen/docs/category/tutorial---extras', '8d9'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/yuexihuachen/docs/intro',
                component: ComponentCreator('/yuexihuachen/docs/intro', '637'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/yuexihuachen/docs/tutorial-basics/congratulations',
                component: ComponentCreator('/yuexihuachen/docs/tutorial-basics/congratulations', 'f41'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/yuexihuachen/docs/tutorial-basics/create-a-blog-post',
                component: ComponentCreator('/yuexihuachen/docs/tutorial-basics/create-a-blog-post', '6bc'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/yuexihuachen/docs/tutorial-basics/create-a-document',
                component: ComponentCreator('/yuexihuachen/docs/tutorial-basics/create-a-document', 'aed'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/yuexihuachen/docs/tutorial-basics/create-a-page',
                component: ComponentCreator('/yuexihuachen/docs/tutorial-basics/create-a-page', '109'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/yuexihuachen/docs/tutorial-basics/deploy-your-site',
                component: ComponentCreator('/yuexihuachen/docs/tutorial-basics/deploy-your-site', 'b92'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/yuexihuachen/docs/tutorial-basics/markdown-features',
                component: ComponentCreator('/yuexihuachen/docs/tutorial-basics/markdown-features', '5e8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/yuexihuachen/docs/tutorial-extras/manage-docs-versions',
                component: ComponentCreator('/yuexihuachen/docs/tutorial-extras/manage-docs-versions', '828'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/yuexihuachen/docs/tutorial-extras/translate-your-site',
                component: ComponentCreator('/yuexihuachen/docs/tutorial-extras/translate-your-site', '0f1'),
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
    path: '/yuexihuachen/',
    component: ComponentCreator('/yuexihuachen/', 'f9e'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
