terraform {
  required_version = ">= 1.6.0"
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
}

provider "aws" {
  region = "ap-southeast-2"
}

# Minimal scaffolding — extend with VPC, EKS, RDS modules
output "hello" {
  value = "TrustRail AU terraform scaffold"
}
