export type GovernanceFramework =
  | 'SECURITY_GDPR'
  | 'AI_ETHICS'
  | 'AI_GOVERNANCE'
  | 'INFRASTRUCTURE'
  | 'PMO_ASSURANCE'
  | 'ENTERPRISE_PMO'
  | 'ALL';

export interface FrameworkConfig {
  label: string;
  shortLabel: string;
  badge: string;
  icon: string;
  tagline: string;
  badgeColor: string;
  bgLight: string;
  border: string;
  gates: { id: string; label: string }[];
  pillars: { name: string; shortName: string; benchmark: number }[];
}

const DEFAULT_GATES = [
  { id: 'GATE_0', label: 'Gate 0: Strategic Assessment & Data Mapping' },
  { id: 'GATE_1', label: 'Gate 1: Architecture & DPIA Readiness' },
  { id: 'GATE_2', label: 'Gate 2: Pre-Deployment Security & Privacy Audit' },
  { id: 'GATE_3', label: 'Gate 3: Production Go-Live Sign-Off' },
  { id: 'GATE_4', label: 'Gate 4: Operational Continuity & Retention Review' }
];

export const FRAMEWORK_CONFIGS: Record<string, FrameworkConfig> = {
  ALL: {
    label: 'Unified Enterprise Assurance & Compliance',
    shortLabel: 'Unified Portfolio',
    badge: 'CROSS-FRAMEWORK',
    icon: '🛡️',
    tagline:
      'Centralized stage-gate governance, GDPR privacy engineering, cybersecurity baseline controls, AI safety, and PMO delivery assurance across all enterprise initiatives.',
    badgeColor: '#1e293b',
    bgLight: '#f8fafc',
    border: '#cbd5e1',
    gates: DEFAULT_GATES,
    pillars: [
      { name: 'Data Protection & GDPR', shortName: 'GDPR / Privacy', benchmark: 85 },
      { name: 'Security Architecture', shortName: 'Cyber Security', benchmark: 80 },
      { name: 'AI & Algorithmic Safety', shortName: 'AI Governance', benchmark: 80 },
      { name: 'Operational Resilience', shortName: 'Resilience', benchmark: 75 },
      { name: 'Stage-Gate PMO Delivery', shortName: 'PMO Controls', benchmark: 80 }
    ]
  },
  SECURITY_GDPR: {
    label: 'GDPR & Privacy Shield / InfoSec Baseline',
    shortLabel: 'GDPR & Security',
    badge: 'GDPR / ISO 27001 / SOC 2',
    icon: '🔒',
    tagline:
      'Systematic verification of GDPR Articles 5, 6, 17, 25, 32, and 35, PII encryption at rest and in transit, telemetry masking, and data retention enforcement.',
    badgeColor: '#1d70b8',
    bgLight: '#eff6ff',
    border: '#bfdbfe',
    gates: DEFAULT_GATES,
    pillars: [
      { name: 'Lawfulness & Consent (Art. 5/6)', shortName: 'Lawfulness', benchmark: 85 },
      { name: 'Right to Erasure & Retention (Art. 17)', shortName: 'Retention', benchmark: 80 },
      { name: 'Privacy by Design (Art. 25)', shortName: 'Privacy Design', benchmark: 80 },
      { name: 'Cryptographic Security (Art. 32)', shortName: 'Encryption', benchmark: 85 },
      { name: 'Cross-Border & DPIA (Art. 35/46)', shortName: 'DPIA / Transfers', benchmark: 80 }
    ]
  },
  AI_GOVERNANCE: {
    label: 'AI Governance & EU AI Act Conformity',
    shortLabel: 'AI Governance',
    badge: 'EU AI ACT / NIST AI RMF',
    icon: '🤖',
    tagline:
      'Continuous assurance of autonomous AI agents, RAG embedding PII sanitization, prompt injection defenses, human-in-the-loop escalation, and algorithmic bias controls.',
    badgeColor: '#7c3aed',
    bgLight: '#f5f3ff',
    border: '#ddd6fe',
    gates: DEFAULT_GATES,
    pillars: [
      { name: 'Prompt & Injection Defense', shortName: 'Prompt Safety', benchmark: 85 },
      { name: 'RAG & Embedding PII Redaction', shortName: 'RAG Privacy', benchmark: 85 },
      { name: 'Human-in-the-Loop Oversight', shortName: 'HITL Control', benchmark: 80 },
      { name: 'Hallucination & Bias Guardrails', shortName: 'Fairness', benchmark: 78 },
      { name: 'Model Provenance & Auditability', shortName: 'Traceability', benchmark: 80 }
    ]
  },
  AI_ETHICS: {
    label: 'AI Ethics & Algorithmic Safety',
    shortLabel: 'AI Ethics',
    badge: 'EU AI ACT / ISO 42001',
    icon: '🤖',
    tagline:
      'Continuous assurance of autonomous AI agents, RAG embedding PII sanitization, prompt injection defenses, human-in-the-loop escalation, and algorithmic bias controls.',
    badgeColor: '#7c3aed',
    bgLight: '#f5f3ff',
    border: '#ddd6fe',
    gates: DEFAULT_GATES,
    pillars: [
      { name: 'Prompt & Injection Defense', shortName: 'Prompt Safety', benchmark: 85 },
      { name: 'RAG & Embedding PII Redaction', shortName: 'RAG Privacy', benchmark: 85 },
      { name: 'Human-in-the-Loop Oversight', shortName: 'HITL Control', benchmark: 80 },
      { name: 'Hallucination & Bias Guardrails', shortName: 'Fairness', benchmark: 78 },
      { name: 'Model Provenance & Auditability', shortName: 'Traceability', benchmark: 80 }
    ]
  },
  ENTERPRISE_PMO: {
    label: 'Enterprise PMO & Stage-Gate Delivery',
    shortLabel: 'Enterprise PMO',
    badge: 'STAGE-GATE / GREEN BOOK',
    icon: '📊',
    tagline:
      'Executive stage-gate readiness, capital expenditure controls, critical path risk mitigation, multi-region DR SLAs, and commercial vendor governance.',
    badgeColor: '#d97706',
    bgLight: '#fffbeb',
    border: '#fde68a',
    gates: DEFAULT_GATES,
    pillars: [
      { name: 'Strategic Case Alignment', shortName: 'Strategic', benchmark: 82 },
      { name: 'Economic & Value Case', shortName: 'Economic', benchmark: 80 },
      { name: 'Commercial & Vendor Security', shortName: 'Commercial', benchmark: 78 },
      { name: 'Financial & CapEx Control', shortName: 'Financial', benchmark: 82 },
      { name: 'Management & DR Readiness', shortName: 'Management', benchmark: 80 }
    ]
  },
  PMO_ASSURANCE: {
    label: 'PMO & Stage-Gate Governance',
    shortLabel: 'PMO Assurance',
    badge: 'STAGE-GATE / PMO',
    icon: '📊',
    tagline:
      'Executive stage-gate readiness, capital expenditure controls, critical path risk mitigation, multi-region DR SLAs, and commercial vendor governance.',
    badgeColor: '#d97706',
    bgLight: '#fffbeb',
    border: '#fde68a',
    gates: DEFAULT_GATES,
    pillars: [
      { name: 'Strategic Case Alignment', shortName: 'Strategic', benchmark: 82 },
      { name: 'Economic & Value Case', shortName: 'Economic', benchmark: 80 },
      { name: 'Commercial & Vendor Security', shortName: 'Commercial', benchmark: 78 },
      { name: 'Financial & CapEx Control', shortName: 'Financial', benchmark: 82 },
      { name: 'Management & DR Readiness', shortName: 'Management', benchmark: 80 }
    ]
  },
  INFRASTRUCTURE: {
    label: 'Infrastructure & Cloud Assurance',
    shortLabel: 'Cloud Infrastructure',
    badge: 'CLOUD / ZERO-TRUST',
    icon: '☁️',
    tagline:
      'Zero-trust cloud infrastructure verification, KMS envelope encryption, VPC isolation, immutable audit logging, and disaster recovery resilience.',
    badgeColor: '#059669',
    bgLight: '#ecfdf5',
    border: '#a7f3d0',
    gates: DEFAULT_GATES,
    pillars: [
      { name: 'Zero-Trust IAM & RBAC', shortName: 'IAM / RBAC', benchmark: 85 },
      { name: 'KMS & TLS 1.3 Encryption', shortName: 'Cryptography', benchmark: 85 },
      { name: 'Network & VPC Isolation', shortName: 'Network', benchmark: 80 },
      { name: 'Immutable Telemetry & SIEM', shortName: 'Telemetry', benchmark: 80 },
      { name: 'Multi-Region DR & Backups', shortName: 'Resilience', benchmark: 82 }
    ]
  }
};

