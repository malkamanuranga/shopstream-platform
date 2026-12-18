variable "aws_region" {
  description = "AWS region to deploy into"
  type        = string
  default     = "ap-south-1"
}

variable "vpc_cidr" {
  description = "CIDR block for the VPC"
  type        = string
  default     = "10.0.0.0/16"
}

variable "services" {
  description = "Microservices that each get an ECR repository"
  type        = list(string)
  default = [
    "api-gateway",
    "auth-service",
    "user-service",
    "product-service",
    "cart-service",
    "order-service",
    "payment-service",
    "inventory-service",
    "notification-service",
    "analytics-service"
  ]
}

variable "cluster_name" {
  description = "Name of the EKS cluster"
  type        = string
  default     = "shopstream-eks"
}

variable "kubernetes_version" {
  description = "Kubernetes version for EKS (check the AWS supported versions before apply)"
  type        = string
  default     = "1.31"
}

variable "node_instance_type" {
  description = "EC2 instance type for worker nodes"
  type        = string
  default     = "t3.small"
}
