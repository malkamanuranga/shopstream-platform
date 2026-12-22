# ShopStream Platform

A cloud-native e-commerce platform built from 10 microservices.

## Services
| Service | Purpose |
|---------|---------|
| api-gateway | Single entry point, routing |
| auth-service | Login and JWT tokens |
| user-service | User profiles |
| product-service | Product catalog |
| cart-service | Shopping cart |
| order-service | Order processing |
| payment-service | Payments |
| inventory-service | Stock tracking |
| notification-service | Email and webhook alerts |
| analytics-service | Usage metrics |

## Tech Stack
Node.js, Docker, Kubernetes, Jenkins, Prometheus, Grafana, Terraform, AWS

## Roadmap
- [x] Project setup
- [ ] Core services
- [ ] Dockerize all services
- [ ] CI/CD with Jenkins
- [ ] Kubernetes manifests
- [ ] Monitoring with Prometheus and Grafana
- [ ] AWS infrastructure with Terraform
## Design notes

- Each service keeps its data in memory, so it runs as a single replica. Persistent databases are on the roadmap.
- Jenkins builds images and pushes them to Docker Hub. Terraform provisions ECR repositories for the AWS deployment.
- Jenkins needs a Docker Hub credential with the ID dockerhub-creds.

## Design notes

- Each service keeps its data in memory, so it runs as a single replica. Persistent databases are on the roadmap.
- Jenkins builds images and pushes them to Docker Hub. Terraform provisions ECR repositories for the AWS deployment.
- Jenkins needs a Docker Hub credential with the ID dockerhub-creds.

## Deploying to AWS

Step-by-step instructions for creating and destroying the EKS cluster are in [docs/aws-deployment.md](docs/aws-deployment.md).
