# 🚀 Microservices Deployment on Kubernetes (MERN Stack)

![Kubernetes](https://img.shields.io/badge/Kubernetes-✔️-blue)
![Docker](https://img.shields.io/badge/Docker-Running-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Connected-green)
![Status](https://img.shields.io/badge/Status-Deployment%20Successful-brightgreen)

This project demonstrates a **Microservices-based MERN Application** deployed on **Kubernetes (K8s)** using separate backend services, frontend UI, MongoDB storage, and Ingress routing.

The application consists of:
- 🟦 **Frontend (React)**
- 🟧 **Hello Microservice (Node.js)**
- 🟨 **Profile Microservice (Node.js)**
- 🟩 **MongoDB Database**
- ⚙️ **Ingress Controller (Router)**

---

## 📁 Folder Structure

SampleMERNwithMicroservices/
├── backend/
│ ├── helloService/
│ │ ├── Dockerfile
│ │ ├── index.js
│ │ └── package.json
│ └── profileService/
├── frontend/
├── k8s/
│ ├── frontend.yaml
│ ├── hello-service.yaml
│ ├── profile-service.yaml
│ ├── mongo.yaml
│ └── ingress.yaml
└── docker-compose.yml


---

## 🐳 Docker Images

| Service | Docker Image |
|--------|--------------|
| Frontend | `unpredictableprashant/frontend` |
| Hello Service | `unpredictableprashant/hello-service` |
| Profile Service | `unpredictableprashant/profile-service` |
| MongoDB | Official Image |

To rebuild and push any service:

```sh
docker build -t unpredictableprashant/hello-service .
docker push unpredictableprashant/hello-service

☸️ Kubernetes Deployment Commands

Apply all manifests:

kubectl apply -f k8s/

Check running services:

kubectl get pods
kubectl get svc
kubectl get deployments

Restart deployment (when image updates):

kubectl rollout restart deploy/hello-service

🔥 Testing Inside Cluster

To verify API response:

kubectl exec -it deploy/frontend -- wget -qO- http://hello-service:5002/api/hello

Expected Response:

{ "message": "Hello from Hello Service 🎉" }

🌐 Accessing the Application

Once Ingress is configured:
URL	Purpose
http://localhost	Frontend
http://localhost/api/hello	Hello Service
http://localhost/api/profile	Profile Service
http://localhost/health	Health Check
🛠 Tech Stack
Component	Technology
Frontend	React
Backend	Node.js + Express
Database	MongoDB
Containerization	Docker
Orchestration	Kubernetes
Networking	Ingress + ClusterIP
📌 Status

✔️ All services deployed successfully
✔️ MongoDB connected
✔️ API routing working inside cluster
⚠️ Continue monitoring logs before production.
🧑‍💻 Author

Priyanshu Gupta
