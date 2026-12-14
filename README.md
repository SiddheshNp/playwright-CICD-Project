# Playwright GitHub Actions CI Sample

A small JavaScript + Playwright project for practising safe GitHub commits and CI.

## What this sample demonstrates

- Keeping local credentials in `.env` (ignored by Git).
- Committing `.env.example` with blank placeholders.
- Reading configuration through `process.env`.
- Running Playwright tests locally.
- Running tests automatically with GitHub Actions on pushes and pull requests.
- Uploading the HTML report as a workflow artifact.

## 1. Requirements

Install Node.js (LTS), Git and VS Code.

## 2. Set up locally

```bash
npm install
npx playwright install chromium
```

Copy `.env.example` to a new file named `.env`, then fill it with the public SauceDemo practice account:

```env
BASE_URL=https://www.saucedemo.com
TEST_USERNAME=standard_user
TEST_PASSWORD=secret_sauce
```

The demo credentials above are published for this practice website only. Never use your personal, work, or production credentials in a sample project.

## 3. Run tests

```bash
npm test
```

Open the report:

```bash
npm run report
```

## 4. Check what Git will upload

```bash
git status
git add .
git status
```

Confirm `.env` and `node_modules/` are NOT listed. `.env.example`, source code, package files and workflow YAML SHOULD be listed.

## 5. Create a GitHub repository and push

Create an empty repository on GitHub (do not initialize it with a README if you plan to push this folder as-is).

Then run:

```bash
git init
git branch -M main
git add .
git status
git commit -m "Add Playwright CI sample"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own repository URL.

## 6. Configure GitHub Actions secrets

In your GitHub repository, open:

Settings → Secrets and variables → Actions → New repository secret

Create these three secrets:

- `BASE_URL` = `https://www.saucedemo.com`
- `TEST_USERNAME` = `standard_user`
- `TEST_PASSWORD` = `secret_sauce`

These are public demo credentials for SauceDemo, not private account credentials. This exercise demonstrates how a workflow receives values without putting them in the test source.

## 7. See the pipeline

Open the repository's Actions tab. Select **Playwright UI Tests**, then open the latest run and inspect each step.

When the run finishes, download the `playwright-html-report` artifact from the run summary.

## 8. Try these exercises

1. Change the invalid-login test to check a different error condition.
2. Push the change and watch Actions run again.
3. Create a branch, make a change, push the branch and open a pull request.
4. Temporarily use a wrong demo password in the GitHub secret, rerun the workflow, and inspect the failure. Then restore the correct value.
5. Check that `.env` never appears in the GitHub repository.

## Security reminders

- Never commit `.env`, passwords, tokens, private keys or production credentials.
- `.gitignore` only prevents untracked files from being added; it does not untrack a file already committed.
- If a real secret is pushed, revoke/rotate it immediately. Deleting the file in a later commit does not erase it from Git history.
- GitHub Actions secrets are not exposed to workflows triggered from untrusted fork pull requests.
