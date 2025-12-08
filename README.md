# 🚀 Kubernetes-Based Microservices Deployment (MERN Stack)

![Status](https://img.shields.io/badge/Project_Status-Completed-brightgreen)
![Kubernetes](https://img.shields.io/badge/Deployed%20On-Kubernetes-blue)
![Docker](https://img.shields.io/badge/Using-Docker💙-blue)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-green)
![CI/CD](https://img.shields.io/badge/Deployment-Manual-orange)

---

## 📌 Project Overview

This project demonstrates a **Microservices-based architecture** using:

- **Kubernetes for orchestration**
- **Docker for containerization**
- **Ingress for routing**
- **MongoDB** as the database
- **Node.js Express services** as backend microservices
- **React frontend**

Each service runs independently and communicates inside the Kubernetes cluster using **ClusterIP services**.

---

## 🛠️ Architecture Diagram

```
graph TD;
A[React Frontend] -->|Ingress| B[API Gateway / Kubernetes Ingress];
B -->|/api/hello| C[Hello Service];
B -->|/api/profile| D[Profile Service];
C --> E[(MongoDB)];
D --> E[(MongoDB)];

📁 Folder Structure

SampleMERNwithMicroservices/
│
├── backend/
│   |── helloService/
│       ├── Dockerfile
│       ├── index.js
│       ├── .env
│       └── package.json
│   
│
├── frontend/
│   |── Dockerfile
│       ├── index.js
│       ├── .env
│       └── package.json
│   
└── k8s/
    ├── frontend.yaml
    ├── hello-service.yaml
    ├── profile-service.yaml
    ├── mongo.yaml
    └── ingress.yaml

🐳 Docker Images Used
Service	Image
Hello Service	unpredictableprashant/hello-service
Profile Service	unpredictableprashant/profile-service
Frontend	unpredictableprashant/frontend-microservice
MongoDB	Official image

To build & push image:

docker build -t unpredictableprashant/hello-service .
docker push unpredictableprashant/hello-service
```
☸️ Kubernetes Deployment Steps
▶️ Apply all YAMLs

kubectl apply -f k8s/

▶️ Check pod status

kubectl get pods

(<img src="https://raw.githubusercontent.com/priyannshu7497/Orchestration-and-Scaling/main/screenshot/17.png" width="600">)

▶️ Check services

(<img src="https://raw.githubusercontent.com/priyannshu7497/Orchestration-and-Scaling/main/screenshot/17.png" width="600">)

kubectl get svc

▶️ Check ingress

(<img src="https://raw.githubusercontent.com/priyannshu7497/Orchestration-and-Scaling/main/screenshot/24.png" width="600">)

kubectl get ingress

▶️ Restart a particular service if needed

kubectl rollout restart deploy/hello-service

🔍 Testing Inside Cluster
Check Hello Service API:

kubectl exec -it deploy/frontend -- wget -qO- http://hello-service:5002/api/hello

Expected Output:

{
  "message": "Hello from Hello Service 🎉"
}

🌐 Access App via Ingress
URL	Purpose
http://localhost	Frontend
http://localhost/api/hello	Hello Service
http://localhost/api/profile	Profile Service
http://localhost/health	Ingress Health Endpoint
📸 Screenshots

    screenshots/ and add images.

Screenshot	Preview Reference

(<img src="https://raw.githubusercontent.com/priyannshu7497/Orchestration-and-Scaling/main/screenshot/26.png" width="600">)

Pods Running	screenshots/pods.png

(<img src="https://raw.githubusercontent.com/priyannshu7497/Orchestration-and-Scaling/main/screenshot/25.png" width="600">)

Services	screenshots/services.png

(<img src="https://raw.githubusercontent.com/priyannshu7497/Orchestration-and-Scaling/main/screenshot/22.png" width="600">)

Ingress Output	screenshots/ingress.png

(<img src="https://raw.githubusercontent.com/priyannshu7497/Orchestration-and-Scaling/main/screenshot/24.png" width="600">)

Frontend UI	screenshots/frontendUI.png

(<img src="https://raw.githubusercontent.com/priyannshu7497/Orchestration-and-Scaling/main/screenshot/21.png" width="600">)

API Output	screenshots/api_response.png

(<img src="https://raw.githubusercontent.com/priyannshu7497/Orchestration-and-Scaling/main/screenshot/26.png" width="600">)

🖼 Example Screenshot Embedding:

![Pods Running]

(<img src="https://raw.githubusercontent.com/priyannshu7497/Orchestration-and-Scaling/main/screenshot/25.png" width="600">)

🔧 Tech Stack
Category	Tools & Tech
Frontend	React, Axios
Backend	Node.js, Express
Database	MongoDB
Containerization	Docker
Orchestration	Kubernetes
Networking	Ingress Controller
OS Used	Docker Desktop Kubernetes
🧪 Health Check Endpoints
Service	Endpoint
Hello Service	/health
Profile Service	/health
Frontend	/

Example:

kubectl exec -it deploy/hello-service -- wget -qO- http://localhost:5002/health

🐞 Common Fixes
Issue	Fix
ImagePullBackOff	Run: docker push <image>
Pods can't communicate	Check Service name and port
404 even inside cluster	Verify API route inside index.js
👨‍💻 Author

📌 Priyanshu Gupta


🐙 GitHub: Add Profile URL
