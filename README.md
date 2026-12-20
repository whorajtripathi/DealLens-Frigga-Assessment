
# DealLens — AI-Powered Product Deal Finder

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![Tests](https://img.shields.io/badge/Tests-23%20Passed-brightgreen)
![Build](https://img.shields.io/badge/Build-Passing-brightgreen)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Website-blue)](https://deallenssss.vercel.app/)

**[Live Application](https://deallenssss.vercel.app/)** | **[GitHub Repository](https://github.com/whorajtripathi/DealLens-Frigga-Assessment)** | **[Backend Health Check](https://deallenssss-backend.onrender.com/api/health)**

> The application uses a free-tier backend, so the first request after inactivity may take longer. Please use non-sensitive product images and descriptions when exploring the shared demonstration environment.

---

## 1. Project Description

DealLens is a full-stack MERN application that helps users discover,
compare and evaluate online product listings using an uploaded
image or a textual product description.

It uses artificial intelligence to identify product characteristics,
retrieve relevant listings and rank available deals based on product
relevance, pricing, ratings and available delivery information.

The application provides a centralized interface for product discovery
and comparison, reducing the effort required to manually search
multiple online shopping platforms.

### Problem Statement

Users often spend considerable time searching different e-commerce
platforms, comparing prices, checking ratings and evaluating product
alternatives.

DealLens addresses this problem by combining intelligent product
identification, automated product discovery and structured deal
comparison within a single application.

---

## 2. Features and Functionality

### Product Discovery

- Image-based product search
- Text-based product search
- Combined image and text input
- AI-assisted product identification
- Product discovery across online retailers

### Intelligent Ranking

- AI-assisted ranking of relevant listings
- Evaluation based on price, ratings and relevance
- Ranking explanations for recommended products
- Safe external product listing links

### Product Comparison

- Side-by-side comparison of available deals
- Price, retailer, rating and delivery comparison
- Dynamic comparison table
- Highlighted top-ranked recommendation

### Search History

- Persistent search records using MongoDB
- Search status tracking
- Access to previous search results

### Application Experience

- Responsive user interface
- Image preview and drag-and-drop support
- Input validation and error handling
- Asynchronous search processing
- Loading, empty and error states
- Automatic search status updates

---

## 3. Technologies Used

| Category | Technology |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Artificial Intelligence | Google Gemini |
| Product Search | SerpAPI |
| Image Storage | Cloudinary |
| API Client | Axios |
| Routing | React Router |
| File Uploads | Multer |
| Rate Limiting | express-rate-limit |
| Testing | Node.js Test Runner, Supertest |
| Code Quality | ESLint |
| Version Control | Git, GitHub |
| Development Environment | Visual Studio Code |
| AI Development Tool | Code0 / CodeZero |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |

---

## 4. Application Architecture

DealLens follows a layered architecture that separates presentation,
request handling, business logic, external services and data storage.

```mermaid
flowchart TD
    A[React Frontend] --> B[Express REST API]
    B --> C[Routes and Middleware]
    C --> D[Controllers]

    D --> E[(MongoDB)]
    D --> F[Cloudinary]

    D --> G[Search Workflow]
    G --> H[Gemini Product Analysis]
    H --> I[SerpAPI Product Discovery]
    I --> J[Gemini Deal Ranking]
    J --> E

    A -->|Poll Search Status| B
```

### Architecture Components

- **Frontend:** Manages user interaction, navigation and application
  presentation.

- **Routes:** Define REST API endpoints.

- **Controllers:** Process requests, validate input and return responses.

- **Services:** Handle integrations with Gemini, SerpAPI and Cloudinary.

- **Search Workflow:** Coordinates product identification, discovery
  and ranking.

- **Models:** Define MongoDB document schemas.

- **Middleware:** Handles image uploads, request restrictions and
  application errors.

### Project Structure

```text
DealLens-Frigga-Assessment/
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
├── .gitignore
└── README.md
```

### Application Workflow

1. The user uploads a product image or enters a description.
2. The frontend validates the input and submits the search request.
3. The backend validates the request and uploads the image if required.
4. A search record is created in MongoDB.
5. Gemini analyzes the product and generates a search query.
6. SerpAPI retrieves relevant product listings.
7. Gemini ranks the available listings.
8. The backend stores the ranked results in MongoDB.
9. The frontend retrieves the completed search results.
10. The user can compare listings and revisit previous searches.

### Search Lifecycle

```text
Processing → Analyzed → Completed
     |
     └── Failure during any processing stage → Failed
```

### REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Server information |
| GET | `/api/health` | Application and database health |
| POST | `/api/search` | Create a product search |
| GET | `/api/search/history` | Retrieve recent searches |
| GET | `/api/search/:id` | Retrieve search status and results |

---

## 5. Setup and Installation

### Prerequisites

Ensure the following are available:

- Node.js 24
- npm
- Git
- MongoDB or MongoDB Atlas
- Google Gemini API key
- SerpAPI key
- Cloudinary account

The application was tested using Node.js v24.12.0.

### Clone the Repository

```bash
git clone https://github.com/whorajtripathi/DealLens-Frigga-Assessment.git

cd DealLens-Frigga-Assessment
```

### Backend Installation

```bash
cd server
npm ci
```

Create a `.env` file using `server/.env.example` as a reference.

Use a dedicated MongoDB database for storing application search records.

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

### Frontend Installation

Open a separate terminal from the project root.

```bash
cd client
npm ci
```

Create a `.env` file using `client/.env.example` as a reference.

```env
VITE_API_URL=http://localhost:5000/api
```

Actual API keys and database credentials must not be committed to
version control.

Environment variable example files are provided for configuration
reference without exposing secret credentials.

---

## 6. Running the Application

### Start the Backend

```bash
cd server
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### Start the Frontend

In a separate terminal from the project root:

```bash
cd client
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Open the frontend URL in a browser to access DealLens.

### Production Build

```bash
cd client
npm run build
```

For separate frontend and backend deployments, configure
`VITE_API_URL` with the backend API URL before building the frontend
and configure the permitted frontend origin on the backend.

### Live Application

The deployed application can also be accessed directly without
installing dependencies or configuring API keys locally.

**Live Application:** https://deallenssss.vercel.app/

---

## 7. Application Screenshots

### Image-Based Product Search

![Image Search](docs/screenshots/home.png)

### Text-Based Product Search

![Text Search](docs/screenshots/text-search.png)

### Ranked Product Results

![Product Results](docs/screenshots/results.png)

### Product Comparison

![Product Comparison](docs/screenshots/comparison.png)

### Search History

![Search History](docs/screenshots/history.png)

---

## 8. AI Development Experience

Code0, the VS Code extension by Frigga Labs, was used as an
AI-assisted development tool during the DealLens development process.

It assisted with application understanding, backend review, test
coverage analysis, frontend maintainability and security configuration
review.

The development approach involved reviewing AI-generated suggestions,
independently inspecting the relevant source code and verifying
recommendations through practical testing.

Not every AI-generated recommendation was accepted automatically.
Suggestions were evaluated for correctness, relevance and their
impact on application maintainability.

This approach helped identify useful development improvements while
maintaining independent understanding of the implementation.

### AI-Assisted Development Workflow

```mermaid
flowchart TD
    A[Identify Development Task] --> B[Consult Code0]
    B --> C[Review AI Suggestions]
    C --> D[Inspect Source Code Independently]
    D --> E{Suggestion Valid?}
    E -->|Yes| F[Implement Improvement]
    E -->|No| G[Retain or Revise Existing Logic]
    F --> H[Execute Tests]
    G --> H
    H --> I[Verify Outcome]
```

**Code0 Extension:**

https://marketplace.visualstudio.com/items?itemName=frigga.code0

---

## 9. Specific Tasks Performed Using Code0

### Task 1 — Application Understanding

**How Code0 helped:**

Assisted in understanding the application structure, component
responsibilities, API flow and external service integrations.

**Independent verification:**

Reviewed the relevant source files and traced the complete workflow
from product submission to result presentation.

**Outcome:**

Established a clear understanding of application architecture
and development priorities.

### Task 2 — Backend Architecture and API Review

**How Code0 helped:**

Reviewed backend controllers, request validation, database
operations and error-handling mechanisms.

**Independent verification:**

Executed API requests manually and verified the availability of
Mongoose's ObjectId validation method in the installed version.

**Outcome:**

Verified API behavior, retained correct validation logic and
identified opportunities for maintainable backend development.

### Task 3 — Automated Testing and Coverage Analysis

**How Code0 helped:**

Reviewed automated tests and identified additional test scenarios,
including combined image and text input and database-related
failure handling.

**Independent verification:**

Reviewed mocked dependencies, implemented additional test scenarios
and executed the backend test suite.

**Outcome:**

Established a suite of 23 passing automated tests covering API
behavior and search workflow scenarios.

### Task 4 — Frontend Technical Review

**How Code0 helped:**

Reviewed React components, API integration, polling cleanup,
input validation, accessibility and maintainability.

**Independent verification:**

Compared the generated findings with the current source code,
reviewed URL validation and status handling, and executed ESLint
and production build commands.

**Outcome:**

Identified maintainability improvements and verified successful
frontend linting and production compilation.

### Task 5 — Security and Configuration Review

**How Code0 helped:**

Reviewed environment variable handling, CORS configuration,
file upload restrictions, API request timeouts, database operations
and search history accessibility.

**Independent verification:**

Inspected application configuration, verified required environment
variable validation, checked Git tracking of environment files
and executed dependency audits.

**Outcome:**

Verified key configuration safeguards and identified limitations
requiring attention before unrestricted public deployment.

---

## 10. Testing and Validation

The backend uses the Node.js built-in test runner and Supertest
to verify REST API behavior and application workflows.

Mocked dependencies are used to isolate external services during
automated testing.

### Backend Test Execution

```bash
cd server
npm test
```

### Test Scenarios

- Successful text-based search
- Successful image-based search
- Combined image and text search
- Invalid JSON requests
- Empty search input
- Invalid description type
- Oversized descriptions
- Invalid image file type
- Oversized image uploads
- Image upload failure
- Invalid search ID
- Missing search record
- Search history retrieval
- Database health check
- CORS restrictions
- Successful search processing
- External service failures
- Empty product search results
- Recoverable database failures

### Frontend Verification

```bash
cd client
npm run lint
npm run build
```

### Dependency Audit

Execute in both the frontend and backend directories:

```bash
npm audit
```

### Final Test Results

The following results were recorded during local verification
on 20 December 2026, before the cloud deployment changes.

| Verification | Result |
|---|---|
| Total automated backend tests | 23 |
| Tests passed | 23 |
| Tests failed | 0 |
| Pass rate | 100% |
| Backend test execution | Approximately 797 ms |
| Frontend ESLint | Passed |
| Frontend production build | Passed |
| Backend dependency audit | 0 vulnerabilities reported |
| Frontend dependency audit | 0 vulnerabilities reported |

### Automated Test Summary

```text
Total Tests : 23
Passed      : 23
Failed      : 0
Skipped     : 0
Pass Rate   : 100%
```

Dependency audit results reflect the installed packages at the time
of verification and do not guarantee complete application security.

---

## 11. Validation and Error Handling

DealLens implements the following safeguards:

- Required input validation
- Image MIME-type validation
- Maximum image size of 5 MB
- Maximum product description length of 1,000 characters
- Invalid JSON handling
- MongoDB ObjectId validation
- Missing search record handling
- Centralized backend error handling
- CORS origin restrictions
- Environment variable validation
- Database connection verification
- External API failure handling
- API timeout and cancellation handling
- Safe external URL validation
- Production-only search creation rate limiting

The ranking workflow selects from available product listings,
preserving source product prices and listing URLs instead of
allowing AI-generated listing data to replace actual search results.

### Environment and Deployment Safeguards

- Sensitive credentials are stored in environment variables.
- Environment files containing credentials are excluded from Git.
- Required backend environment variables are validated during startup.
- The demonstration uses a separate MongoDB database.
- Production CORS configuration restricts permitted browser origins.
- A shared limit of 20 new search requests per hour helps control
  external API usage.

---

## 12. Known Limitations

- Product discovery depends on external API availability and quotas.
- Product identification and AI rankings may not always be accurate.
- Product prices and availability may change after retrieval.
- Some search results may contain incomplete rating or delivery information.
- The assessment demonstration uses shared search history without
  individual user authentication. Search descriptions and submitted
  image links may be accessible to other visitors.
- Personal or sensitive information should not be submitted to the
  public demonstration.
- The shared production rate limit may temporarily restrict search
  creation after 20 requests within an hour.
- The rate limiter uses in-memory storage and resets when the server
  restarts.
- The free Render instance may take longer to respond after inactivity.
- Background search processing is not backed by a durable job queue.
- Searches may be interrupted by server restarts or prolonged
  database outages.
- Authentication and user-specific authorization would be required
  for production multi-user use.

---

## 13. Future Improvements

- User authentication and private search history
- Product wishlists
- Price tracking and alerts
- Advanced product filtering
- Persistent and per-user rate limiting
- Durable background job processing
- Additional frontend and end-to-end testing
- Improved product matching and ranking accuracy
- Monitoring and application performance improvements

---

## 14. Deployment and Demonstration

DealLens is deployed on cloud hosting platforms, allowing users
to access the application without requiring local installation.

The React frontend is hosted on Vercel, the Node.js and Express
backend is hosted on Render, and MongoDB Atlas provides cloud-based
database storage.

### Deployment Links

| Component | Platform | Link |
|---|---|---|
| Frontend | Vercel | [Live Application](https://deallenssss.vercel.app/) |
| Backend | Render | [Backend API](https://deallenssss-backend.onrender.com/) |
| Health Check | Render | [API Health Check](https://deallenssss-backend.onrender.com/api/health) |
| Database | MongoDB Atlas | Separate assessment database |
| Source Code | GitHub | [GitHub Repository](https://github.com/whorajtripathi/DealLens-Frigga-Assessment) |

### Cloud Deployment Architecture

```mermaid
flowchart TD
    U[User Browser] --> V[React Frontend - Vercel]

    V -->|HTTPS REST API| R[Node.js and Express - Render]

    R --> M[(MongoDB Atlas)]
    R --> G[Google Gemini API]
    R --> S[SerpAPI]
    R --> C[Cloudinary]

    R -->|JSON Response| V
    V -->|Display Results| U
```

### Production Configuration

| Setting | Value |
|---|---|
| Frontend Hosting | Vercel |
| Frontend Root Directory | `client` |
| Frontend Build Command | `npm run build` |
| Frontend Output Directory | `dist` |
| Backend Hosting | Render |
| Backend Root Directory | `server` |
| Backend Build Command | `npm ci` |
| Backend Start Command | `node index.js` |
| Database Hosting | MongoDB Atlas |
| Backend Environment | `production` |

### Frontend Environment Configuration

```env
VITE_API_URL=https://deallenssss-backend.onrender.com/api
```

### Backend Environment Configuration

In addition to the required database and external service credentials,
the following production configuration is used:

```env
NODE_ENV=production

ALLOWED_ORIGINS=http://localhost:5173,https://deallenssss.vercel.app
```

Database credentials and external service API keys are configured
privately on the backend hosting platform, not in the frontend build
or public GitHub repository.

### Backend Health Check

The backend provides a dedicated health check endpoint to report
application and database connectivity.

https://deallenssss-backend.onrender.com/api/health

Expected response when the backend is running and connected
to MongoDB:

```json
{
  "status": "ok",
  "message": "DealLens server health check",
  "database": "connected"
}
```

### Demonstration Instructions

1. Open the live application:
   https://deallenssss.vercel.app/

2. Upload a non-sensitive product image or enter a product description.

3. Click **Find Best Deals** to start the search.

4. Wait for the AI-assisted product identification and discovery process.

5. Explore the ranked results, product prices, ratings and ranking
   explanations.

6. Select **Compare All** when at least two listings are available
   to view a side-by-side comparison.

7. Open **Search History** to revisit recent demonstration searches
   stored in MongoDB.

### Hosting Note

The application is hosted using a free-tier Render backend.
The first request after inactivity may take longer while the
backend starts.

If an initial request times out, allow the backend to start,
check the health endpoint and retry the search.

---

## Project Links

- **Live Application:** https://deallenssss.vercel.app/
- **Backend API:** https://deallenssss-backend.onrender.com/
- **GitHub Repository:** https://github.com/whorajtripathi/DealLens-Frigga-Assessment
- **Backend Health Check:** https://deallenssss-backend.onrender.com/api/health

---

**DealLens — Intelligent Product Discovery and Deal Comparison**

Software Developer Intern Technical Assessment | Frigga Cloud
