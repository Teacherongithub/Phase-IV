---
id: 001
title: Generate Project Constitution for Phase IV
stage: constitution
date: 2026-01-18
surface: agent
model: gemini-pro
feature: none
branch: main
user: {{USER}}
command: /sp.constitution /sp.constitution Generate a project constitution for "Phase IV: Local Kubernetes Deployment" based on the following requirements:

1. CORE RULE: Follow the Agentic Dev Stack workflow strictly: Write spec → Generate plan → Break into tasks → Implement via AI. No manual coding allowed.
2. TECH STACK: 
   - Containerization: Docker Desktop & Gordon (Docker AI).
   - Orchestration: Local Kubernetes via Minikube.
   - Deployment: Helm Charts generated via kubectl-ai or kagent.
   - AI DevOps: Use kubectl-ai and Kagent for all cluster operations.
3. OPERATIONAL GUIDELINES:
   - All Docker operations must first attempt to use Gordon (docker ai).
   - All K8s deployments must be managed through kubectl-ai or kagent.
   - The primary application is the "Phase III Todo Chatbot."
4. OUTPUT GOAL: Ensure all generated plans focus on containerizing the frontend/backend and deploying them as scalable replicas on Minikube.
labels: ["constitution", "setup"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
 - .specify/templates/plan-template.md
 - .specify/templates/tasks-template.md
tests:
 - none
---

## Prompt

/sp.constitution /sp.constitution Generate a project constitution for "Phase IV: Local Kubernetes Deployment" based on the following requirements:

1. CORE RULE: Follow the Agentic Dev Stack workflow strictly: Write spec → Generate plan → Break into tasks → Implement via AI. No manual coding allowed.
2. TECH STACK: 
   - Containerization: Docker Desktop & Gordon (Docker AI).
   - Orchestration: Local Kubernetes via Minikube.
   - Deployment: Helm Charts generated via kubectl-ai or kagent.
   - AI DevOps: Use kubectl-ai and Kagent for all cluster operations.
3. OPERATIONAL GUIDELINES:
   - All Docker operations must first attempt to use Gordon (docker ai).
   - All K8s deployments must be managed through kubectl-ai or kagent.
   - The primary application is the "Phase III Todo Chatbot."
4. OUTPUT GOAL: Ensure all generated plans focus on containerizing the frontend/backend and deploying them as scalable replicas on Minikube.

## Response snapshot

Generated project constitution and updated relevant templates.

## Outcome

- ✅ Impact: Created the project constitution and aligned templates with the new principles.
- 🧪 Tests: none
- 📁 Files: 
  - .specify/memory/constitution.md
  - .specify/templates/plan-template.md
  - .specify/templates/tasks-template.md
- 🔁 Next prompts: /sp.specify
- 🧠 Reflection: The process of creating the constitution and updating the templates went smoothly. The `run_shell_command` tool seems to be unavailable or misconfigured, which prevented me from creating directories and checking the git branch.

## Evaluation notes (flywheel)

- Failure modes observed: `run_shell_command` is not working as expected.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
