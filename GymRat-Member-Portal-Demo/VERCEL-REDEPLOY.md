# GymRat Demo - Vercel dependency security update

This update keeps the presentation/demo application and browser-local storage behavior. It does not add a database or environment variables.

## Dependency versions updated

- `next`: `15.5.29` (maintained Next.js 15 security release)
- `react`: `19.0.9` (patched React Server Components release)
- `react-dom`: `19.0.9`
- `sharp`: `0.35.6` (patched image-processing dependency)

## Update the existing GitHub repository

1. Extract this ZIP.
2. Replace the files in the existing `GymRat-Member-Portal-Demo` repository with the extracted project files. Keep `.git` out of the ZIP; the existing GitHub repository history remains on GitHub.
3. In the project root, run:

   ```bash
   npm install
   npm run typecheck
   npm run build
   ```

4. Commit and push the updated `package.json` and the rest of the project files to the existing `main` branch.
5. In Vercel, open the project and choose **Redeploy** for the new commit. If it offers a build cache option, select **Redeploy without cache** for the first build after the security update.

## Important

- No `.env` file is required for this demo.
- No Neon/PostgreSQL/Prisma setup is required.
- Do not add a database or credentials for this presentation-only version.
- The app uses browser localStorage and sample data; it is not a production member database.