export interface InfrastructureProject {
  id: string;
  code: string;
  name: string;
  department: string;
  sector: string;
  budget?: string;
  budgetFormatted: string;
  budgetBillion?: number;
  sro: string;
  sroEmail?: string;
  ownerEmail?: string;
  leadAuditor: string;
  sponsor?: string;
  techLead?: string;
  currentGate: string;
  gateLabel: string;
  reviewGate?: string;
  targetReviewGate?: string;
  targetGateDate?: string;
  targetReviewGateDate?: string;
  nextReviewDate: string;
  reviewStatus: string;
  assuranceScore: number;
  dcaRating?: 'Green' | 'Amber/Green' | 'Amber' | 'Amber/Red' | 'Red' | string;
  deliveryConfidence?: string;
  isCompanyProject?: boolean;
  isSampleData?: boolean;
  framework?: GovernanceFramework;
  frameworkLabel?: string;
  location: string;
  description: string;
  specification?: string;
  totalRequirements: number;
  compliantCount: number;
  inProgressCount: number;
  nonCompliantCount?: number;
  flaggedCount: number;
  criticalRisksCount: number;
  createdAt?: string;
  criticalDeficitCount?: number;
  highRiskCount?: number;
  verifiedCriteriaCount?: number;
  totalCriteriaCount?: number;
}

export interface UpcomingDeadline {
  id: string;
  projectId: string;
  projectName: string;
  title: string;
  category: 'Gateway Submission' | 'Treasury Approval' | 'Evidence Cutoff' | 'Ministerial Sign-off' | 'Audit Remediation' | string;
  dueDate: string;
  deadlineDate?: string;
  daysRemaining: number;
  urgency?: 'Overdue' | 'Due Soon' | 'Within 14 Days' | 'Scheduled' | string;
  gate: string;
  leadOwner?: string;
  owner?: string;
  requiredItem?: string;
  status: 'Pending' | 'In Progress' | 'Submitted' | 'Overdue' | string;
  description: string;
  framework?: GovernanceFramework;
}

export interface RecentProgressMetric {
  id: string;
  projectId: string;
  projectName: string;
  action: string;
  actor: string;
  actorName?: string;
  timestamp: string;
  type: 'Verification' | 'Sign-off' | 'Evidence Upload' | 'Status Update' | 'Compliance Check' | string;
  gate?: string;
  notesSnippet?: string;
  metricType?: string;
  value?: string;
  framework?: GovernanceFramework;
}

export interface ComplianceStatusTransition {
  id: string;
  requirementId: string;
  previousStatus?: string;
  newStatus?: string;
  timestamp: string;
  actor?: string;
  actorName: string;
  rationale?: string;
  triggerType: string;
  evidenceRef?: string;
  actorRole: string;
  actorEmail?: string;
  requirementCode?: string;
  fromStatus: string;
  toStatus: string;
  notes: string;
  rationaleNote?: string;
  gate?: string;
  changedBy?: string;
  changedByRole?: string;
  changedByEmail?: string;
  durationInPreviousStateDays?: number;
}

export interface ComplianceRequirementItem {
  id: string;
  code: string;
  title: string;
  description: string;
  category: string;
  gate: string;
  severity?: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Compliant' | 'In Progress' | 'Flagged' | 'N/A';
  isChecked: boolean;
  isFlagged?: boolean;
  evidenceRef?: string;
  evidenceThreshold: string;
  evidenceRequired?: string;
  documentRef: string;
  lastUpdated?: string;
  updatedBy?: string;
  projectId?: string;
  framework?: GovernanceFramework;
  owner?: string;
  targetDate?: string;
  notes?: string;
  riskDescription?: string;
  impact?: string;
  created_datetime?: string | null;
  auditedAt?: string | null;
  updated_datetime?: string | null;
  auditorNotes: string;
  auditorName: string;
  checkedBy?: string | null;
  checkedByUserId?: string | null;
  question?: string;
  justification?: string;
  sources?: any;
  evidence?: string;
  dueDate?: string | null;
  assignedTo?: string | null;
  assignedToName?: string | null;
  assignedToEmail?: string | null;
  assignedToRole?: string | null;
  assignedAt?: string | null;
  assignedBy?: string | null;
  statusTransitions?: ComplianceStatusTransition[];
}

export interface ComplianceComment {
  id: string;
  requirementId: string;
  author?: string;
  text?: string;
  timestamp?: string;
  isResolved?: boolean;
  likesCount?: number;
  tag?: 'Clarification' | 'Evidence Deficit' | 'Policy Decision' | 'Signoff Condition' | 'General' | string;
  parentId?: string | null;
  replies?: ComplianceComment[];
  createdAt: string;
  updatedAt?: string | null;
  content: string;
  authorName: string;
  authorEmail?: string;
  authorRole: string;
  authorAvatar?: string;
  authorAvatarColor?: string;
  likes: number;
  likedBy: string[];
  status?: 'open' | 'resolved' | string;
  resolvedBy?: string | null;
  resolvedAt?: string | null;
}

