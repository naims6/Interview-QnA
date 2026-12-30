import type { RoadmapTrack } from "./types";

export const devopsRoadmap: RoadmapTrack = {
  id: "devops",
  title: "DevOps",
  lastUpdated: "Dec 30, 2026",
  accent: "amber",
  levels: [
    {
      level: 1,
      slug: "linux-shell",
      title: "Linux & Shell",
      summary: "Navigate the Linux terminal, manage processes, and automate with Bash.",
      estimatedHours: 10,
    },
    {
      level: 2,
      slug: "networking-dns",
      title: "Networking & DNS",
      summary: "Understand IP addresses, DNS, TCP/IP, HTTPS, and reverse proxies.",
      estimatedHours: 10,
    },
    {
      level: 3,
      slug: "docker-containers",
      title: "Docker & Containers",
      summary: "Package applications reliably with Dockerfiles and Docker Compose.",
      estimatedHours: 10,
    },
    {
      level: 4,
      slug: "cicd-pipelines",
      title: "CI/CD Pipelines",
      summary: "Automate testing, container builds, and safe production rollouts.",
      estimatedHours: 10,
    },
    {
      level: 5,
      slug: "kubernetes",
      title: "Kubernetes",
      summary: "Run, scale, and heal containerized workloads across clusters.",
      estimatedHours: 16,
    },
    {
      level: 6,
      slug: "terraform-iac",
      title: "Terraform & IaC",
      summary: "Provision and version cloud infrastructure declaratively in code.",
      estimatedHours: 12,
    },
    {
      level: 7,
      slug: "observability-sre",
      title: "Observability & SRE",
      summary: "Monitor metrics, logs, and traces with clear SLOs and actionable alerts.",
      estimatedHours: 12,
    },
    {
      level: 8,
      slug: "cloud-security",
      title: "Cloud Security & IAM",
      summary: "Lock down permissions, rotate secrets, and scan containers for vulnerabilities.",
      estimatedHours: 10,
    },
  ],
  nodes: [
    {
      id: "do-linux",
      step: 1,
      level: 1,
      title: "Linux & Shell",
      subtitle: "Terminal, Processes & Bash",
      iconKey: "terminal",
      col: 0,
      row: 0,
      description:
        "Learn how Linux servers work, manage services, and automate tasks with Bash.",
      topics: [
        "What is Linux & Why Servers Run It",
        "Navigating Files & Directories",
        "Users, Groups & File Permissions",
        "Processes, Signals & Background Jobs",
        "Managing Services with systemd",
        "Debugging CPU, Memory & Disk Usage",
        "Searching & Filtering Text (grep, awk, sed)",
        "Writing Basic Bash Scripts",
        "Connecting Safely with SSH",
      ],
      topicDetails: [
        {
          title: "What is Linux & Why Servers Run It",
          subtopics: [
            "The kernel vs. Linux distributions (Ubuntu, Debian, Alpine)",
            "Filesystem layout (/etc, /var, /home, /usr)",
            "Terminal & shell basics",
          ],
        },
        {
          title: "Navigating Files & Directories",
          subtopics: [
            "ls, cd, pwd, cp, mv & rm",
            "Viewing & editing files (cat, less, nano, vim)",
            "Symbolic links & hard links",
          ],
        },
        {
          title: "Users, Groups & File Permissions",
          subtopics: [
            "Read, write & execute (rwx) bits",
            "Changing permissions with chmod & chown",
            "Using sudo safely",
          ],
        },
        {
          title: "Processes, Signals & Background Jobs",
          subtopics: [
            "Inspecting running processes (ps, top, htop)",
            "SIGTERM vs. SIGKILL",
            "Standard input, output, error & pipes",
          ],
        },
        {
          title: "Managing Services with systemd",
          subtopics: [
            "Starting, stopping & enabling services",
            "Writing a simple unit file",
            "Reading service logs with journalctl",
          ],
        },
        {
          title: "Debugging CPU, Memory & Disk Usage",
          subtopics: [
            "Checking free disk space (df, du)",
            "Checking RAM & swap (free -h)",
            "Finding what is slowing down a server",
          ],
        },
        {
          title: "Searching & Filtering Text (grep, awk, sed)",
          subtopics: [
            "Finding patterns in logs with grep",
            "Parsing JSON in the terminal with jq",
            "Chaining commands with pipes",
          ],
        },
        {
          title: "Writing Basic Bash Scripts",
          subtopics: [
            "Variables, loops & conditionals",
            "Failing fast with set -euo pipefail",
            "Scheduling tasks with cron",
          ],
        },
        {
          title: "Connecting Safely with SSH",
          subtopics: [
            "Public vs. private SSH keys",
            "Configuring ~/.ssh/config",
            "SSH port forwarding / tunneling",
          ],
        },
      ],
    },
    {
      id: "do-net",
      step: 2,
      level: 2,
      title: "Networking & DNS",
      subtitle: "TCP/IP, TLS & Nginx",
      iconKey: "network",
      col: 0,
      row: 1,
      description:
        "Understand how traffic travels across the internet from a browser to your server.",
      topics: [
        "How Data Travels Over the Internet",
        "IP Addresses, Subnets & NAT",
        "How DNS Translates Domains to IPs",
        "TCP, UDP & Ports Explained",
        "How HTTP & HTTPS (TLS) Work",
        "Reverse Proxies & Load Balancing (Nginx)",
        "Firewalls & Security Groups",
        "Debugging Network Issues",
      ],
      topicDetails: [
        {
          title: "How Data Travels Over the Internet",
          subtopics: [
            "Packets, routers & hops",
            "OSI & TCP/IP models in plain English",
            "Public vs. private networks",
          ],
        },
        {
          title: "IP Addresses, Subnets & NAT",
          subtopics: [
            "IPv4, CIDR notation (/24, /16) & IPv6",
            "Localhost (127.0.0.1) vs. 0.0.0.0",
            "How NAT lets private servers reach the internet",
          ],
        },
        {
          title: "How DNS Translates Domains to IPs",
          subtopics: [
            "A, AAAA, CNAME, MX & TXT records",
            "DNS caching & TTL",
            "Testing DNS with dig & nslookup",
          ],
        },
        {
          title: "TCP, UDP & Ports Explained",
          subtopics: [
            "Reliable TCP vs. fast UDP",
            "Common ports (80, 443, 22, 5432)",
            "Checking open ports with ss & lsof",
          ],
        },
        {
          title: "How HTTP & HTTPS (TLS) Work",
          subtopics: [
            "Request headers, methods & status codes",
            "TLS certificates & encryption handshake",
            "Free automatic HTTPS with Let's Encrypt",
          ],
        },
        {
          title: "Reverse Proxies & Load Balancing (Nginx)",
          subtopics: [
            "Forward proxy vs. reverse proxy",
            "Routing traffic to backend apps with Nginx / Caddy",
            "Health checks & load balancing algorithms",
          ],
        },
        {
          title: "Firewalls & Security Groups",
          subtopics: [
            "Inbound vs. outbound rules",
            "Allowing only necessary ports",
            "Cloud security groups vs. host firewalls (ufw)",
          ],
        },
        {
          title: "Debugging Network Issues",
          subtopics: [
            "Inspecting HTTP requests with curl -v",
            "Tracing routes with ping & traceroute",
            "Capturing packets with tcpdump",
          ],
        },
      ],
    },
    {
      id: "do-docker",
      step: 3,
      level: 3,
      title: "Docker & Containers",
      subtitle: "Images & Compose",
      iconKey: "docker",
      col: 0,
      row: 2,
      description:
        "Package applications and dependencies into portable, reproducible containers.",
      topics: [
        "What is a Container & How It Differs from a VM",
        "Images, Containers & Docker Hub",
        "Writing Clean Dockerfiles",
        "Multi-Stage Builds for Small Images",
        "Container Networking & Ports",
        "Volumes & Persisting Data",
        "Multi-Container Apps with Docker Compose",
        "Container Security Best Practices",
      ],
      topicDetails: [
        {
          title: "What is a Container & How It Differs from a VM",
          subtopics: [
            "Sharing the host OS kernel",
            "Linux namespaces & cgroups",
            "Why containers start in milliseconds",
          ],
        },
        {
          title: "Images, Containers & Docker Hub",
          subtopics: [
            "Pulling, running & stopping containers",
            "Image tags & digests",
            "Inspecting logs & running docker exec",
          ],
        },
        {
          title: "Writing Clean Dockerfiles",
          subtopics: [
            "FROM, WORKDIR, COPY, RUN & CMD",
            "Ordering instructions for layer caching",
            "Ignoring files with .dockerignore",
          ],
        },
        {
          title: "Multi-Stage Builds for Small Images",
          subtopics: [
            "Separating build tools from runtime",
            "Alpine & distroless base images",
            "Cutting image size by 80%+",
          ],
        },
        {
          title: "Container Networking & Ports",
          subtopics: [
            "Publishing ports (-p 8080:80)",
            "Bridge networks & container DNS names",
            "Host vs. bridge networking",
          ],
        },
        {
          title: "Volumes & Persisting Data",
          subtopics: [
            "Why container filesystems are ephemeral",
            "Named volumes vs. bind mounts",
            "Backing up volume data",
          ],
        },
        {
          title: "Multi-Container Apps with Docker Compose",
          subtopics: [
            "Defining services in docker-compose.yml",
            "Depends_on & healthchecks",
            "Managing local dev environments",
          ],
        },
        {
          title: "Container Security Best Practices",
          subtopics: [
            "Running as a non-root user",
            "Never baking secrets into images",
            "Setting CPU & memory limits",
          ],
        },
      ],
      qnaHref: "/devops/docker",
    },
    {
      id: "do-cicd",
      step: 4,
      level: 4,
      title: "CI/CD Pipelines",
      subtitle: "Automation & Rollouts",
      iconKey: "workflow",
      col: 0,
      row: 3,
      description:
        "Automate builds, tests, security scans, and zero-downtime deployments.",
      topics: [
        "What is CI/CD & Why Automate",
        "GitHub Actions Workflows & Triggers",
        "Speeding Up Pipelines with Caching",
        "Automated Tests & Quality Gates",
        "Publishing Images to a Container Registry",
        "Managing Secrets in CI",
        "Deployment Strategies (Rolling, Blue/Green, Canary)",
        "Fast Rollbacks When Things Break",
      ],
      topicDetails: [
        {
          title: "What is CI/CD & Why Automate",
          subtopics: [
            "Continuous Integration vs. Delivery vs. Deployment",
            "Catching bugs before they reach main",
            "Shipping smaller, safer changes",
          ],
        },
        {
          title: "GitHub Actions Workflows & Triggers",
          subtopics: [
            "Jobs, steps & runners",
            "Triggering on push, pull_request & schedule",
            "Matrix builds across versions",
          ],
        },
        {
          title: "Speeding Up Pipelines with Caching",
          subtopics: [
            "Caching npm, pip & Go dependencies",
            "Docker layer caching in CI",
            "Running independent jobs in parallel",
          ],
        },
        {
          title: "Automated Tests & Quality Gates",
          subtopics: [
            "Linting, typechecking & unit tests",
            "Branch protection rules",
            "Preventing broken merges",
          ],
        },
        {
          title: "Publishing Images to a Container Registry",
          subtopics: [
            "GHCR, Docker Hub & AWS ECR",
            "Tagging with git SHA & semver",
            "Artifact signing & provenance",
          ],
        },
        {
          title: "Managing Secrets in CI",
          subtopics: [
            "Encrypted repository & environment secrets",
            "Passwordless cloud auth with OIDC",
            "Manual approval gates for production",
          ],
        },
        {
          title: "Deployment Strategies (Rolling, Blue/Green, Canary)",
          subtopics: [
            "Rolling updates one instance at a time",
            "Blue/green instant traffic switching",
            "Canary rollouts for 5% of users first",
          ],
        },
        {
          title: "Fast Rollbacks When Things Break",
          subtopics: [
            "Automated health check rollbacks",
            "Re-deploying the previous image tag",
            "Keeping database migrations backward-compatible",
          ],
        },
      ],
    },
    {
      id: "do-k8s",
      step: 5,
      level: 5,
      title: "Kubernetes",
      subtitle: "Container Orchestration",
      iconKey: "kubernetes",
      col: 0,
      row: 4,
      description:
        "Orchestrate containers across multiple machines with self-healing and auto-scaling.",
      topics: [
        "What is Kubernetes & When You Need It",
        "Control Plane & Worker Nodes",
        "Pods, ReplicaSets & Deployments",
        "Services & Ingress Routing",
        "ConfigMaps & Secrets",
        "Health Checks (Liveness & Readiness Probes)",
        "Resource Limits & Auto-Scaling (HPA)",
        "Packaging Apps with Helm",
        "Debugging Broken Pods with kubectl",
      ],
      topicDetails: [
        {
          title: "What is Kubernetes & When You Need It",
          subtopics: [
            "Why single-server Docker isn't enough at scale",
            "Declarative desired state",
            "Local clusters (kind, minikube, k3s)",
          ],
        },
        {
          title: "Control Plane & Worker Nodes",
          subtopics: [
            "API Server, etcd, Scheduler & Controller Manager",
            "kubelet & container runtime on nodes",
            "Namespaces for organizing workloads",
          ],
        },
        {
          title: "Pods, ReplicaSets & Deployments",
          subtopics: [
            "Why you deploy Deployments instead of bare Pods",
            "Rolling updates & replica counts",
            "Labels & selectors",
          ],
        },
        {
          title: "Services & Ingress Routing",
          subtopics: [
            "ClusterIP, NodePort & LoadBalancer",
            "Routing domain paths with Ingress",
            "Internal DNS between services",
          ],
        },
        {
          title: "ConfigMaps & Secrets",
          subtopics: [
            "Injecting environment variables & config files",
            "Why Kubernetes Secrets are base64 (not encrypted by default)",
            "External Secrets Operator",
          ],
        },
        {
          title: "Health Checks (Liveness & Readiness Probes)",
          subtopics: [
            "When to restart a stuck container (Liveness)",
            "When to stop sending traffic (Readiness)",
            "Startup probes for slow apps",
          ],
        },
        {
          title: "Resource Limits & Auto-Scaling (HPA)",
          subtopics: [
            "CPU & memory requests vs. limits",
            "Avoiding OOMKilled crashes",
            "Scaling pods automatically on CPU/custom metrics",
          ],
        },
        {
          title: "Packaging Apps with Helm",
          subtopics: [
            "Helm charts, templates & values.yaml",
            "Installing third-party charts (Postgres, Redis, Ingress)",
            "Upgrading & rolling back releases",
          ],
        },
        {
          title: "Debugging Broken Pods with kubectl",
          subtopics: [
            "kubectl get pods & describe pod",
            "Checking logs & previous crashed logs",
            "Understanding ImagePullBackOff & CrashLoopBackOff",
          ],
        },
      ],
    },
    {
      id: "do-iac",
      step: 6,
      level: 6,
      title: "Terraform & IaC",
      subtitle: "Infrastructure as Code",
      iconKey: "blocks",
      col: 0,
      row: 5,
      description:
        "Create and manage cloud servers, networks, and databases using versioned code.",
      topics: [
        "What is Infrastructure as Code (IaC)",
        "Terraform Basics (Providers & Resources)",
        "Variables, Outputs & Local Values",
        "Plan, Apply & Destroy Workflow",
        "Remote State & State Locking",
        "Reusable Terraform Modules",
        "Managing Dev, Staging & Production",
        "Detecting & Fixing Configuration Drift",
      ],
      topicDetails: [
        {
          title: "What is Infrastructure as Code (IaC)",
          subtopics: [
            "Why clicking in the cloud console doesn't scale",
            "Declarative vs. imperative tools",
            "Reviewing infrastructure changes in Pull Requests",
          ],
        },
        {
          title: "Terraform Basics (Providers & Resources)",
          subtopics: [
            "Configuring AWS / GCP / Cloudflare providers",
            "Defining resources & data sources",
            "Understanding HCL syntax",
          ],
        },
        {
          title: "Variables, Outputs & Local Values",
          subtopics: [
            "Parameterizing configs with variables",
            "Exposing IPs & URLs with outputs",
            "Sensitive variables",
          ],
        },
        {
          title: "Plan, Apply & Destroy Workflow",
          subtopics: [
            "Previewing changes with terraform plan",
            "Applying safely & reading diffs",
            "Tearing down test environments",
          ],
        },
        {
          title: "Remote State & State Locking",
          subtopics: [
            "What terraform.tfstate stores",
            "Why you shouldn't commit state to Git",
            "Storing state in S3/GCS with locking",
          ],
        },
        {
          title: "Reusable Terraform Modules",
          subtopics: [
            "Grouping VPC, subnets & DB into a module",
            "Versioning internal & public modules",
            "Keeping configs DRY without over-abstracting",
          ],
        },
        {
          title: "Managing Dev, Staging & Production",
          subtopics: [
            "Workspaces vs. separate environment folders",
            "Sharing outputs across stacks",
            "Preventing accidental production destroys",
          ],
        },
        {
          title: "Detecting & Fixing Configuration Drift",
          subtopics: [
            "What happens when someone edits the console manually",
            "Importing existing resources into Terraform",
            "Running scheduled drift checks in CI",
          ],
        },
      ],
    },
    {
      id: "do-obs",
      step: 7,
      level: 7,
      title: "Observability & SRE",
      subtitle: "Metrics, Logs & Alerts",
      iconKey: "activity",
      col: 0,
      row: 6,
      description:
        "Know when your system is healthy, diagnose outages fast, and avoid alert fatigue.",
      topics: [
        "What is Observability (Metrics, Logs & Traces)",
        "The Four Golden Signals",
        "Defining SLIs, SLOs & Error Budgets",
        "Collecting Metrics with Prometheus",
        "Building Dashboards & Alerts in Grafana",
        "Centralized Structured Logging",
        "Distributed Tracing with OpenTelemetry",
        "Writing Useful Alerts & Runbooks",
      ],
      topicDetails: [
        {
          title: "What is Observability (Metrics, Logs & Traces)",
          subtopics: [
            "Monitoring vs. observability",
            "When to use metrics vs. logs vs. traces",
            "Correlating signals during an outage",
          ],
        },
        {
          title: "The Four Golden Signals",
          subtopics: [
            "Latency (p50, p95, p99)",
            "Traffic, Errors & Saturation",
            "Why averages hide slow requests",
          ],
        },
        {
          title: "Defining SLIs, SLOs & Error Budgets",
          subtopics: [
            "SLI (what you measure) vs. SLO (your target)",
            "SLA (business contract)",
            "Using error budgets to balance speed & reliability",
          ],
        },
        {
          title: "Collecting Metrics with Prometheus",
          subtopics: [
            "Counters, gauges & histograms",
            "Exposing a /metrics endpoint",
            "Basic PromQL queries (rate, histogram_quantile)",
          ],
        },
        {
          title: "Building Dashboards & Alerts in Grafana",
          subtopics: [
            "Designing clear service dashboards",
            "Setting threshold & burn-rate alerts",
            "Routing alerts to Slack / PagerDuty",
          ],
        },
        {
          title: "Centralized Structured Logging",
          subtopics: [
            "Why JSON logs beat plain text",
            "Including request_id & user_id",
            "Aggregating logs with Loki or ELK",
          ],
        },
        {
          title: "Distributed Tracing with OpenTelemetry",
          subtopics: [
            "Traces, spans & context propagation",
            "Finding slow DB queries or external APIs",
            "Sampling high-traffic traces",
          ],
        },
        {
          title: "Writing Useful Alerts & Runbooks",
          subtopics: [
            "Alerting on user symptoms, not noisy CPU spikes",
            "Linking every alert to a step-by-step runbook",
            "Blameless postmortems",
          ],
        },
      ],
    },
    {
      id: "do-sec",
      step: 8,
      level: 8,
      title: "Cloud Security & IAM",
      subtitle: "Permissions, Secrets & Scans",
      iconKey: "lock",
      col: 0,
      row: 7,
      description:
        "Protect cloud accounts, secrets, and supply chains with least-privilege defaults.",
      topics: [
        "What is IAM & Least Privilege",
        "Short-Lived Credentials & OIDC",
        "Managing & Rotating Secrets",
        "Scanning Images & Dependencies for CVEs",
        "Kubernetes RBAC & Network Policies",
        "Policy as Code (OPA / Kyverno)",
        "Encryption at Rest & in Transit",
        "Handling Security Incidents",
      ],
      topicDetails: [
        {
          title: "What is IAM & Least Privilege",
          subtopics: [
            "Users, groups, roles & policies",
            "Giving services only the exact permissions they need",
            "Avoiding root account usage",
          ],
        },
        {
          title: "Short-Lived Credentials & OIDC",
          subtopics: [
            "Why static access keys are risky",
            "Assuming temporary IAM roles",
            "Passwordless GitHub Actions with OIDC",
          ],
        },
        {
          title: "Managing & Rotating Secrets",
          subtopics: [
            "AWS Secrets Manager, KMS & HashiCorp Vault",
            "Automated database credential rotation",
            "Detecting leaked secrets in Git (gitleaks)",
          ],
        },
        {
          title: "Scanning Images & Dependencies for CVEs",
          subtopics: [
            "Scanning Docker images with Trivy",
            "Generating SBOMs (Software Bill of Materials)",
            "Blocking critical vulnerabilities in CI",
          ],
        },
        {
          title: "Kubernetes RBAC & Network Policies",
          subtopics: [
            "Roles, RoleBindings & ServiceAccounts",
            "Restricting pod-to-pod traffic with NetworkPolicy",
            "Preventing privileged containers",
          ],
        },
        {
          title: "Policy as Code (OPA / Kyverno)",
          subtopics: [
            "Enforcing rules automatically at deploy time",
            "Requiring resource limits & non-root users",
            "Auditing cluster compliance",
          ],
        },
        {
          title: "Encryption at Rest & in Transit",
          subtopics: [
            "Encrypting S3 buckets, volumes & databases",
            "TLS everywhere (including internal services)",
            "Managing KMS keys",
          ],
        },
        {
          title: "Handling Security Incidents",
          subtopics: [
            "Revoking compromised keys immediately",
            "Auditing CloudTrail / access logs",
            "Isolating affected workloads",
          ],
        },
      ],
    },
  ],
  edges: [],
};
