# Deploying ShopStream to AWS (EKS)

Warning: an EKS cluster and its worker nodes cost money every hour they exist.
Create it for a demo, then destroy it straight afterwards.

## Prerequisites

- An AWS account with the AWS CLI configured (aws configure)
- Terraform 1.5 or newer, kubectl and Docker
- Use an IAM user or SSO role with limited permissions. Never commit access keys.

## 1. Check the Kubernetes version

    aws eks describe-cluster-versions --region ap-south-1

If your CLI does not support that command, check the supported versions in the EKS
documentation. Set `kubernetes_version` in `terraform/variables.tf` to a supported one.

## 2. Create the infrastructure

    cd terraform
    terraform init
    terraform plan
    terraform apply

Creating the cluster and nodes usually takes 10 to 15 minutes.

## 3. Connect kubectl

    aws eks update-kubeconfig --region ap-south-1 --name shopstream-eks
    kubectl get nodes

## 4. Container images

The Kubernetes manifests use the Docker Hub images `malkamanuranga/<service>:latest`,
which the Jenkins pipeline pushes. The Docker Hub repositories must be public so the
nodes can pull them.

To use ECR instead, push to the URLs shown by `terraform output ecr_repository_urls`
and change the `image` field in `k8s/`:

    aws ecr get-login-password --region ap-south-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.ap-south-1.amazonaws.com
    docker tag malkamanuranga/api-gateway:latest <account-id>.dkr.ecr.ap-south-1.amazonaws.com/shopstream/api-gateway:latest
    docker push <account-id>.dkr.ecr.ap-south-1.amazonaws.com/shopstream/api-gateway:latest

## 5. Deploy

    powershell -ExecutionPolicy Bypass -File scripts\deploy-k8s.ps1

Reach the gateway from your machine:

    kubectl -n shopstream port-forward svc/api-gateway 8080:8080

Then open http://localhost:8080/health.

## 6. Destroy

    cd terraform
    terraform destroy

Afterwards, check the EKS and EC2 consoles to confirm nothing is left running.

## Known limitations

- Worker nodes sit in public subnets to keep the demo simple. Production would use
  private subnets with a NAT gateway.
- Services keep data in memory, so each runs a single replica.
- Terraform state is stored locally. Teams should use an S3 backend with locking.