export function synthesizeItemTransitions(item: ComplianceRequirementItem): ComplianceStatusTransition[] {
  if (Array.isArray(item.statusTransitions) && item.statusTransitions.length > 0) {
    return item.statusTransitions;
  }
  return [
    {
      id: `trans_${item.id}_01`,
      requirementId: item.id,
      requirementCode: item.code,
      previousStatus: 'In Progress',
      newStatus: item.status || 'Compliant',
      fromStatus: 'In Progress',
      toStatus: item.status || 'Compliant',
      timestamp: item.auditedAt || item.lastUpdated || new Date().toISOString(),
      actor: item.auditorName || item.updatedBy || 'Dr. Sarah Vance',
      actorName: item.auditorName || item.updatedBy || 'Dr. Sarah Vance',
      actorRole: 'Lead DPO & Assurance Director',
      actorEmail: 'sarah.vance@enterprise-assurance.internal',
      changedBy: item.auditorName || item.updatedBy || 'Dr. Sarah Vance',
      changedByRole: 'Lead DPO & Assurance Director',
      changedByEmail: 'sarah.vance@enterprise-assurance.internal',
      rationale: item.auditorNotes || 'Audit transition recorded and verified against statutory evidence threshold.',
      notes: item.auditorNotes || 'Audit transition recorded and verified against statutory evidence threshold.',
      rationaleNote: item.auditorNotes || 'Audit transition recorded and verified against statutory evidence threshold.',
      evidenceRef: item.documentRef || item.evidenceRef || 'SEC-DOC-2026-0412',
      triggerType: 'manual_verification',
      gate: item.gate || 'GATE_2'
    }
  ];
}

export interface AuditActivity {
  id: string;
  timestamp: string;
  actor?: string;
  action?: string;
  targetItem?: string;
  projectId?: string;
  projectName?: string;
  details?: string;
  description: string;
  title: string;
  type: 'status_transition' | 'risk_flag' | 'evidence_upload' | 'audit_signoff' | 'bulk_status_update' | 'bulk_assignment' | 'bulk_verification' | 'assignment' | 'verification' | string;
  severity?: string;
  actorName: string;
  actorRole: string;
  actorEmail?: string;
  gate?: string;
  user?: string;
  userRole?: string;
  requirementCode?: string;
  requirementId?: string;
  requirementTitle?: string;
  fromStatus?: string;
  toStatus?: string;
  notes?: string;
  triggerType?: string;
  evidenceRef?: string;
  verificationMethod?: string;
  changes?: Record<string, any>;
  created_datetime?: string;
  date?: string;
  affectedCount?: number;
  affectedRequirementIds?: string[];
  affectedRequirementCodes?: string[];
  assignedTo?: string;
  assignedToRole?: string;
  assignedToEmail?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  avatarUrl?: string;
  department?: string;
  avatarColor?: string;
}

export const defaultTeamMembers: TeamMember[] = [
  {
    id: 'user_01',
    name: 'Dr. Sarah Vance',
    role: 'Lead DPO & Assurance Director',
    email: 'sarah.vance@enterprise-assurance.internal',
    department: 'Data Protection & Governance',
    avatarColor: '#1d70b8'
  },
  {
    id: 'user_02',
    name: 'Sam Leung',
    role: 'Lead Security Auditor',
    email: 'auditor@enterprise-assurance.internal',
    department: 'Cloud Security & Architecture',
    avatarColor: '#059669'
  },
  {
    id: 'user_03',
    name: 'Elena Rostova',
    role: 'Privacy & GDPR Lead',
    email: 'elena.rostova@enterprise-assurance.internal',
    department: 'Legal & Regulatory Compliance',
    avatarColor: '#7c3aed'
  },
  {
    id: 'user_04',
    name: 'Marcus Brody',
    role: 'Principal AI Safety Architect',
    email: 'marcus.brody@enterprise-assurance.internal',
    department: 'AI Governance & Model Risk',
    avatarColor: '#d97706'
  }
];

export const USER_ID = 'user_lead_auditor_01';

