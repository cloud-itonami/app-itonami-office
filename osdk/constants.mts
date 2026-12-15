export const REPO_FULL_NAME = "cloud-itonami/app-itonami-office" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-office-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.officeooxmlgraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOffice" as const;
export const ONTOLOGY_DISPLAY_NAME = "Office OOXML Graph Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Microsoft Office Open XML package inspection, EDN graph extraction, and non-destructive causal payload embedding." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/office-ooxml-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OoxmlPackage": "entityId",
  "OoxmlPart": "entityId",
  "CausalGraph": "entityId",
  "EmbeddedPayload": "entityId",
  "VisualOutput": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "extract-ooxml-graph": {
    "objectType": "CausalGraph",
    "primaryKey": "entityId"
  },
  "embed-causal-payload": {
    "objectType": "EmbeddedPayload",
    "primaryKey": "entityId"
  },
  "render-graph-visual": {
    "objectType": "VisualOutput",
    "primaryKey": "entityId"
  },
  "register-ooxml-package": {
    "objectType": "OoxmlPackage",
    "primaryKey": "entityId"
  },
  "validate-embedded-payload": {
    "objectType": "EmbeddedPayload",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
