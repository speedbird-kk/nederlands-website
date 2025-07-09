---
name: HTML Starter
slug: html-starter-with-analytics
description: HTML5 template with analytics and advanced routing configuration.
deployUrl: https://vercel.com/new/clone?repository-url=https://github.com/vercel/examples/tree/main/solutions/html&project-name=html
relatedTemplates:
  - nextjs-boilerplate
---

# Welkom bij de eerste website waarop je alles over Nederlands kunt leren in zowel Engels als Frans !

0.0 Do SEO things, google search console.
0. Fix overlay on index, vocabulary and grammar so that it is only after translations loaded (do this after modifying dynamical list generation of topics, see 1)
1. Use data/utils/vocab_topics.json and grammar_topics.json to dynamically generate the list of topics on vocabulary.html and grammar.html and make it look nicer
2. Add a how to use site section to the home page.

FUTURE: Make a "Study" tab and there, list pages corresponding to each page in vocabulary and make a flashcard page with all the new words in each vocabulary page. below the flashcards, add a quizlet style quiz where user enters the Dutch translation of each word / phrase and it repeats until they get everything correct 
Also, once vocabulary topics become a lot, sort them into units and make them expand with accordions for each unit.


0. Add a overlay until all content is ready to prevent flashes of unloaded content
1. For mobile, add a margin on left and right just a little bit
2. also ensure the check button in quizzes always appears at the right of the page

1. In modularising-fixing branch, fix the error.
2. Merge with main
3. Make a new branch for mobile-display
4. Edit to make it well displayable on mobile and merge with main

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


Other specific things to work on:
0. USE DATA ATTRIBUTES TO ENSURE SETLANGUAGE() FUNCTION UPDATES TABLE AND QUIZZES WITHOUT USING FIXED ID, ENABLES MULTIPLE QUIZZES/TABLES IN ONE PAGE etc.
1. Configure inputQuiz to enable multiple possible answers
2. Make it possible to do two quizzes of the same type on one page (with different id it is possible ? but CSS uses #conversation-quiz, #fill-quiz etc as id's for input.correct styling so this needs fixing, language toggle of the quiz in script.js also uses fixed id for each quiz type...)
3. Show the "done" message on the last quiz of the site every time once every quiz is done correctly / all input boxes disabled
4. Add button to put diacritics in the input, specifically ë
5. Add the "next_topic_btn" message automatically to the end of the json files for every page in topics
6. When class=translation-table, add "Dutch / Neerlandais", "English / French" automatically in the header


# HTML Starter

This is a starter HTML5 templates which is configured with Vercel Analytics (through a `script` tag), advanced routing with [Vercel Edge Middleware](https://vercel.com/docs/concepts/functions/edge-middleware), as well as some basic styles

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/vercel/examples/tree/main/solutions/html&project-name=html)