export const activeInfrastructureProjects: InfrastructureProject[] = [
  {
    id: 'proj_001',
    code: 'ENT-CLOUD-01',
    name: 'Enterprise Cloud & Data Platform Assurance',
    department: 'Corporate Cloud Infrastructure',
    sector: 'Cloud & FinTech',
    budget: '£45.0m',
    budgetFormatted: '£45.0m',
    budgetBillion: 0.045,
    sro: 'Dr. Sarah Vance, CISSP',
    sroEmail: 'sarah.vance@enterprise-assurance.internal',
    ownerEmail: 'sarah.vance@enterprise-assurance.internal',
    leadAuditor: 'Sam Leung, CISA',
    sponsor: 'Dr. Sarah Vance, CISSP',
    techLead: 'David O’Connor, Principal Cloud Architect',
    currentGate: 'GATE_2',
    gateLabel: 'Gate 2: Pre-Deployment Security & Privacy Audit',
    reviewGate: 'GATE_2',
    targetReviewGate: 'GATE_2',
    targetGateDate: '2026-11-15',
    targetReviewGateDate: '2026-11-15',
    nextReviewDate: '2026-11-15',
    reviewStatus: 'Active Assurance',
    assuranceScore: 84,
    dcaRating: 'Amber/Green',
    deliveryConfidence: 'AMBER_GREEN',
    isCompanyProject: true,
    isSampleData: false,
    framework: 'SECURITY_GDPR',
    frameworkLabel: 'GDPR & Security Baseline',
    location: 'London & EU-West Hybrid Cloud',
    description:
      'Multi-region customer data lakehouse and zero-trust identity platform undergoing GDPR Article 32 encryption, Article 17 automated erasure, and SOC 2 Type II pre-deployment assurance.',
    specification:
      'Zero-trust customer data pipeline storing PII (names, emails, payment tokens, IP logs) across EU-West Cloud SQL and Firestore with KMS customer-managed encryption keys (CMEK) and 90-day automated retention purging.',
    totalRequirements: 22,
    compliantCount: 18,
    inProgressCount: 3,
    nonCompliantCount: 1,
    flaggedCount: 1,
    criticalRisksCount: 1,
    criticalDeficitCount: 1,
    highRiskCount: 2,
    verifiedCriteriaCount: 18,
    totalCriteriaCount: 22
  },
  {
    id: 'proj_002',
    code: 'AI-GEN-02',
    name: 'Autonomous AI Agent Platform Governance',
    department: 'Digital Innovation & AI Operations',
    sector: 'Artificial Intelligence',
    budget: '£28.0m',
    budgetFormatted: '£28.0m',
    budgetBillion: 0.028,
    sro: 'Marcus Brody, PhD',
    sroEmail: 'marcus.brody@enterprise-assurance.internal',
    ownerEmail: 'marcus.brody@enterprise-assurance.internal',
    leadAuditor: 'Elena Rostova, CIPP/E',
    sponsor: 'Marcus Brody, PhD',
    techLead: 'Priya Nair, Head of ML Platform',
    currentGate: 'GATE_1',
    gateLabel: 'Gate 1: Architecture & DPIA Readiness',
    reviewGate: 'GATE_1',
    targetReviewGate: 'GATE_1',
    targetGateDate: '2026-12-01',
    targetReviewGateDate: '2026-12-01',
    nextReviewDate: '2026-12-01',
    reviewStatus: 'Under Formal Review',
    assuranceScore: 76,
    dcaRating: 'Amber',
    deliveryConfidence: 'AMBER',
    isCompanyProject: false,
    isSampleData: true,
    framework: 'AI_GOVERNANCE',
    frameworkLabel: 'AI Governance & EU AI Act',
    location: 'Cambridge AI Research Hub',
    description:
      'Enterprise retrieval-augmented generation (RAG) and customer service agent platform evaluated against EU AI Act transparency obligations, PII redaction in vector embeddings, and prompt injection guardrails.',
    specification:
      'LLM orchestration pipeline with vector store indexing customer support transcripts. Requires deterministic PII scrubbing prior to embedding generation and mandatory human-in-the-loop approval for high-risk account actions.',
    totalRequirements: 20,
    compliantCount: 14,
    inProgressCount: 4,
    nonCompliantCount: 2,
    flaggedCount: 2,
    criticalRisksCount: 2,
    criticalDeficitCount: 2,
    highRiskCount: 3,
    verifiedCriteriaCount: 14,
    totalCriteriaCount: 20
  },
  {
    id: 'proj_003',
    code: 'SEC-GDPR-03',
    name: 'Global Customer Data Privacy & GDPR Shield',
    department: 'Information Security & Legal Compliance',
    sector: 'Regulatory & Privacy',
    budget: '£18.5m',
    budgetFormatted: '£18.5m',
    budgetBillion: 0.0185,
    sro: 'Hannah Abbott, CPO',
    sroEmail: 'hannah.abbott@enterprise-assurance.internal',
    ownerEmail: 'hannah.abbott@enterprise-assurance.internal',
    leadAuditor: 'Sam Leung, CISA',
    sponsor: 'Hannah Abbott, CPO',
    techLead: 'Lucas Meyer, Principal Security Engineer',
    currentGate: 'GATE_3',
    gateLabel: 'Gate 3: Production Go-Live Sign-Off',
    reviewGate: 'GATE_3',
    targetReviewGate: 'GATE_3',
    targetGateDate: '2026-10-30',
    targetReviewGateDate: '2026-10-30',
    nextReviewDate: '2026-10-30',
    reviewStatus: 'Ready for Sign-Off',
    assuranceScore: 92,
    dcaRating: 'Green',
    deliveryConfidence: 'GREEN',
    isCompanyProject: false,
    isSampleData: true,
    framework: 'SECURITY_GDPR',
    frameworkLabel: 'GDPR & Privacy Shield',
    location: 'Edinburgh & Frankfurt EU Central',
    description:
      'Cross-border DSAR automation, consent ledger, and cryptographic pseudonymization service enforcing GDPR Articles 6, 15, 17, and 46 Standard Contractual Clauses.',
    specification:
      'Centralized consent and DSAR fulfillment engine with automated 30-day erasure SLA, TLS 1.3 mTLS service mesh, and hardware security module (HSM) key rotation.',
    totalRequirements: 25,
    compliantCount: 23,
    inProgressCount: 2,
    nonCompliantCount: 0,
    flaggedCount: 0,
    criticalRisksCount: 0,
    criticalDeficitCount: 0,
    highRiskCount: 1,
    verifiedCriteriaCount: 23,
    totalCriteriaCount: 25
  },
  {
    id: 'proj_004',
    code: 'PMO-CORE-04',
    name: 'Core Banking & Treasury Settlement Modernization',
    department: 'Enterprise PMO & Financial Operations',
    sector: 'Financial Services',
    budget: '£62.0m',
    budgetFormatted: '£62.0m',
    budgetBillion: 0.062,
    sro: 'Sir Alistair Finch',
    sroEmail: 'alistair.finch@enterprise-assurance.internal',
    ownerEmail: 'alistair.finch@enterprise-assurance.internal',
    leadAuditor: 'Dr. Sarah Vance, CISSP',
    sponsor: 'Sir Alistair Finch',
    techLead: 'catherine.wu@enterprise-assurance.internal',
    currentGate: 'GATE_2',
    gateLabel: 'Gate 2: Pre-Deployment Security & Privacy Audit',
    reviewGate: 'GATE_2',
    targetReviewGate: 'GATE_2',
    targetGateDate: '2026-11-28',
    targetReviewGateDate: '2026-11-28',
    nextReviewDate: '2026-11-28',
    reviewStatus: 'Remediation Required',
    assuranceScore: 68,
    dcaRating: 'Amber/Red',
    deliveryConfidence: 'AMBER_RED',
    isCompanyProject: false,
    isSampleData: true,
    framework: 'ENTERPRISE_PMO',
    frameworkLabel: 'Enterprise PMO & Stage-Gate',
    location: 'London Canary Wharf & DR Secondary',
    description:
      'High-throughput real-time settlement ledger and ISO 20022 payment gateway undergoing multi-region disaster recovery (RTO < 15m) and PCI-DSS / GDPR audit verification.',
    specification:
      'Active-active settlement cluster processing institutional wire transfers. Requires remediation of unmasked staging audit logs and completion of secondary region failover testing.',
    totalRequirements: 24,
    compliantCount: 15,
    inProgressCount: 6,
    nonCompliantCount: 3,
    flaggedCount: 3,
    criticalRisksCount: 3,
    criticalDeficitCount: 3,
    highRiskCount: 4,
    verifiedCriteriaCount: 15,
    totalCriteriaCount: 24
  }
];

export const upcomingProjectDeadlines: UpcomingDeadline[] = [
  {
    id: 'dl_001',
    projectId: 'proj_001',
    projectName: 'Enterprise Cloud & Data Platform Assurance',
    title: 'GDPR Article 35 DPIA & Encryption Key Rotation Sign-Off',
    category: 'Gateway Submission',
    dueDate: '2026-10-25',
    deadlineDate: '2026-10-25',
    daysRemaining: 7,
    urgency: 'Due Soon',
    gate: 'Gate 2',
    leadOwner: 'Dr. Sarah Vance (Lead DPO)',
    owner: 'Dr. Sarah Vance (Lead DPO)',
    requiredItem: 'Signed DPIA & KMS Rotation Attestation',
    status: 'In Progress',
    description: 'Mandatory submission of signed Data Protection Impact Assessment and KMS envelope encryption verification report prior to Gate 2 conclave.',
    framework: 'SECURITY_GDPR'
  },
  {
    id: 'dl_002',
    projectId: 'proj_002',
    projectName: 'Autonomous AI Agent Platform Governance',
    title: 'EU AI Act Human-in-the-Loop & RAG PII Scrubbing Attestation',
    category: 'Evidence Cutoff',
    dueDate: '2026-11-02',
    deadlineDate: '2026-11-02',
    daysRemaining: 15,
    urgency: 'Scheduled',
    gate: 'Gate 1',
    leadOwner: 'Marcus Brody (AI Safety Lead)',
    owner: 'Marcus Brody (AI Safety Lead)',
    requiredItem: 'Vector Store PII Redaction Benchmark',
    status: 'Pending',
    description: 'Verification that zero raw customer PII tokens persist in vector embeddings and prompt injection guardrails pass adversarial red-teaming.',
    framework: 'AI_GOVERNANCE'
  },
  {
    id: 'dl_003',
    projectId: 'proj_003',
    projectName: 'Global Customer Data Privacy & GDPR Shield',
    title: 'Final Gate 3 Production Authority to Operate (ATO) Sign-Off',
    category: 'Ministerial Sign-off',
    dueDate: '2026-10-30',
    deadlineDate: '2026-10-30',
    daysRemaining: 12,
    urgency: 'Within 14 Days',
    gate: 'Gate 3',
    leadOwner: 'Hannah Abbott (Chief Privacy Officer)',
    owner: 'Hannah Abbott (Chief Privacy Officer)',
    requiredItem: 'Executive ATO Certificate',
    status: 'Submitted',
    description: 'Formal executive sign-off package confirming 100% DSAR erasure SLA compliance and cross-border SCC verification.',
    framework: 'SECURITY_GDPR'
  },
  {
    id: 'dl_004',
    projectId: 'proj_004',
    projectName: 'Core Banking & Treasury Settlement Modernization',
    title: 'Multi-Region DR Failover & Telemetry Masking Remediation',
    category: 'Audit Remediation',
    dueDate: '2026-10-22',
    deadlineDate: '2026-10-22',
    daysRemaining: 4,
    urgency: 'Due Soon',
    gate: 'Gate 2',
    leadOwner: 'Sir Alistair Finch (SRO)',
    owner: 'Sir Alistair Finch (SRO)',
    requiredItem: 'DR Failover Test Log & SIEM Scrubbing Proof',
    status: 'Pending',
    description: 'Remediation of flagged unmasked PII in staging telemetry logs and validation of <15 minute RTO failover across primary and secondary regions.',
    framework: 'ENTERPRISE_PMO'
  }
];

