# DealLens — AI-Powered Product Deal Finder

DealLens is a full-stack MERN application that helps users discover,
compare and evaluate online product listings using an uploaded image
or a textual product description.

The application uses AI-assisted product identification and ranking
to simplify product discovery and purchasing decisions.

This version was enhanced for the Frigga Cloud Software Developer
Intern technical assessment, with a focus on maintainable architecture,
input validation, error handling, automated testing, responsive design
and AI-assisted development.

## Problem Statement

Finding the right product across multiple online retailers can be
time-consuming. Users often need to manually search different platforms,
compare prices, evaluate ratings and assess product relevance.

DealLens simplifies this process by providing a centralized interface
for discovering and comparing relevant product listings.

## Features

- Image-based product search
- Text-based product search
- Combined image and text search
- AI-assisted product identification using Google Gemini
- Product discovery through SerpAPI
- AI-assisted product ranking
- Product price, retailer, rating and delivery comparison
- Ranking explanations
- Search history stored in MongoDB
- Responsive desktop and mobile layouts
- Input validation and structured error handling
- Asynchronous search processing
- Automated backend testing

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| AI Integration | Google Gemini |
| Product Discovery | SerpAPI |
| Image Storage | Cloudinary |
| HTTP Client | Axios |
| Testing | Node.js Test Runner, Supertest |
| Development Tools | Git, GitHub, VS Code, CodeZero |

## Application Architecture

```mermaid
flowchart TD
    A[React Frontend] --> B[Express REST API]

    B --> C[Validation and Controllers]

    C --> D[(MongoDB)]
    C --> E[Cloudinary Image Storage]

    C --> F[Search Workflow]

    F --> G[Gemini Product Analysis]
    G --> H[SerpAPI Product Discovery]
    H --> I[Gemini Ranking]

    I --> D
    A -->|Poll search status| B
```

The application follows a layered architecture to separate frontend,
API, database and external service responsibilities.

- **Frontend:** Handles user input, navigation and result presentation.
- **Routes:** Define application endpoints.
- **Controllers:** Handle HTTP requests, validation and responses.
- **Services:** Manage external API integrations.
- **Search workflow:** Coordinates product analysis, discovery and ranking.
- **Models:** Define MongoDB document structures.
- **Middleware:** Handles uploads and application errors.

## Project Structure

```text
DealLens-Frigga-Assessment/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   └── App.jsx
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── tests/
│   ├── app.js
│   ├── index.js
│   ├── .env.example
│   └── package.json
│
├── docs/
│   └── screenshots/
│
├── .gitignore
└── README.md
```

## Application Workflow

1. The user uploads a product image or enters a description.
2. The frontend validates the input and submits the request.
3. The backend validates the request and uploads an image if provided.
4. A search record is created in MongoDB with a processing status.
5. Gemini analyzes the product and generates a search query.
6. SerpAPI retrieves relevant product listings.
7. Gemini ranks the available listings.
8. Ranked results are saved in MongoDB.
9. The frontend polls the API and displays the completed results.
10. The user can compare listings or revisit previous searches.

### Search Status Lifecycle

```text
processing
    |
    v
analyzed
    |
    v
completed

Failures during processing may transition the search to failed.
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Server information |
| GET | `/api/health` | Application and database health check |
| POST | `/api/search` | Create a new product search |
| GET | `/api/search/history` | Retrieve recent search history |
| GET | `/api/search/:id` | Retrieve search status and results |

### Example Search Request

```json
{
  "productText": "Samsung Galaxy S24"
}
```

The search endpoint also supports multipart form data for image uploads.

### Example Search Response

```json
{
  "success": true,
  "message": "Search started",
  "searchId": "example-search-id",
  "imageUrl": null,
  "inputType": "text"
}
```

The client uses the returned search ID to retrieve the search status
and results.

## Installation and Setup

### Prerequisites

- Node.js 24 (tested using Node.js v24.12.0)
- npm
- Git
- MongoDB or MongoDB Atlas
- Google Gemini API key
- SerpAPI key
- Cloudinary account and API credentials

### 1. Clone the Repository

```bash
git clone https://github.com/whorajtripathi/DealLens-Frigga-Assessment.git

cd DealLens-Frigga-Assessment
```

### 2. Backend Setup

```bash
cd server
npm ci
```

Create a `.env` file using `server/.env.example` as a reference.

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

GEMINI_API_KEY=your_gemini_api_key
SERPAPI_KEY=your_serpapi_key

ALLOWED_ORIGINS=http://localhost:5173
```

Use a dedicated database for assessment or development data.

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open a separate terminal from the project root.

```bash
cd client
npm ci
```

Create a `.env` file using `client/.env.example` as a reference.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

Environment files containing actual credentials must not be committed
to version control.

## Screenshots

### Image Search

![Image Search](docs/screenshots/home.png)

### Text Search

![Text Search](docs/screenshots/text-search.png)

### Ranked Product Results

![Search Results](docs/screenshots/results.png)

### Product Comparison

![Product Comparison](docs/screenshots/comparison.png)

### Search History

![Search History](docs/screenshots/history.png)

## Validation and Error Handling

The application implements validation at both frontend and backend levels.

- Required input validation
- Product description type validation
- Maximum description length of 1,000 characters
- Image file type validation
- Maximum image size of 5 MB
- Malformed JSON handling
- MongoDB ObjectId validation
- Missing search record handling
- CORS origin restrictions
- Startup environment variable validation
- Database connection verification
- External API failure handling
- API request timeouts and cancellation
- Safe product listing URL validation
- Loading, failed and empty-result states

