---
name: HTML Starter
slug: html-starter-with-analytics
description: HTML5 template with analytics and advanced routing configuration.
deployUrl: https://vercel.com/new/clone?repository-url=https://github.com/vercel/examples/tree/main/solutions/html&project-name=html
relatedTemplates:
  - nextjs-boilerplate
---

# Welkom bij de eerste website waarop je alles over Nederlands kunt leren in zowel Engels als Frans !

Plans:
Have a vocabulary page and a grammar page
Each of those pages has a list of topics with links
Each topic has several words / concepts to remember presented in a clear way or creative way with connections made 
Each topic also has a quiz whereby users enter their answers in a form and can check the answer

1. Change the name of lang.json to index.json 
2. Make new files for each page with vocabulary.json, grammar.json and so on
3. Group into folders if necessary
4. Edit the script so that it fetches the correct json file depending on the page, and applies the same script process to each page
5. Add topic_quiz.json files which has all the question / answer pairs of each quiz and make a quiz_script.js capable of checking answers from the json file if that is needed

# HTML Starter

This is a starter HTML5 templates which is configured with Vercel Analytics (through a `script` tag), advanced routing with [Vercel Edge Middleware](https://vercel.com/docs/concepts/functions/edge-middleware), as well as some basic styles

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/vercel/examples/tree/main/solutions/html&project-name=html)