export const recentAuditProgressMetrics: RecentProgressMetric[] = [
  {
    id: 'pm_001',
    projectId: 'proj_001',
    projectName: 'Enterprise Cloud & Data Platform Assurance',
    action: 'Verified GDPR Article 32 AES-256-GCM encryption at rest & TLS 1.3 in transit',
    actor: 'Sam Leung (auditor@enterprise-assurance.internal)',
    actorName: 'Sam Leung',
    timestamp: '10 mins ago',
    type: 'Verification',
    gate: 'GATE_2',
    notesSnippet: 'KMS customer-managed keys and strict TLS 1.3 cipher suites verified across production endpoints.',
    metricType: 'Verification Speed',
    value: '3 requirements verified today',
    framework: 'SECURITY_GDPR'
  },
  {
    id: 'pm_002',
    projectId: 'proj_001',
    projectName: 'Enterprise Cloud & Data Platform Assurance',
    action: 'Flagged telemetry log masking deficit under GDPR Article 5(1)(f) & SEC-LOG-01',
    actor: 'Elena Rostova (elena.rostova@enterprise-assurance.internal)',
    actorName: 'Elena Rostova',
    timestamp: '1 hour ago',
    type: 'Compliance Check',
    gate: 'GATE_2',
    notesSnippet: 'Staging error traces contained unredacted email and IP headers; remediation ticket assigned.',
    metricType: 'Risk Detection',
    value: '1 high-priority deficit flagged',
    framework: 'SECURITY_GDPR'
  },
  {
    id: 'pm_003',
    projectId: 'proj_003',
    projectName: 'Global Customer Data Privacy & GDPR Shield',
    action: 'Approved Gate 3 DSAR Automated Right-to-Erasure (Art. 17) Evidence Bundle',
    actor: 'Dr. Sarah Vance (sarah.vance@enterprise-assurance.internal)',
    actorName: 'Dr. Sarah Vance',
    timestamp: '3 hours ago',
    type: 'Sign-off',
    gate: 'GATE_3',
    notesSnippet: 'End-to-end cascading deletion verified across primary database and replica snapshots within 24 hours.',
    metricType: 'Gate Sign-off',
    value: '92% Assurance Score Achieved',
    framework: 'SECURITY_GDPR'
  }
];

