# Publishing the farm blog

## Set up the Studio

1. In [Sanity Manage](https://www.sanity.io/manage), create or select the farm's project. Copy its project ID and create a **public** dataset named `production` (or use the name of your existing public dataset). Published articles and photos in this dataset are public.
2. Install Node.js 24 LTS. From the repository root run `cd studio`, copy `.env.example` to `.env.local`, and set `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` to the values from step 1.
3. Inside `studio/`, run `npm install`, `npx sanity login`, then `npx sanity deploy`. Choose the hostname `abhishta` if prompted. Open [the Studio](https://abhishta.sanity.studio) and sign in. Redeploy the Studio after changing its schema. [Sanity hosting guide](https://www.sanity.io/docs/studio/deployment)
4. If the Studio reports an origin error, open the project's **API → CORS origins**. Add `https://abhishta.sanity.studio` and allow credentials so staff can sign in.
5. In **Members**, invite each staff member by email and choose **Editor**. If your project plan does not offer that role, check role availability before inviting them. Staff use the Studio URL to write and publish.

## Connect the website

1. For a local build, copy the root `.env.example` to `.env.local`. Enter the same public project ID and dataset under `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`. Run `npm ci` and `npm run export` from the repository root. Without a project ID, the export shows the empty blog.
2. On GitHub, open **kaamilstudiesig/Abhishta → Settings → Secrets and variables → Actions → Variables**. Add both `NEXT_PUBLIC_SANITY_…` variables with the same values. Reading published posts from the public dataset requires no Sanity token.
3. On the **Secrets** tab add `FTP_SERVER` (hostname), `FTP_USERNAME`, `FTP_PASSWORD` and `FTP_DIR` (the site's directory relative to the FTP login, ending in `/`; use `./` for its starting directory).
4. Once the workflow is on the default branch, open **Actions → Deploy site → Run workflow**, select `main` and run it. Check that the site opens at `/blog/`. The workflow uploads the export, including the Apache configuration. Keep its FTP sync state file on the server. Later runs compare against that record and can remove previously deployed files when a post is unpublished or its address changes.

## Trigger deployment from Sanity

1. In GitHub account **Settings → Developer settings → Personal access tokens → Fine-grained tokens**, generate a token. Select the repository owner, choose **Only select repositories → Abhishta**, and grant **Repository permissions → Contents → Read and write**. Choose an expiration date and record a reminder to replace the token in Sanity. Copy the token for the next step. [GitHub repository dispatch permissions](https://docs.github.com/en/rest/repos/repos#create-a-repository-dispatch-event)
2. In the Sanity project's **API → Webhooks**, create a webhook for the site's dataset. Set the URL to `https://api.github.com/repos/kaamilstudiesig/Abhishta/dispatches` and the method to **POST**. Select **Create**, **Update** and **Delete**. Leave draft and version events off.
3. Set **Filter** to `_type == "post"`. Set **Projection** (the JSON body) to `{"event_type":"sanity-publish"}`.
4. Add a custom header named `Authorization` with the value `Bearer <token>`, replacing the placeholder with the token. Add `Accept` with value `application/vnd.github+json`. Enable and save the webhook. [Sanity webhook guide](https://www.sanity.io/docs/content-lake/webhooks)

## Write and publish a post

1. Open the Studio and create a **Blog post**. Enter the title, generate the web address, and write a summary of up to 160 characters. Leave the address in place when editing a published post so existing links keep working.
2. Upload the cover, describe what it shows in the alt text, and adjust the hotspot to keep the subject in view. Set the display date and add any topic tags.
3. Write the article in **Article body**. Use heading levels 2 and 3 for sections. The toolbar supports lists and links. Insert photos between paragraphs, describe each photo, and add a caption if needed.
4. Select **Publish**. Changes go live when the GitHub Actions export and FTP upload finish. Allow a few minutes, depending on the queue and upload size. The first upload can take longer. The date on the article is for display and ordering. Publishing starts the deployment immediately.
5. In **Actions → Deploy site**, open the latest run to check progress or read a failure. If no run appears, check Sanity's webhook delivery log. GitHub returns HTTP 204 for an accepted dispatch. After a successful run, open the post from `/blog/`. Publishing edits or unpublishing a post triggers another deployment.
