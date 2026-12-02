# Bookinfo Serverless (Multi-Service Architecture)

A serverless implementation of the classic Bookinfo application, built using **Node.js**, **AWS Lambda**, **Amazon API Gateway**, and **Serverless Framework Compose**.

This project demonstrates service-to-service communication between independent serverless microservices. The `Product` service acts as an aggregator, fetching data from `Details`, `Reviews`, and `Ratings` concurrently and rendering a styled HTML page.

## 🏗️ Architecture


<img src="./images/serverless.png" alt="Serverless Architecture Diagram" width="60%">

The application consists of four independent Serverless services:

1. **Product:** The frontend/BFF (Backend for Frontend). Invokes the other three APIs concurrently and renders the HTML page.
2. **Details:** Returns book metadata (Title, Author, ISBN, etc.).
3. **Ratings:** Returns numerical ratings for each reviewer.
4. **Reviews:** Exposes three endpoints (`/review-v1`, `/review-v2`, `/review-v3`) to demonstrate versioning and UI differences (no stars, black stars, red stars).

All services are wired together using **Serverless Compose**, which automatically passes the downstream API URLs to the Product service via environment variables during deployment.

## 📁 Project Structure

```text
bookinfo-serverless/
├── serverless-compose.yml    # Orchestrates deployment for all services
├── product/                  # Frontend Aggregator Service
│   ├── serverless.yml
│   ├── handler.js
│   └── page.js               # HTML/CSS templates
├── details/                  # Details Microservice
│   ├── serverless.yml
│   └── handler.js
├── reviews/                  # Reviews Microservice (V1, V2, V3)
│   ├── serverless.yml
│   └── handler.js
└── ratings/                  # Ratings Microservice
    ├── serverless.yml
    └── handler.js


## 🚀 Prerequisites

- Node.js (v24.x recommended)
- AWS CLI configured with an IAM profile that has deployment permissions
- Serverless Framework (v4.3.1+)

## 🛠️ Deployment

Because this project uses Serverless Compose, you must run deploy commands from the **root directory**. Compose will automatically deploy the backend services first, capture their API URLs, and inject them into the Product service.

```bash
# Deploy all services simultaneously
serverless deploy --stage dev --aws-profile <your-aws-profile>
```

## 🧪 Testing the Application

After deployment, the terminal will output the base URL for the Product service. Open your browser and navigate to:

```
https://<your-product-api-id>.execute-api.<region>.amazonaws.com/product
```

### Product Page

![Product Page](./images/product.png)

### Testing Review Versions

You can change the review version by appending a query parameter to the URL:

- `?version=v1` – Reviews without stars
- `?version=v2` – Reviews with black stars
- `?version=v3` – Reviews with red stars
- `?version=random` – Randomly selects a version on each refresh

### Testing Individual Services

You can test the backend microservices directly using `curl`:

```bash
curl https://<details-api-id>.execute-api.<region>.amazonaws.com/detail
curl https://<ratings-api-id>.execute-api.<region>.amazonaws.com/ratings
curl https://<reviews-api-id>.execute-api.<region>.amazonaws.com/review-v2
```

## 🧹 Cleanup

To avoid incurring AWS charges, you can tear down the entire architecture with a single command from the root directory:

```bash
serverless remove --stage dev --aws-profile <your-aws-profile>
```

---
