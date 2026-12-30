# Ishaan Gosain's portfolio

A static site built with [Astro](https://astro.build) and TypeScript. No UI framework: each interactive part is a small script on top of HTML that already works.

The skyline at the top is real data. Each building is a type of question, each floor is a question, and each window is one run of the Exposure Analyst agent. Lit windows passed.

## Run it

```bash
npm install
npm run dev
```

`npm run check` checks types. `npm test` builds the site and tests it in a browser at four screen sizes, including an accessibility scan.

## Change it

| What                                     | Where                                     |
| ---------------------------------------- | ----------------------------------------- |
| Resume                                   | Replace `public/Ishaan-Gosain-Resume.pdf` |
| Links                                    | `src/data/site.ts`                        |
| How each highlighted number was measured | `src/data/evidence.ts`                    |
| Skyline results                          | `src/data/skyline.ts`                     |
| Smaller projects                         | `src/data/projects.ts`                    |
| Case studies                             | `src/pages/projects/`                     |

The email address comes from the `PUBLIC_CONTACT_EMAIL` variable at build time. Without it, the contact section links to LinkedIn.

## Deploy

Pushing to `main` tests and deploys the site through GitHub Actions. In the repository settings, the Pages source must be set to "GitHub Actions".
