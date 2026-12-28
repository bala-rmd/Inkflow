# Inkflow

Inkflow lets writers save unfinished work, return to an editor and publish posts for readers. The project demonstrates how a React interface can work with both browser storage and a lightweight Express API.

## Features

- Navigate between the dashboard, editor, post list and individual reading pages with React Router.
- Save drafts in the current browser and reopen them later.
- Publish posts through the API, filter the post list by author and delete posts.
- Explore separate login and signup screens.

## Run locally

Install Node.js and npm. The root package includes both the frontend and server dependencies.

```bash
git clone https://github.com/bala-rmd/Inkflow.git
cd Inkflow
npm install
node server/index.js
```

Keep the API running on port 5000. In a second terminal at the repository root, run `npm start` and open [Inkflow](http://localhost:3000).

## Try it

Save a short draft in the editor and refresh the page. Then publish a test post and open the post list. The editor saves drafts in local storage, while the Express server holds published posts in memory.

## REST API

| Resource | List | Create | Delete |
| --- | --- | --- | --- |
| Posts | `GET /api/blogs` | `POST /api/blogs` | `DELETE /api/blogs/:id` |
| Drafts | `GET /api/drafts` | `POST /api/drafts` | `DELETE /api/drafts/:id` |

## Storage limits

Restarting the API resets its in-memory data. Browser drafts stay on the same device and browser profile until local storage is cleared. The editor's local drafts and the API's draft collection are separate. Persistent database storage and server-side access controls would be useful next steps before a public launch.