AI ranking is restricted to supplied product results rather than
allowing generated prices or listing URLs to replace source data.

## Testing

The backend uses the Node.js built-in test runner and Supertest.
Mocked dependencies allow API and workflow behavior to be tested without
making unnecessary live requests to external services.

### Run Backend Tests

```bash
cd server
npm test
```

### Test Coverage Areas

| Category | Scenarios Tested |
|---|---|
| Search creation | Text, image and combined input |
| Request validation | Invalid JSON, empty input, incorrect data type and excessive length |
| Image uploads | Invalid file type, oversized files and upload failure |
| Search retrieval | Invalid ID, missing record and successful retrieval |
| Database health | Disconnected database |
| Search history | Recent search retrieval |
| CORS | Unauthorized origin rejection |
| Workflow | Successful processing, analysis failure, discovery failure and ranking failure |
| Edge cases | Empty results and recoverable database failure |

### Frontend Verification

```bash
cd client
npm run lint
npm run build
```

### Dependency Auditing

Run in both the client and server directories:

```bash
npm audit
```

### Final Verification Results

Verified on 20 December 2026:

| Verification | Result |
|---|---|
| Automated backend tests | 23 passed |
| Failed tests | 0 |
| Test pass rate | 100% |
| Backend test execution | Approximately 797 ms |
| Frontend ESLint | Passed |
| Frontend production build | Passed |
| Backend dependency audit | 0 vulnerabilities reported |
| Frontend dependency audit | 0 vulnerabilities reported |

The project was also tested manually through product search,
result retrieval and product comparison workflows.

These audit results reflect the installed dependency versions at the
time of verification and do not guarantee complete application security.

## AI-Assisted Development Using CodeZero

CodeZero, the VS Code extension by Frigga Labs, was used during
development to support application understanding, technical reviews,
testing and configuration verification.

The extension was used as a development assistant rather than as a
replacement for independent implementation decisions. Its findings
were reviewed against the actual source code and test results before
being accepted.

### Activity 1 — Application Understanding

**How CodeZero helped:**

Reviewed the existing DealLens codebase and helped identify its
architecture, components, data flow and areas for improvement.

**Independent verification:**

Examined the frontend, backend routes, controllers, services and
MongoDB models to understand the complete application workflow.

**Outcome:**

Established a focused development plan for improving maintainability,
validation, testing and documentation.

### Activity 2 — Backend Architecture and API Review

**How CodeZero helped:**

Reviewed backend request handling, database integration, validation
and error management.

**Independent verification:**

Tested API responses manually and verified the availability of
Mongoose's `isObjectIdOrHexString` method in the installed version,
rather than accepting an incorrect recommendation to replace it.

**Outcome:**

Retained the verified ObjectId validation and strengthened backend
request handling, startup validation and error responses.

### Activity 3 — Automated Test Coverage Review

**How CodeZero helped:**

Analyzed the automated backend tests and identified additional
scenarios that could improve coverage.

**Independent verification:**

Reviewed dependency injection and mocked services, then executed
the test suite to verify actual behavior.

**Outcome:**

Added combined image-and-text search coverage and a recoverable
database failure scenario, increasing the suite from 21 to 23
passing automated tests.

### Activity 4 — Frontend Technical Review

**How CodeZero helped:**

Reviewed React components, API integration, polling, accessibility,
input validation and maintainability.

**Independent verification:**

Compared the findings with the updated frontend implementation,
identified outdated recommendations and verified the final frontend
using ESLint and a production build.

**Outcome:**

Identified reusable URL validation and status fallback handling as
maintainability improvements while preserving existing search and
comparison functionality.

### Activity 5 — Security and Configuration Review

**How CodeZero helped:**

Reviewed environment variables, file upload restrictions, CORS,
request timeouts, database operations and search history exposure.

**Independent verification:**

Inspected startup validation, checked existing upload restrictions
and timeouts, reviewed Git tracking of environment files and
executed dependency audits.

**Outcome:**

Confirmed required environment variable validation, verified that
common secret-bearing environment files were not tracked, and
identified public search history as a limitation requiring access
control before public multi-user deployment.

## Known Limitations

- Product identification and ranking depend on external AI services.
- Search availability depends on external API quotas and connectivity.
- Prices, ratings and delivery information may change after retrieval.
- AI-generated rankings are recommendations and may not always reflect
  the user's exact preferences.
- Search history is currently shared and is not protected by individual
  user authentication.
- The application is intended for controlled local demonstration.
  Authentication, user-specific data access and rate limiting are
  required before unrestricted public multi-user deployment.
- Background search processing runs within the server process and is
  not backed by a durable job queue.
- Searches may be interrupted by server restarts or prolonged database
  outages.

## Future Improvements

- User authentication and private search history
- Product wishlist and saved comparisons
- Price tracking and notifications
- Enhanced search filtering
- Request rate limiting
- Durable background job processing
- Additional frontend and end-to-end tests

## Project Background

DealLens is an existing personal MERN project that was extended and
refined for the Frigga Cloud technical assessment.

The assessment version includes improvements to architecture,
validation, error handling, automated testing, frontend layout and
development documentation.

Original project:

https://github.com/whorajtripathi/DealLens

## Author

Raj Tripathi

GitHub: https://github.com/whorajtripathi