#!/bin/bash
# Installs Docker and Jenkins on the Ubuntu 24.04 EC2 instance
set -e

sudo apt-get update -y
sudo apt-get install -y ca-certificates curl gnupg fontconfig openjdk-21-jre

# Docker (official repo)
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor --yes -o /etc/apt/keyrings/docker.gpg
echo "deb [arch=amd64 signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Jenkins LTS repo
sudo curl -fsSL -o /etc/apt/keyrings/jenkins-keyring.asc https://pkg.jenkins.io/debian-stable/jenkins.io-2026.key
echo "deb [signed-by=/etc/apt/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/" | sudo tee /etc/apt/sources.list.d/jenkins.list > /dev/null

sudo apt-get update -y
sudo apt-get install -y docker-ce docker-ce-cli containerd.io jenkins

# node is needed on the agent for npm ci / npm test
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# let jenkins and ubuntu user run docker without sudo
sudo usermod -aG docker jenkins
sudo usermod -aG docker ubuntu

sudo systemctl enable --now docker
sudo systemctl enable jenkins
sudo systemctl restart jenkins
