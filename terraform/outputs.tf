output "vpc_id" {
  description = "ID of the VPC"
  value       = aws_vpc.main.id
}

output "public_subnet_ids" {
  description = "IDs of the public subnets"
  value       = aws_subnet.public[*].id
}

output "ecr_repository_urls" {
  description = "ECR repository URL for each service"
  value       = { for name, repo in aws_ecr_repository.services : name => repo.repository_url }
}
