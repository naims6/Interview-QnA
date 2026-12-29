import type { RoadmapTrack } from "./types";

export const devopsRoadmap: RoadmapTrack = {
  id: "devops",
  title: "DevOps",
  lastUpdated: "Dec 29, 2026",
  accent: "amber",
  levels: [
    {
      level: 1,
      slug: "systems-networking",
      title: "Linux & Networking Essentials",
      summary:
        "Master OS internals, systemd, DNS, TLS, and reverse proxy routing.",
      estimatedHours: 18,
    },
    {
      level: 2,
      slug: "containers-cicd",
      title: "Docker & CI/CD Automation",
      summary:
        "Package reproducible containers and automate safe build/release pipelines.",
      estimatedHours: 20,
    },
    {
      level: 3,
      slug: "orchestration-iac",
      title: "Kubernetes & Infrastructure as Code",
      summary:
        "Orchestrate resilient workloads and provision cloud infrastructure declaratively.",
      estimatedHours: 28,
    },
    {
      level: 4,
      slug: "observability-security",
      title: "Observability & Cloud Security",
      summary:
        "Monitor SLIs/SLOs, trace distributed requests, and enforce least-privilege IAM.",
      estimatedHours: 22,
    },
  ],
  nodes: [
    {
      id: "do-linux",
      step: 1,
      level: 1,
      title: "Linux & Shell",
      subtitle: "Processes & Bash",
      iconKey: "terminal",
      col: 0,
      row: 0,
      description:
        "Operating system essentials: process management, systemd, permissions, and Bash.",
      whyItMatters:
        "Containers and cloud VMs all run on Linux; diagnosing CPU, disk, or permission issues starts in the shell.",
      topics: [
        "Users, groups & permissions",
        "systemd services & journalctl",
        "CPU, memory & disk debugging",
        "Bash scripting & text pipes",
      ],
      topicDetails: [
        {
          title: "Users, groups & permissions",
          details:
            "Manage file ownership, chmod/chown bits, sudoers, and SSH key authentication safely.",
          keyConcepts: ["chmod/chown", "umask", "SSH keys"],
        },
        {
          title: "systemd services & journalctl",
          details:
            "Write unit files, configure restart policies, and tail structured service logs with journalctl.",
          keyConcepts: ["systemctl", "Unit files", "journalctl -u"],
        },
        {
          title: "CPU, memory & disk debugging",
          details:
            "Pinpoint bottlenecks using htop, vmstat, iostat, df/du, and lsof for open file descriptors.",
          keyConcepts: ["Load average", "OOM killer", "Inodes"],
        },
        {
          title: "Bash scripting & text pipes",
          details:
            "Write safe automation scripts with set -euo pipefail, grep, awk, sed, and jq.",
          keyConcepts: ["pipefail", "grep/awk/jq", "Exit codes"],
        },
      ],
    },
    {
      id: "do-net",
      step: 2,
      level: 1,
      title: "Networking & DNS",
      subtitle: "TCP/IP, TLS & Nginx",
      iconKey: "network",
      col: 1,
      row: 0,
      description:
        "How traffic flows: DNS resolution, HTTP/TLS, firewalls, and reverse proxies.",
      whyItMatters:
        "When services cannot talk to each other in production, DNS, TLS, or firewall rules are almost always the culprit.",
      topics: [
        "DNS records & resolution",
        "TCP/UDP, ports & sockets",
        "TLS certificates & Nginx",
        "Subnets, NAT & firewalls",
      ],
      topicDetails: [
        {
          title: "DNS records & resolution",
          details:
            "Debug A, AAAA, CNAME, TXT, and TTL propagation using dig and nslookup.",
          keyConcepts: ["dig", "TTL", "CNAME vs ALIAS"],
        },
        {
          title: "TCP/UDP, ports & sockets",
          details:
            "Inspect listening sockets and active connections with ss, netstat, curl -v, and tcpdump.",
          keyConcepts: ["TCP handshake", "ss -tulpn", "Connection pooling"],
        },
        {
          title: "TLS certificates & Nginx",
          details:
            "Configure reverse proxies, upstream healthchecks, HTTP/2, and automated Let's Encrypt TLS.",
          keyConcepts: ["TLS termination", "ALPN", "Proxy headers"],
        },
        {
          title: "Subnets, NAT & firewalls",
          details:
            "Design VPC CIDR blocks, public vs private subnets, NAT gateways, and stateful security groups.",
          keyConcepts: ["CIDR", "NAT", "Security groups"],
        },
      ],
    },
    {
      id: "do-docker",
      step: 3,
      level: 2,
      title: "Docker",
      subtitle: "Images & Compose",
      iconKey: "container",
      col: 2,
      row: 0,
      description:
        "Multi-stage Dockerfiles, layer caching, networking, and Docker Compose.",
      whyItMatters:
        "Clean container images eliminate 'works on my machine' drift and cut CI build times dramatically.",
      topics: [
        "Dockerfile layers & caching",
        "Multi-stage minimal images",
        "Volumes & Compose stacks",
        "Non-root container security",
      ],
      topicDetails: [
        {
          title: "Dockerfile layers & caching",
          details:
            "Order COPY and RUN instructions from least-frequently changed to most-frequently changed for instant cache hits.",
          keyConcepts: ["Layer cache", "BuildKit", ".dockerignore"],
        },
        {
          title: "Multi-stage minimal images",
          details:
            "Compile in a builder stage and copy only runtime artifacts into distroless or slim base images.",
          keyConcepts: ["FROM ... AS", "Distroless", "Image size"],
        },
        {
          title: "Volumes & Compose stacks",
          details:
            "Orchestrate local multi-service environments with healthchecks, bridge networks, and named volumes.",
          keyConcepts: ["depends_on", "Named volumes", "Bridge network"],
        },
        {
          title: "Non-root container security",
          details:
            "Run containers as a dedicated non-root USER, drop capabilities, and use read-only root filesystems.",
          keyConcepts: ["USER", "cap_drop", "Least privilege"],
        },
      ],
      qnaHref: "/devops/docker",
    },
    {
      id: "do-cicd",
      step: 4,
      level: 2,
      title: "CI/CD Pipelines",
      subtitle: "Actions & Rollouts",
      iconKey: "workflow",
      col: 3,
      row: 0,
      description:
        "Automated build, test, security scan, and zero-downtime deployments.",
      whyItMatters:
        "Fast, deterministic pipelines catch bugs early and make releases boring and reversible.",
      topics: [
        "Workflow triggers & caching",
        "Container registry publishing",
        "Blue/green & canary rollouts",
        "Artifact signing & approvals",
      ],
      topicDetails: [
        {
          title: "Workflow triggers & caching",
          details:
            "Run lint/test matrices on PRs and cache dependencies and Docker layers to keep feedback under 5 minutes.",
          keyConcepts: ["Matrix builds", "Path filters", "Cache keys"],
        },
        {
          title: "Container registry publishing",
          details:
            "Tag images by immutable Git SHA, push to GHCR/ECR, and avoid mutable latest tags in production.",
          keyConcepts: ["SHA tags", "OIDC auth", "Immutable artifacts"],
        },
        {
          title: "Blue/green & canary rollouts",
          details:
            "Shift traffic gradually and automate instant rollbacks when error rates or latency spike.",
          keyConcepts: ["Canary", "Blue/green", "Rollback"],
        },
        {
          title: "Artifact signing & approvals",
          details:
            "Require environment approvals for production deploys and verify image provenance.",
          keyConcepts: ["Environment gates", "Cosign", "Audit trail"],
        },
      ],
    },
    {
      id: "do-k8s",
      step: 5,
      level: 3,
      title: "Kubernetes",
      subtitle: "Pods, Services & Helm",
      iconKey: "layers",
      col: 0,
      row: 1,
      description:
        "Orchestrating containers with Deployments, Services, Ingress, and Helm.",
      whyItMatters:
        "Kubernetes standardizes scheduling, self-healing, service discovery, and zero-downtime rolling updates.",
      topics: [
        "Pods, Deployments & Ingress",
        "Liveness & readiness probes",
        "Helm charts & ConfigMaps",
        "HPA autoscaling & quotas",
      ],
      topicDetails: [
        {
          title: "Pods, Deployments & Ingress",
          details:
            "Understand how ReplicaSets manage Pods, Services route ClusterIP traffic, and Ingress exposes HTTP routes.",
          keyConcepts: ["Pod lifecycle", "ClusterIP", "Ingress controller"],
        },
        {
          title: "Liveness & readiness probes",
          details:
            "Configure probes and PodDisruptionBudgets so traffic only hits healthy containers during rollouts.",
          keyConcepts: ["readinessProbe", "livenessProbe", "PDB"],
        },
        {
          title: "Helm charts & ConfigMaps",
          details:
            "Parameterize manifests cleanly across dev/staging/prod using Helm values and externalized config.",
          keyConcepts: ["Helm templates", "ConfigMap", "Secrets"],
        },
        {
          title: "HPA autoscaling & quotas",
          details:
            "Set accurate CPU/memory requests and limits and scale replicas automatically under load.",
          keyConcepts: ["requests/limits", "HPA", "ResourceQuota"],
        },
      ],
    },
    {
      id: "do-iac",
      step: 6,
      level: 3,
      title: "Terraform",
      subtitle: "Infrastructure as Code",
      iconKey: "cloud",
      col: 1,
      row: 1,
      description:
        "Reproducible cloud infrastructure with modules, remote state, and plans.",
      whyItMatters:
        "Click-ops creates snowflake environments; IaC makes cloud infra peer-reviewed, versioned, and repeatable.",
      topics: [
        "Providers, resources & modules",
        "Remote state & locking",
        "Plan/apply & drift detection",
        "Workspaces & environments",
      ],
      topicDetails: [
        {
          title: "Providers, resources & modules",
          details:
            "Compose reusable Terraform modules with clean input variables, outputs, and version constraints.",
          keyConcepts: ["Modules", "Data sources", "Provider lock"],
        },
        {
          title: "Remote state & locking",
          details:
            "Store state securely in encrypted remote backends with state locking to prevent concurrent corruption.",
          keyConcepts: ["S3/GCS backend", "State lock", "Sensitive outputs"],
        },
        {
          title: "Plan/apply & drift detection",
          details:
            "Review terraform plan diffs in PRs before applying and detect out-of-band console changes.",
          keyConcepts: ["terraform plan", "Drift", "Lifecycle rules"],
        },
        {
          title: "Workspaces & environments",
          details:
            "Isolate dev, staging, and production state boundaries safely to limit blast radius.",
          keyConcepts: ["Blast radius", "Directory vs workspace"],
        },
      ],
    },
    {
      id: "do-obs",
      step: 7,
      level: 4,
      title: "Observability",
      subtitle: "Metrics, Logs & Alerts",
      iconKey: "activity",
      col: 2,
      row: 1,
      description:
        "Prometheus metrics, Grafana dashboards, structured logs, and tracing.",
      whyItMatters:
        "Without actionable alerts and distributed traces, mean-time-to-recovery (MTTR) balloons during incidents.",
      topics: [
        "Golden signals & SLIs/SLOs",
        "Prometheus & Grafana alerts",
        "Centralized structured logs",
        "OpenTelemetry tracing",
      ],
      topicDetails: [
        {
          title: "Golden signals & SLIs/SLOs",
          details:
            "Measure latency, traffic, errors, and saturation, and alert on error-budget burn rather than noisy CPU spikes.",
          keyConcepts: ["p95/p99 latency", "SLO", "Error budget"],
        },
        {
          title: "Prometheus & Grafana alerts",
          details:
            "Write PromQL queries for rates/histograms and route actionable alerts with runbook links.",
          keyConcepts: ["PromQL", "histogram_quantile", "Alertmanager"],
        },
        {
          title: "Centralized structured logs",
          details:
            "Emit JSON logs with correlation/trace IDs so you can filter across microservices in seconds.",
          keyConcepts: ["JSON logging", "Correlation ID", "Retention"],
        },
        {
          title: "OpenTelemetry tracing",
          details:
            "Instrument HTTP and DB spans end-to-end to visualize slow downstream calls.",
          keyConcepts: ["Spans", "Context propagation", "Sampling"],
        },
      ],
    },
    {
      id: "do-sec",
      step: 8,
      level: 4,
      title: "Security & IAM",
      subtitle: "Vault, RBAC & Scans",
      iconKey: "shield",
      col: 3,
      row: 1,
      description:
        "Hardening clusters, managing secrets, RBAC, and image vulnerability scanning.",
      whyItMatters:
        "Defense-in-depth—least privilege IAM, secret rotation, and supply-chain scanning—protects production from breaches.",
      topics: [
        "IAM least-privilege roles",
        "Secrets rotation & KMS/Vault",
        "Trivy / SBOM image scanning",
        "Kubernetes RBAC & policies",
      ],
      topicDetails: [
        {
          title: "IAM least-privilege roles",
          details:
            "Replace static long-lived keys with short-lived workload identities and scoped IAM policies.",
          keyConcepts: ["IRSA / Workload ID", "Scoped policies"],
        },
        {
          title: "Secrets rotation & KMS/Vault",
          details:
            "Store secrets encrypted at rest, inject them at runtime, and automate key/credential rotation.",
          keyConcepts: ["KMS", "External Secrets", "Rotation"],
        },
        {
          title: "Trivy / SBOM image scanning",
          details:
            "Scan container images for critical CVEs in CI and generate SBOMs for dependency visibility.",
          keyConcepts: ["Trivy", "CVE severity", "SBOM"],
        },
        {
          title: "Kubernetes RBAC & policies",
          details:
            "Restrict namespace permissions with Roles/RoleBindings and enforce NetworkPolicies between pods.",
          keyConcepts: ["RBAC", "NetworkPolicy", "Pod Security"],
        },
      ],
    },
  ],
  edges: [
    { id: "e-do-1", from: "do-linux", to: "do-net" },
    { id: "e-do-2", from: "do-net", to: "do-docker" },
    { id: "e-do-3", from: "do-docker", to: "do-cicd" },
    { id: "e-do-4", from: "do-cicd", to: "do-k8s" },
    { id: "e-do-5", from: "do-k8s", to: "do-iac" },
    { id: "e-do-6", from: "do-iac", to: "do-obs" },
    { id: "e-do-7", from: "do-obs", to: "do-sec" },
  ],
};