export const initialComplianceRequirements: ComplianceRequirementItem[] = [
  {
    id: 'req_001',
    code: 'GDPR-ART-32',
    title: 'Encryption at Rest (AES-256) & In Transit (TLS 1.3) for All PII Stores',
    description:
      'All databases, object buckets, and message queues processing Personally Identifiable Information (PII) must enforce AES-256 encryption at rest with automated KMS key rotation and TLS 1.3 in transit.',
    category: 'Data Protection & Security',
    gate: 'GATE_2',
    severity: 'CRITICAL',
    priority: 'Critical',
    status: 'Compliant',
    isChecked: true,
    isFlagged: false,
    evidenceRef: 'SEC-DOC-2026-0412.pdf',
    documentRef: 'SEC-DOC-2026-0412.pdf',
    evidenceThreshold: 'Verified Cloud KMS configuration, TLS 1.3 cipher scan report, and key rotation policy.',
    evidenceRequired: 'Verified Cloud KMS configuration, TLS 1.3 cipher scan report, and key rotation policy.',
    auditorNotes: 'Verified AES-256-GCM envelope encryption and strict TLS 1.3 enforcement across all production data stores.',
    auditorName: 'Dr. Sarah Vance',
    auditedAt: '2026-10-04T14:30:00.000Z',
    checkedBy: 'Dr. Sarah Vance',
    checkedByUserId: 'user_01',
    assignedTo: 'Sam Leung',
    assignedToName: 'Sam Leung',
    assignedToRole: 'Lead Security Auditor',
    assignedToEmail: 'auditor@enterprise-assurance.internal',
    assignedAt: '2026-10-01T09:00:00.000Z',
    dueDate: '2026-10-25',
    lastUpdated: '2026-10-04T14:30:00.000Z',
    updatedBy: 'Dr. Sarah Vance',
    created_datetime: '2026-09-15T10:00:00.000Z',
    updated_datetime: '2026-10-04T14:30:00.000Z',
    projectId: 'proj_001',
    framework: 'SECURITY_GDPR'
  },
  {
    id: 'req_002',
    code: 'GDPR-ART-17',
    title: 'Automated Data Retention Limits & Right to Erasure (Right to be Forgotten)',
    description:
      'Systems storing user profiles, session history, and audit records must implement automated TTL retention schedules and deterministic cascading erasure within 30 days of a verified DSAR request.',
    category: 'Privacy Rights & Retention',
    gate: 'GATE_2',
    severity: 'HIGH',
    priority: 'High',
    status: 'In Progress',
    isChecked: false,
    isFlagged: false,
    evidenceRef: 'PRIV-PLAN-2026-08.pdf',
    documentRef: 'PRIV-PLAN-2026-08.pdf',
    evidenceThreshold: 'Automated deletion pipeline runbook, TTL schema configuration, and DSAR test execution log.',
    evidenceRequired: 'Automated deletion pipeline runbook, TTL schema configuration, and DSAR test execution log.',
    auditorNotes: 'Primary database erasure webhook verified; backup snapshot tombstoning test scheduled for final sign-off.',
    auditorName: 'Elena Rostova',
    auditedAt: null,
    checkedBy: null,
    checkedByUserId: null,
    assignedTo: 'Elena Rostova',
    assignedToName: 'Elena Rostova',
    assignedToRole: 'Privacy & GDPR Lead',
    assignedToEmail: 'elena.rostova@enterprise-assurance.internal',
    assignedAt: '2026-10-02T11:15:00.000Z',
    dueDate: '2026-10-28',
    lastUpdated: '2026-10-05T11:20:00.000Z',
    updatedBy: 'Elena Rostova',
    created_datetime: '2026-09-16T10:00:00.000Z',
    updated_datetime: '2026-10-05T11:20:00.000Z',
    projectId: 'proj_001',
    framework: 'SECURITY_GDPR'
  },
  {
    id: 'req_003',
    code: 'SEC-LOG-01',
    title: 'PII Masking & Sanitization in Application and Database Telemetry Logs',
    description:
      'Application error logs, API request traces, and SIEM telemetry pipelines must deterministically redact PII fields (emails, IP addresses, bearer tokens, national IDs) prior to log ingestion.',
    category: 'Logging & Monitoring',
    gate: 'GATE_2',
    severity: 'HIGH',
    priority: 'Critical',
    status: 'Flagged',
    isChecked: false,
    isFlagged: true,
    evidenceRef: 'AUDIT-LOG-2026-09.pdf',
    documentRef: 'AUDIT-LOG-2026-09.pdf',
    evidenceThreshold: 'Log redaction filter regex specification and zero-PII verification scan across staging/prod logs.',
    evidenceRequired: 'Log redaction filter regex specification and zero-PII verification scan across staging/prod logs.',
    auditorNotes: 'DEFICIT FLAGGED: Unmasked user email and client IP detected in staging exception stack traces. Immediate sanitizer patch required.',
    auditorName: 'Sam Leung',
    auditedAt: '2026-10-05T08:45:00.000Z',
    checkedBy: null,
    checkedByUserId: null,
    assignedTo: 'Sam Leung',
    assignedToName: 'Sam Leung',
    assignedToRole: 'Lead Security Auditor',
    assignedToEmail: 'auditor@enterprise-assurance.internal',
    assignedAt: '2026-10-03T15:00:00.000Z',
    dueDate: '2026-10-20',
    lastUpdated: '2026-10-05T08:45:00.000Z',
    updatedBy: 'Sam Leung',
    created_datetime: '2026-09-18T10:00:00.000Z',
    updated_datetime: '2026-10-05T08:45:00.000Z',
    projectId: 'proj_001',
    framework: 'SECURITY_GDPR'
  },
  {
    id: 'req_004',
    code: 'GDPR-ART-06',
    title: 'Explicit Lawful Basis & Granular Consent Ledger Verification',
    description:
      'Every data collection endpoint must record an immutable lawful basis under GDPR Article 6(1) and maintain cryptographic proof of opt-in consent with one-click withdrawal.',
    category: 'Lawfulness & Consent',
    gate: 'GATE_2',
    severity: 'HIGH',
    priority: 'High',
    status: 'Compliant',
    isChecked: true,
    isFlagged: false,
    evidenceRef: 'CONSENT-ARCH-2026-03.pdf',
    documentRef: 'CONSENT-ARCH-2026-03.pdf',
    evidenceThreshold: 'Consent ledger schema, Article 30 ROPA mapping, and withdrawal latency benchmark.',
    evidenceRequired: 'Consent ledger schema, Article 30 ROPA mapping, and withdrawal latency benchmark.',
    auditorNotes: 'Article 30 Record of Processing Activities (ROPA) and granular consent revocation API verified.',
    auditorName: 'Dr. Sarah Vance',
    auditedAt: '2026-10-04T16:10:00.000Z',
    checkedBy: 'Dr. Sarah Vance',
    checkedByUserId: 'user_01',
    assignedTo: 'Elena Rostova',
    assignedToName: 'Elena Rostova',
    assignedToRole: 'Privacy & GDPR Lead',
    assignedToEmail: 'elena.rostova@enterprise-assurance.internal',
    assignedAt: '2026-09-25T10:00:00.000Z',
    dueDate: '2026-10-25',
    lastUpdated: '2026-10-04T16:10:00.000Z',
    updatedBy: 'Dr. Sarah Vance',
    created_datetime: '2026-09-20T10:00:00.000Z',
    updated_datetime: '2026-10-04T16:10:00.000Z',
    projectId: 'proj_001',
    framework: 'SECURITY_GDPR'
  },
  {
    id: 'req_005',
    code: 'AI-GOV-01',
    title: 'Algorithmic Bias Audit, Prompt Injection Defense & HITL Escalation',
    description:
      'Autonomous AI agents and LLM pipelines must enforce input/output guardrails against prompt injection, strip PII before vector embedding, and mandate human-in-the-loop sign-off for consequential decisions.',
    category: 'AI Safety & Ethics',
    gate: 'GATE_1',
    severity: 'CRITICAL',
    priority: 'Critical',
    status: 'Flagged',
    isChecked: false,
    isFlagged: true,
    evidenceRef: 'AI-MODEL-EVAL-02.pdf',
    documentRef: 'AI-MODEL-EVAL-02.pdf',
    evidenceThreshold: 'Red-team adversarial prompt evaluation report and PII embedding scrubber verification.',
    evidenceRequired: 'Red-team adversarial prompt evaluation report and PII embedding scrubber verification.',
    auditorNotes: 'Vector embedding pipeline requires deterministic regex + NER PII redaction prior to indexing customer transcripts.',
    auditorName: 'Marcus Brody',
    auditedAt: '2026-10-05T09:30:00.000Z',
    checkedBy: null,
    checkedByUserId: null,
    assignedTo: 'Marcus Brody',
    assignedToName: 'Marcus Brody',
    assignedToRole: 'Principal AI Safety Architect',
    assignedToEmail: 'marcus.brody@enterprise-assurance.internal',
    assignedAt: '2026-10-01T12:00:00.000Z',
    dueDate: '2026-11-02',
    lastUpdated: '2026-10-05T09:30:00.000Z',
    updatedBy: 'Marcus Brody',
    created_datetime: '2026-09-22T10:00:00.000Z',
    updated_datetime: '2026-10-05T09:30:00.000Z',
    projectId: 'proj_002',
    framework: 'AI_GOVERNANCE'
  },
  {
    id: 'req_006',
    code: 'ZERO-TRUST-02',
    title: 'Least-Privilege RBAC, Firestore Security Rules & API Boundary Hardening',
    description:
      'All database collections and backend API endpoints must enforce strict schema validation, collection allowlisting, path ID regex guards, and protection against open redirects or SSRF.',
    category: 'Access Control & API Security',
    gate: 'GATE_2',
    severity: 'CRITICAL',
    priority: 'Critical',
    status: 'Compliant',
    isChecked: true,
    isFlagged: false,
    evidenceRef: 'SEC-RBAC-2026-11.pdf',
    documentRef: 'SEC-RBAC-2026-11.pdf',
    evidenceThreshold: 'Hardened firestore.rules specification, API input validation test suite, and penetration test sign-off.',
    evidenceRequired: 'Hardened firestore.rules specification, API input validation test suite, and penetration test sign-off.',
    auditorNotes: 'Verified strict collection allowlists, ID poisoning guards, MIME validation, and open-redirect protections across all API routes.',
    auditorName: 'Sam Leung',
    auditedAt: '2026-10-05T14:00:00.000Z',
    checkedBy: 'Sam Leung',
    checkedByUserId: 'user_02',
    assignedTo: 'Sam Leung',
    assignedToName: 'Sam Leung',
    assignedToRole: 'Lead Security Auditor',
    assignedToEmail: 'auditor@enterprise-assurance.internal',
    assignedAt: '2026-09-28T10:00:00.000Z',
    dueDate: '2026-10-30',
    lastUpdated: '2026-10-05T14:00:00.000Z',
    updatedBy: 'Sam Leung',
    created_datetime: '2026-09-24T10:00:00.000Z',
    updated_datetime: '2026-10-05T14:00:00.000Z',
    projectId: 'proj_001',
    framework: 'SECURITY_GDPR'
  }
];

