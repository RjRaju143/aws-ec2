# EC2SandBox

## 📁 Project Structure

```
.
├── Pulumi.yaml                  # Pulumi project configuration
├── Pulumi.dev.yaml              # Pulumi stack-specific config
├── index.ts                     # Main Pulumi deployment entry point
├── run.sh                       # shell script

├── config/                      # Configuration helpers and constants
│   ├── index.ts
│   ├── provider.ts
│   └── userData.ts

├── module/                      # Modular infrastructure components
│   ├── ec2/                     # EC2-related resources
│   │   ├── ec2Instance.ts
│   │   └── index.ts
│   └── vpc/                     # VPC-related resources
│       ├── index.ts
│       ├── types.ts
│       └── vpc.ts

└── README.md                    # Project documentation
````

---

## ⚙️ Setup

### 1. Install Dependencies

```bash
yarn install
````

### 2. Deploy the Infrastructure

```bash
pulumi up
```

### or

```bash
chmod +x run.sh
./run.sh
```

---

## 🧹 Clean Up

To destroy the infrastructure:

```bash
pulumi destroy
```

