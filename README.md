# DealLens — AI-Powered Product Deal Finder

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![Tests](https://img.shields.io/badge/Tests-23%20Passed-brightgreen)
![Build](https://img.shields.io/badge/Build-Passing-brightgreen)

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
- Loading and error states

## 3. Technologies Used

| Category | Technology |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Artificial Intelligence | Google Gemini |
| Product Search | SerpAPI |
| Image Storage | Cloudinary |
| API Client | Axios |
| Testing | Node.js Test Runner, Supertest |
| Version Control | Git, GitHub |
| Development Environment | Visual Studio Code |
| AI Development Tool | Code0 / CodeZero |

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

- **Middleware:** Handles image uploads and application errors.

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

Code0 extension:

https://marketplace.visualstudio.com/items?itemName=frigga.code0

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

Verified on 20 December 2026.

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

Dependency audit results reflect the installed packages at the time
of verification and do not guarantee complete application security.

## 11. Validation and Error Handling

DealLens implements the following safeguards:

- Required input validation
- Image MIME-type validation
- Maximum image size of 5 MB
- Maximum product description length of 1,000 characters
- Invalid JSON handling
- MongoDB ObjectId validation
- Missing search record handling
- CORS origin restrictions
- Environment variable validation
- Database connection verification
- External API failure handling
- API timeout and cancellation handling
- Safe external URL validation

The ranking workflow selects from available product listings,
preserving source product prices and listing URLs.

## 12. Known Limitations

- Product discovery depends on external API availability and quotas.
- Product identification and AI rankings may not always be accurate.
- Product prices and availability may change after retrieval.
- Search history is currently shared without individual user
  authentication.
- Authentication, user-specific access control and rate limiting
  are required before unrestricted public multi-user deployment.
- Background search processing is not backed by a durable job queue.
- Searches may be interrupted by server restarts or prolonged
  database outages.

The application is intended for controlled local demonstration.

## 13. Future Improvements

- User authentication and private search history
- Product wishlists
- Price tracking and alerts
- Advanced product filtering
- Request rate limiting
- Durable background job processing
- Additional frontend and end-to-end testing

## 14. Repository and Demonstration

GitHub Repository:

https://github.com/whorajtripathi/DealLens-Frigga-Assessment

Application screenshots are available in the Screenshots section
of this README and in the `docs/screenshots` directory.