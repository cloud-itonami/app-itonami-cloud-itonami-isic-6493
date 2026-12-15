export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6493" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-649-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.factoringactivities" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6493" as const;
export const ONTOLOGY_DISPLAY_NAME = "Factoring Activities Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.5 class 6493 factoring operations covering receivable intake, invoice verification, underwriting, cash advances, collections, and reserve settlements." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/factoring-activities-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ReceivableIntake": "entityId",
  "InvoiceVerification": "entityId",
  "UnderwritingAssessment": "entityId",
  "CashAdvance": "entityId",
  "CollectionRecord": "entityId",
  "ReserveSettlement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-receivable-intake": {
    "objectType": "ReceivableIntake",
    "primaryKey": "entityId"
  },
  "run-invoice-verification": {
    "objectType": "InvoiceVerification",
    "primaryKey": "entityId"
  },
  "approve-underwriting": {
    "objectType": "UnderwritingAssessment",
    "primaryKey": "entityId"
  },
  "disburse-cash-advance": {
    "objectType": "CashAdvance",
    "primaryKey": "entityId"
  },
  "record-collection": {
    "objectType": "CollectionRecord",
    "primaryKey": "entityId"
  },
  "execute-reserve-settlement": {
    "objectType": "ReserveSettlement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
