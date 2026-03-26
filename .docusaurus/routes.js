import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/awesome-ai-ml-resources/',
    component: ComponentCreator('/awesome-ai-ml-resources/', '6c1'),
    routes: [
      {
        path: '/awesome-ai-ml-resources/',
        component: ComponentCreator('/awesome-ai-ml-resources/', 'c78'),
        routes: [
          {
            path: '/awesome-ai-ml-resources/',
            component: ComponentCreator('/awesome-ai-ml-resources/', 'ff2'),
            routes: [
              {
                path: '/awesome-ai-ml-resources/books',
                component: ComponentCreator('/awesome-ai-ml-resources/books', 'fe1'),
                exact: true,
                sidebar: "resourcesSidebar"
              },
              {
                path: '/awesome-ai-ml-resources/interviews',
                component: ComponentCreator('/awesome-ai-ml-resources/interviews', '404'),
                exact: true,
                sidebar: "resourcesSidebar"
              },
              {
                path: '/awesome-ai-ml-resources/intro',
                component: ComponentCreator('/awesome-ai-ml-resources/intro', '636'),
                exact: true,
                sidebar: "resourcesSidebar"
              },
              {
                path: '/awesome-ai-ml-resources/newsletters',
                component: ComponentCreator('/awesome-ai-ml-resources/newsletters', 'd44'),
                exact: true,
                sidebar: "resourcesSidebar"
              },
              {
                path: '/awesome-ai-ml-resources/projects',
                component: ComponentCreator('/awesome-ai-ml-resources/projects', '01f'),
                exact: true,
                sidebar: "resourcesSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
