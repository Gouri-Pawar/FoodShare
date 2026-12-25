<div align="center">

# FoodShare

FoodShare is a MERN web application that helps food donors share surplus food with community organizations. Donors can post food and pickup details, and organizations can claim a donation and mark it as collected.

[Features](#features) · [Screenshots](#screenshots) · [Setup](#setup-and-installation) · [Run](#run-the-application) · [API](#api-endpoints)

</div>

---

## Features

- **Post donations** with food name, category, quantity, donor, pickup location and pickup window.
- **Browse donations** using search, category buttons and a status filter.
- **Claim and collect** donations as an organization.
- **Delete available donations** after a confirmation prompt.
- **View food details** including allergens and pickup notes.
- **See dashboard counts** for total, available, claimed and collected donations.
- **Use the responsive layout** with illustrated sections and success messages.

---

## Screenshots

### Home page

<img src="screenshots/home.png" alt="Home page" width="100%">

### Post form

<img src="screenshots/post-form.png" alt="Post form" width="100%">

<table>
  <tr>
    <th width="50%">Available food</th>
    <th width="50%">Collected food</th>
  </tr>
  <tr>
    <td><img src="screenshots/available-food.png" alt="Available food" width="100%"></td>
    <td><img src="screenshots/collected-food.png" alt="Collected food" width="100%"></td>
  </tr>
  <tr>
    <th>Searching food</th>
    <th>Category filter</th>
  </tr>
  <tr>
    <td><img src="screenshots/search.png" alt="Searching food" width="100%"></td>
    <td><img src="screenshots/category-filter.png" alt="Selected category filter" width="100%"></td>
  </tr>
</table>

### Contact details

<img src="screenshots/contact.png" alt="Contact details at the end of the page" width="100%">

---

## Technologies

| Technology | Role |
| --- | --- |
| React | Dashboard, forms and donation cards |
| Node.js | Backend runtime |
| Express | REST API routes |
| MongoDB | Donation storage |
| Mongoose | Data model and validation |
| Vite | Frontend development server and build |
| CSS | Layout and responsive styling |

## Architecture

```text
React interface
      |
      | HTTP requests / JSON
      v
Node.js + Express API
      |
      v
Mongoose model
      |
      v
MongoDB
```

The React app sends requests to the Express API. Mongoose validates donation data and reads or writes it in MongoDB. During development, Vite forwards requests from `/api` to the backend.

## Project structure

```text
FoodShare/
├── src/
│   ├── App.jsx                 # Dashboard and donation workflows
│   ├── App.css                 # Styling and responsive layout
│   ├── Art.jsx                 # Illustration components
│   └── main.jsx                # React entry point
├── server/
│   ├── index.js                # Express server and MongoDB connection
│   ├── models/Donation.js      # Donation schema
│   └── routes/donationRoutes.js # Donation API routes
├── index.html
├── vite.config.js
└── package.json
```

---

## Setup and installation

You need Node.js, npm and a running MongoDB instance. Node.js 22 or newer is recommended.

1. Clone or download this repository and open its folder in your terminal.
2. Install dependencies.

   ```bash
   npm install
   ```

3. Create a file named `.env` in the project root with these settings for a local MongoDB instance.

   ```env
   PORT=5001
   MONGODB_URI=mongodb://127.0.0.1:27017/foodshare
   ```

4. Start MongoDB. If `mongod` is available on your PATH, you can run it with a local data directory.

   ```bash
   mkdir -p ~/foodshare-data
   mongod --dbpath ~/foodshare-data
   ```

   If you downloaded MongoDB manually, run the `mongod` executable using its full path. Keep this terminal open when it says `Waiting for connections`.

## Run the application

With MongoDB running, open two more terminals in the project folder.

**Backend**

```bash
node server/index.js
```

The terminal should show `MongoDB connected successfully` and the server port.

**Frontend**

```bash
npx vite
```

Open the local URL printed by Vite, usually [http://localhost:5173](http://localhost:5173). The API is available at [http://localhost:5001/api/donations](http://localhost:5001/api/donations).

---

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check the backend |
| GET | `/api/donations` | List donations |
| POST | `/api/donations` | Create a donation |
| PATCH | `/api/donations/:id/claim` | Claim an available donation |
| PATCH | `/api/donations/:id/collect` | Mark a claimed donation as collected |
| DELETE | `/api/donations/:id` | Delete an available donation |

## Short demonstration

1. Select **Post food**, fill in the donation details and save.
2. Find the new card using search or a category button.
3. Select **Claim** and enter an organization name.
4. Select **Mark collected** and check the updated status and dashboard counts.
5. Post another donation and select **Delete** to see the confirmation prompt.

The status flow is **Available → Claimed → Collected**. Only available donations can be deleted.

## Manual checks

Use sample donations to check the following behavior.

| Check | Expected result |
| --- | --- |
| Submit an empty form | Required fields are highlighted |
| Post a valid donation | A new available card appears |
| Search or select a category | Matching cards appear |
| Claim a donation twice | The second claim is rejected |
| Mark a claimed donation as collected | Its status changes to Collected |
| Delete an available donation | It disappears after confirmation |
| Delete a claimed donation through the API | The request is rejected |
| Restart the backend and refresh | Saved donations remain visible |

---

## AI development experience

I tried to sign in to the Code0 VS Code extension several times. I signed in successfully on the Frigga website, but the extension did not complete sign-in in VS Code. I could not use Code0 for development and used other AI tools to assist with FoodShare.

The development tasks I worked through with AI assistance included

1. Designing the donation model and its validation rules.
2. Creating the Express routes for posting, claiming and collecting donations.
3. Building the React dashboard, donation form and filters.
4. Updating the layout, illustrations and responsive styles.
5. Troubleshooting startup and API errors and checking the donation workflow.

These are not Code0 tasks. The Code0 sign-in issue prevented me from completing the requested Code0 activities.

## Current limitations

- The app has no user accounts. Anyone using it can claim, collect or delete an available donation.
- Contact details are demo placeholders.
- Food suitability and handling must be assessed by the donor and recipient.