export const initialComplianceComments: ComplianceComment[] = [
  {
    id: 'cmt_001',
    requirementId: 'req_003',
    parentId: null,
    content:
      'Staging telemetry inspection identified unmasked customer email fields in 4xx error stack traces. We need a middleware redaction hook before Gate 2 sign-off.',
    createdAt: '2026-10-04T15:20:00.000Z',
    updatedAt: null,
    authorName: 'Sam Leung',
    authorEmail: 'auditor@enterprise-assurance.internal',
    authorRole: 'Lead Security Auditor',
    authorAvatarColor: '#059669',
    status: 'open',
    tag: 'Evidence Deficit',
    likes: 2,
    likedBy: ['sarah.vance@enterprise-assurance.internal', 'elena.rostova@enterprise-assurance.internal']
  },
  {
    id: 'cmt_002',
    requirementId: 'req_001',
    parentId: null,
    content:
      'Cloud KMS envelope encryption (AES-256-GCM) and automated 90-day key rotation have been verified across all EU-West production buckets and Firestore collections.',
    createdAt: '2026-10-04T14:35:00.000Z',
    updatedAt: '2026-10-04T16:00:00.000Z',
    authorName: 'Dr. Sarah Vance',
    authorEmail: 'sarah.vance@enterprise-assurance.internal',
    authorRole: 'Lead DPO & Assurance Director',
    authorAvatarColor: '#1d70b8',
    status: 'resolved',
    resolvedBy: 'Dr. Sarah Vance',
    resolvedAt: '2026-10-04T16:00:00.000Z',
    tag: 'Signoff Condition',
    likes: 3,
    likedBy: ['auditor@enterprise-assurance.internal', 'elena.rostova@enterprise-assurance.internal', 'marcus.brody@enterprise-assurance.internal']
  }
];

export const initialAuditActivities: AuditActivity[] = [
  {
    id: 'act_001',
    type: 'status_transition',
    title: 'Verified GDPR Article 32 Cryptographic Controls (GDPR-ART-32)',
    description:
      'Verified encryption at rest (AES-256-GCM) and in transit (TLS 1.3) implementation against GDPR Article 32 and ISO 27001 cryptographic standards.',
    details:
      'Verified encryption at rest (AES-256-GCM) and in transit (TLS 1.3) implementation against GDPR Article 32 and ISO 27001 cryptographic standards.',
    action: 'VERIFIED_REQUIREMENT',
    targetItem: 'GDPR-ART-32',
    projectId: 'proj_001',
    projectName: 'Enterprise Cloud & Data Platform Assurance',
    requirementId: 'req_001',
    requirementCode: 'GDPR-ART-32',
    requirementTitle: 'Encryption at Rest (AES-256) & In Transit (TLS 1.3) for All PII Stores',
    fromStatus: 'In Progress',
    toStatus: 'Compliant',
    actor: 'Dr. Sarah Vance',
    actorName: 'Dr. Sarah Vance',
    actorRole: 'Lead DPO & Assurance Director',
    actorEmail: 'sarah.vance@enterprise-assurance.internal',
    user: 'Dr. Sarah Vance',
    userRole: 'Lead DPO & Assurance Director',
    gate: 'GATE_2',
    timestamp: '2026-10-05T14:30:00.000Z',
    notes: 'KMS key rotation attestation SEC-DOC-2026-0412 verified and signed off.',
    evidenceRef: 'SEC-DOC-2026-0412.pdf',
    triggerType: 'manual_verification'
  },
  {
    id: 'act_002',
    type: 'risk_flag',
    title: 'Flagged Unmasked PII in Staging Telemetry Logs (SEC-LOG-01)',
    description:
      'Flagged unmasked telemetry output in staging environment log collector; requires deterministic regex scrubbing of email and IP headers prior to Gate 2 approval.',
    details:
      'Flagged unmasked telemetry output in staging environment log collector; requires deterministic regex scrubbing of email and IP headers prior to Gate 2 approval.',
    action: 'FLAGGED_DEFICIT',
    targetItem: 'SEC-LOG-01',
    projectId: 'proj_001',
    projectName: 'Enterprise Cloud & Data Platform Assurance',
    requirementId: 'req_003',
    requirementCode: 'SEC-LOG-01',
    requirementTitle: 'PII Masking & Sanitization in Application and Database Telemetry Logs',
    fromStatus: 'In Progress',
    toStatus: 'Flagged',
    actor: 'Sam Leung',
    actorName: 'Sam Leung',
    actorRole: 'Lead Security Auditor',
    actorEmail: 'auditor@enterprise-assurance.internal',
    user: 'Sam Leung',
    userRole: 'Lead Security Auditor',
    gate: 'GATE_2',
    timestamp: '2026-10-05T12:15:00.000Z',
    notes: 'Assigned high-priority remediation task to platform logging team.',
    evidenceRef: 'AUDIT-LOG-2026-09.pdf',
    triggerType: 'deficit_detection'
  },
  {
    id: 'act_003',
    type: 'evidence_upload',
    title: 'Uploaded Article 30 ROPA & Consent Ledger Architecture Bundle (GDPR-ART-06)',
    description:
      'Submitted cryptographic consent ledger specification and Article 30 Record of Processing Activities for Gate 2 verification.',
    details:
      'Submitted cryptographic consent ledger specification and Article 30 Record of Processing Activities for Gate 2 verification.',
    action: 'UPLOADED_EVIDENCE',
    targetItem: 'GDPR-ART-06',
    projectId: 'proj_001',
    projectName: 'Enterprise Cloud & Data Platform Assurance',
    requirementId: 'req_004',
    requirementCode: 'GDPR-ART-06',
    requirementTitle: 'Explicit Lawful Basis & Granular Consent Ledger Verification',
    fromStatus: 'In Progress',
    toStatus: 'Compliant',
    actor: 'Elena Rostova',
    actorName: 'Elena Rostova',
    actorRole: 'Privacy & GDPR Lead',
    actorEmail: 'elena.rostova@enterprise-assurance.internal',
    user: 'Elena Rostova',
    userRole: 'Privacy & GDPR Lead',
    gate: 'GATE_2',
    timestamp: '2026-10-04T16:10:00.000Z',
    notes: 'Verified one-click consent withdrawal SLA under 200ms.',
    evidenceRef: 'CONSENT-ARCH-2026-03.pdf',
    triggerType: 'evidence_submission'
  }
];

export const fallbackProject = {
  id: 'proj_001',
  name: 'Enterprise Cloud & Data Platform Assurance',
  created_datetime: '2026-09-01T09:00:00.000Z',
  updated_datetime: '2026-10-05T14:00:00.000Z',
  results_summary:
    'Substantial compliance achieved across GDPR Article 32 encryption and Article 6 consent controls. Active remediation underway for staging telemetry PII masking (SEC-LOG-01) and backup snapshot erasure verification (GDPR-ART-17).'
};

