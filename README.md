# Misconception Detector

This is a full-stack web application for educational use that helps detect and correct misconceptions in student answers. The application uses the Google Gemini API to analyze student responses and provide detailed feedback.

## Architecture

- **Backend:** Node.js with Express
- **Frontend:** React (built with Create React App)
- **API:** Google Gemini API

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [Docker](https://www.docker.com/)
- [Google Cloud SDK](https://cloud.google.com/sdk) (for deployment)

### Environment Variables

Create a `.env` file in the `backend` directory and add your Google Gemini API key:

```
GEMINI_API_KEY=your_api_key_here
```

### Running the Backend Locally

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm start
    ```
    The backend will be running at `http://localhost:3001`.

### Running the Frontend Locally

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm start
    ```
    The frontend will be running at `http://localhost:3000` and will connect to the backend at `http://localhost:3001`.

## Deployment

### Building the Docker Image

To build the Docker image for the application, run the following command from the root of the project:

```bash
docker build -t misconception-detector .
```

### Deploying to Cloud Run

To deploy the application to Google Cloud Run, use the following `gcloud` command. Make sure to replace `[PROJECT-ID]` with your Google Cloud project ID and `[REGION]` with your desired region.

```bash
gcloud run deploy misconception-detector \
  --image gcr.io/[PROJECT-ID]/misconception-detector \
  --platform managed \
  --region [REGION] \
  --allow-unauthenticated \
  --set-env-vars="GEMINI_API_KEY=your_api_key_here"
```

You will need to have the Docker image pushed to Google Container Registry (GCR) for this command to work. You can do this by tagging your image and pushing it:

```bash
docker tag misconception-detector gcr.io/[PROJECT-ID]/misconception-detector
docker push gcr.io/[PROJECT-ID]/misconception-detector
```
