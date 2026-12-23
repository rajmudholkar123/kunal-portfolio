# Kunal Paldewar — Angular 21 portfolio
Use Node 24. Run npm ci and npm start for development at http://localhost:4200.
Run npm run build for production and serve dist/portfolio/browser on localhost or HTTPS. The service worker only runs in production. Open once online, then refresh offline to test the cached page and PDF. External links require internet.
Edit src/app/app.ts and src/app/app.html to update content. Assets and the install manifest live in public.
GitHub Actions deploys main to https://rajmudholkar123.github.io/kunal-portfolio/ using the base path in .github/workflows/pages.yml.