export const fallbackCriteria: Record<string, any> = {
  crit_001: {
    id: 'crit_001',
    category: 'Security & Cryptography (GDPR Art. 32)',
    gate: 'Gate 2',
    question: 'Are all Personally Identifiable Information (PII) stores encrypted at rest (AES-256) and in transit (TLS 1.3) with automated KMS key rotation?',
    evidence: 'Cloud KMS key policy, TLS 1.3 cipher scan, and SOC 2 Type II encryption control attestation.',
    created_datetime: '2026-09-01T09:00:00.000Z',
    updated_datetime: null
  },
  crit_002: {
    id: 'crit_002',
    category: 'Commercial & Data Retention (GDPR Art. 17)',
    gate: 'Gate 2',
    question: 'Does the data architecture enforce automated TTL retention schedules and deterministic cascading erasure within 30 days of a Right-to-Erasure request?',
    evidence: 'DSAR deletion pipeline specification, TTL policy configuration, and backup snapshot purge verification.',
    created_datetime: '2026-09-01T09:00:00.000Z',
    updated_datetime: null
  },
  crit_003: {
    id: 'crit_003',
    category: 'Strategic & Telemetry Privacy (GDPR Art. 5)',
    gate: 'Gate 2',
    question: 'Are application error logs, API gateway traces, and SIEM telemetry streams sanitized to prevent unmasked PII leakage?',
    evidence: 'SIEM log scrubbing middleware configuration and automated PII leak scan report.',
    created_datetime: '2026-09-01T09:00:00.000Z',
    updated_datetime: null
  },
  crit_004: {
    id: 'crit_004',
    category: 'Governance & Lawful Basis (GDPR Art. 6)',
    gate: 'Gate 2',
    question: 'Is a verifiable lawful basis recorded for every PII processing activity alongside an immutable consent audit trail?',
    evidence: 'Article 30 Record of Processing Activities (ROPA) and consent ledger API verification.',
    created_datetime: '2026-09-01T09:00:00.000Z',
    updated_datetime: null
  }
};

export const fallbackFiles = [
  {
    id: 'file_001',
    name: 'SEC-DOC-2026-0412_Cloud_KMS_Encryption_Attestation.pdf',
    clean_name: 'Cloud KMS & GDPR Art. 32 Encryption Attestation',
    type: 'application/pdf',
    summary: 'Formal cryptographic assurance report verifying AES-256-GCM encryption at rest, TLS 1.3 cipher enforcement, and 90-day KMS key rotation.',
    storage_path: 'documents/SEC-DOC-2026-0412.pdf',
    url: '/api/get_items/file_001',
    created_datetime: '2026-10-01T10:00:00.000Z'
  },
  {
    id: 'file_002',
    name: 'PRIV-PLAN-2026-08_DSAR_Erasure_Architecture.pdf',
    clean_name: 'GDPR Art. 17 Right to Erasure & Retention Architecture',
    type: 'application/pdf',
    summary: 'Data lifecycle specification detailing 90-day TTL retention enforcement and automated DSAR cascading erasure across primary and replica stores.',
    storage_path: 'documents/PRIV-PLAN-2026-08.pdf',
    url: '/api/get_items/file_002',
    created_datetime: '2026-10-02T11:30:00.000Z'
  },
  {
    id: 'file_003',
    name: 'AUDIT-LOG-2026-09_Telemetry_PII_Inspection.pdf',
    clean_name: 'SIEM & Application Telemetry PII Audit Report',
    type: 'application/pdf',
    summary: 'Diagnostic security audit of staging and production logging pipelines identifying unmasked email headers in exception traces and prescribing regex redaction.',
    storage_path: 'documents/AUDIT-LOG-2026-09.pdf',
    url: '/api/get_items/file_003',
    created_datetime: '2026-10-03T14:15:00.000Z'
  }
];

export const fallbackChunks: Record<string, any> = {
  chunk_001: {
    id: 'chunk_001',
    idx: '1',
    page_num: 1,
    text: 'Section 4.2: All Cloud SQL, Firestore, and GCS storage volumes enforce AES-256-GCM customer-managed encryption keys (CMEK) with automated 90-day rotation and strict TLS 1.3 transport security.',
    file: fallbackFiles[0],
    created_datetime: '2026-10-01T10:00:00.000Z',
    updated_datetime: null
  },
  chunk_002: {
    id: 'chunk_002',
    idx: '2',
    page_num: 1,
    text: 'Section 2.4: Primary customer profile records execute cascading deletion within 24 hours of verified Article 17 erasure requests; cold backup snapshot tombstoning is currently undergoing automated verification.',
    file: fallbackFiles[1],
    created_datetime: '2026-10-02T11:30:00.000Z',
    updated_datetime: null
  },
  chunk_003: {
    id: 'chunk_003',
    idx: '3',
    page_num: 1,
    text: 'Finding 3.1 (High Risk): Staging API error handler output unredacted user email and X-Forwarded-For IP addresses into central log collector. Remediation requires deploying structured PII scrubbing middleware.',
    file: fallbackFiles[2],
    created_datetime: '2026-10-03T14:15:00.000Z',
    updated_datetime: null
  }
};

export const fallbackResults = [
  {
    id: 'res_001',
    answer: 'Positive',
    full_text:
      'Cryptographic controls fully satisfy GDPR Article 32 and ISO 27001 Annex A.10 requirements. Production data stores utilize AES-256-GCM encryption at rest via Cloud KMS with 90-day automated rotation, and all external/internal endpoints enforce TLS 1.3.',
    criterion: fallbackCriteria.crit_001,
    chunks: [fallbackChunks.chunk_001],
    project: fallbackProject,
    projectId: 'proj_001',
    ratings: [],
    created_datetime: '2026-10-04T14:30:00.000Z',
    updated_datetime: null
  },
  {
    id: 'res_002',
    answer: 'Neutral',
    full_text:
      'GDPR Article 17 Right-to-Erasure webhooks are operational across primary Firestore and relational tables (completing within 24 hours). However, automated cryptographic tombstoning for 30-day cold disaster recovery snapshots remains in final integration testing.',
    criterion: fallbackCriteria.crit_002,
    chunks: [fallbackChunks.chunk_002],
    project: fallbackProject,
    projectId: 'proj_001',
    ratings: [],
    created_datetime: '2026-10-05T10:15:00.000Z',
    updated_datetime: null
  },
  {
    id: 'res_003',
    answer: 'Negative',
    full_text:
      'Non-compliance gap detected under GDPR Article 5(1)(f) and SEC-LOG-01: staging exception stack traces logged unmasked user email addresses and client IP headers to the telemetry sink. Deploy deterministic PII redaction middleware prior to Gate 2 sign-off.',
    criterion: fallbackCriteria.crit_003,
    chunks: [fallbackChunks.chunk_003],
    project: fallbackProject,
    projectId: 'proj_001',
    ratings: [],
    created_datetime: '2026-10-05T12:00:00.000Z',
    updated_datetime: null
  },
  {
    id: 'res_004',
    answer: 'Positive',
    full_text:
      'Lawful basis documentation and granular consent management meet GDPR Article 6 and Article 30 standards. All user onboarding flows capture explicit purpose-bound consent with sub-second revocation propagation.',
    criterion: fallbackCriteria.crit_004,
    chunks: [fallbackChunks.chunk_001],
    project: fallbackProject,
    projectId: 'proj_001',
    ratings: [],
    created_datetime: '2026-10-04T16:10:00.000Z',
    updated_datetime: null
  }
];
