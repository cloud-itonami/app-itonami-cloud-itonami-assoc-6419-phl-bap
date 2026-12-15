export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6419-phl-bap" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-64-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bapindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6419PhlBa" as const;
export const ONTOLOGY_DISPLAY_NAME = "BAP Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking Bankers Association of the Philippines (BAP) industry rules, compliance obligations, and regulatory history within ISIC 6419 monetary intermediation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bap-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BapRegulatoryRule": "entityId",
  "BapMemberBank": "entityId",
  "ComplianceObligation": "entityId",
  "BapGovernanceBody": "entityId",
  "RegulatoryHistoryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-member-bank": {
    "objectType": "BapMemberBank",
    "primaryKey": "entityId"
  },
  "update-obligation-status": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "issue-regulatory-rule": {
    "objectType": "BapRegulatoryRule",
    "primaryKey": "entityId"
  },
  "record-enforcement-action": {
    "objectType": "RegulatoryHistoryEntry",
    "primaryKey": "entityId"
  },
  "verify-compliance-evidence": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
