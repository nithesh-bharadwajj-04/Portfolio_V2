// @ts-check
import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [pluginReact()],

  html:{
    title: 'A. Nithesh Bharadwajj - AI/ML Engineer & Python Developer',

    tags:[
      {
        tag: 'link', attrs:{ 
          rel:'preconnect',
          href: 'https://googleapis.com'
        }
      },
      {
        tag:'link', attrs:{
          rel:'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin:'anonymous'
        }
      },
    {
      tag: 'link', attrs:{ rel:'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
         }
      }
    ]
  }
});