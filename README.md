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