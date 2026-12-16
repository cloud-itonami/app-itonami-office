export const REPO_FULL_NAME = "cloud-itonami/app-itonami-office" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-office-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.officeooxmlgraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOffice" as const;
export const ONTOLOGY_DISPLAY_NAME = "Office OOXML Graph Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Microsoft Office Open XML package extraction, causal graph embedding, and non-destructive payload round-trip management." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "officeOoxmlGraphToRepositoryAnchor",
    "fromObject": "OoxmlPackage",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "officeOoxmlGraphToCanonicalParent",
    "fromObject": "OoxmlPackage",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 10 as const;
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
  "register-ooxml-package": {
    "objectType": "OoxmlPackage",
    "primaryKey": "entityId"
  },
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
  "validate-embedded-payload": {
    "objectType": "EmbeddedPayload",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
