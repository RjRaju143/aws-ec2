export const userDataScript = `#!/bin/bash
set -e

# Update and install packages
sudo apt update

# Install Node.js, npm, Nginx and other dependencies
DEBIAN_FRONTEND=noninteractive apt install -y nodejs npm nginx libfuse2 jq wget net-tools curl git unzip zip graphviz

# Change ownership of /opt
sudo chown ubuntu:ubuntu -R /opt

# Download and install Amazon Q
sudo -u ubuntu curl --proto '=https' --tlsv1.2 -sSf https://desktop-release.q.us-east-1.amazonaws.com/latest/amazon-q.deb -o /opt/amazon-q.deb
sudo apt install -y /opt/amazon-q.deb

# Install AWS CLI v2
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "/opt/awscliv2.zip"
unzip /opt/awscliv2.zip -d /opt/
/opt/aws/install

# Snap installs
sudo -u ubuntu bash -c 'sudo snap install astral-uv --classic'
sudo -u ubuntu bash -c 'sudo snap install terraform --classic'
sudo -u ubuntu bash -c 'sudo snap install kubectl --classic'
sudo -u ubuntu bash -c 'sudo snap install helm --classic'

# Install k9s
sudo -u ubuntu bash -c "curl -sS https://webi.sh/k9s | sh"

`;
