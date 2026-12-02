# Mohamed Aadil — GitHub Pages portfolio

This package contains the complete static portfolio, ready for GitHub Pages.
It includes a moving-satellite hero video, the latest full-stack contribution
wording, Paris Charles de Gaulle Terminal 1 aerial imagery and illustrative
annotations, research and papers, Caterpillar experience, contact email,
portrait, and the original CV download.

## Free hosting

- GitHub account: `Md-Aadil-07`
- Repository name: `md-aadil-07.github.io`
- Repository visibility: **Public**
- Website address after publication: **https://md-aadil-07.github.io/**
- Hosting cost: **$0 with GitHub Free and this public repository**
- Use the included `github.io` address; no domain purchase is needed.

GitHub Pages is available for public repositories on GitHub Free. The repository
will make these website files public. You do not need to upload any private
working documents, chat history, credentials, or internal project configuration.
This ZIP contains only the publishable website assets and this guide.

## Publish using the GitHub website

1. Download and extract `mohamed-aadil-portfolio.zip` on your computer.
2. Sign in to https://github.com/ as `Md-Aadil-07`.
3. Open https://github.com/new and name the repository `md-aadil-07.github.io`.
   Choose **Public**, enable **Add README**, then select **Create repository**.
   If a repository with that exact name already exists, open and inspect it
   first; do not overwrite an existing website without saving its contents.
4. In the repository, select **Add file → Upload files**. Drag in the contents
   of the extracted folder, including the entire `assets` folder. Upload the
   website files themselves, not the ZIP and not an extra containing folder.
   The supplied README can replace GitHub's initial README.
5. Select **Commit changes** to the `main` branch. At the repository's top level
   you should see `index.html`, `styles.css`, `app.js`, and `assets/`.
6. Open **Settings → Pages**. Under **Build and deployment**, choose:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/(root)**
   Then select **Save**.
7. GitHub may take up to 10 minutes to publish. Revisit **Settings → Pages**
   for the deployment status and website link. Your website will be available
   at https://md-aadil-07.github.io/ after deployment succeeds.

The ZIP includes an empty `.nojekyll` marker. Some computers hide filenames that
begin with a dot; if it is missing after the upload, create a file named
`.nojekyll` at the repository root with **Add file → Create new file**. A short
comment is sufficient; its presence tells Pages to serve the plain static files.

## What is included

- `index.html` — page content and metadata.
- `styles.css` — the black visual design and responsive layouts.
- `app.js` — navigation, video playback controls, email copying, and media credits.
- `assets/` — satellite video and poster, airport imagery, illustrations, icon, and CV.
- `.nojekyll` — plain static hosting marker.
- `README.md` — this guide.

No package installation, build command, paid server, API key, or environment
variable is required. The contact button opens the visitor's email application.
The hero video is silent, plays inline, and includes a pause control. Visitors
who request reduced motion see its poster by default.

## Changes made for the public export

The portfolio's social metadata and canonical address point to
https://md-aadil-07.github.io/. The private preview's `noindex,nofollow` directive
has been removed. The Samaa AI case study remains, while its button to the
private Samaa AI preview is omitted until a public company-site address is
available. Media credits and the original CV are preserved.

## Future updates

Edit and commit the website files in the `main` branch. GitHub Pages republishes
the selected branch automatically. You can also upload a refreshed export to the
same repository. Keep file names and the `assets/` directory structure intact.

## Official documentation

- [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart)
- [Choose a publishing branch and folder](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Upload files to a repository](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

Hosting guidance checked on 2 December 2026. Creating this package does not by
itself create the GitHub repository or publish the website.
