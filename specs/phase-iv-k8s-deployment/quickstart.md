# Quickstart: Phase IV: Local Kubernetes Deployment of the Todo Chatbot

## Prerequisites

- Docker Desktop
- Minikube
- kubectl
- Gordon (Docker AI)
- kubectl-ai
- kagent

## 1. Start Minikube

```bash
minikube start
```

## 2. Containerize the application

Use Gordon (Docker AI) to containerize the frontend and backend applications.

```bash
docker ai -f Dockerfile.frontend -t todo-chatbot-frontend .
docker ai -f Dockerfile.backend -t todo-chatbot-backend .
```

## 3. Generate Helm Chart

Use kubectl-ai or kagent to generate a Helm chart for the application.

```bash
kubectl-ai helm-chart --name todo-chatbot --image todo-chatbot-frontend --image todo-chatbot-backend --replicas 2 > helm-chart.yaml
```

## 4. Deploy to Minikube

Deploy the application using the generated Helm chart.

```bash
kubectl apply -f helm-chart.yaml
```

## 5. Verify the deployment

Use kagent to verify the health of the deployment.

```bash
kagent analyze
```

You should now be able to access the application through the service URL provided by Minikube.
