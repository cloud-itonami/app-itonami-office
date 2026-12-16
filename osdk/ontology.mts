import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOoxmlPackage = defineObject({
  apiName: "OoxmlPackage",
  displayName: "OOXML Package",
  pluralDisplayName: "OOXML Packages",
  description: "A Microsoft Office Open XML zip package (.pptx, .xlsx, .docx) registered for graph extraction and embedding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    packageFormat: str(),
    sourceFilePath: str(),
    registeredAt: ts(),
    hasEmbeddedPayload: bool(),
    totalPartCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOoxmlPart = defineObject({
  apiName: "OoxmlPart",
  displayName: "OOXML Part",
  pluralDisplayName: "OOXML Parts",
  description: "An individual zip entry within an OOXML package, representing a document part such as a slide, sheet, or section.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partName: str(),
    contentType: str(),
    isTextBearing: bool(),
    naturalOrder: int(),
    byteSize: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCausalGraph = defineObject({
  apiName: "CausalGraph",
  displayName: "Causal Graph",
  pluralDisplayName: "Causal Graphs",
  description: "An EDN graph extracted from OOXML parts, representing document structure, relationships, and semantic edges.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphFormat: str(),
    nodeCount: int(),
    edgeCount: int(),
    extractedAt: ts(),
    hasLocalEmbeddings: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmbeddedPayload = defineObject({
  apiName: "EmbeddedPayload",
  displayName: "Embedded Payload",
  pluralDisplayName: "Embedded Payloads",
  description: "An ocz/causal.edn payload embedded back into an OOXML package for non-destructive round-trip storage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    payloadDigest: str(),
    embeddedAt: ts(),
    isIdempotent: bool(),
    payloadSizeBytes: int(),
    metadataPreserved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVisualOutput = defineObject({
  apiName: "VisualOutput",
  displayName: "Visual Output",
  pluralDisplayName: "Visual Outputs",
  description: "A rendered graph visualization artifact (DOT, GraphML, or SVG) produced from a causal graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    renderFormat: str(),
    renderedAt: ts(),
    outputFilePath: str(),
    isEscaped: bool(),
    diagnosisType: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsOoxmlPart = defineLink({
  apiName: "containsOoxmlPart",
  one: {
    object: objOoxmlPackage,
    metadata: {
      apiName: "parts",
      displayName: "parts",
      pluralDisplayName: "parts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOoxmlPart,
    metadata: {
      apiName: "parentPackage",
      displayName: "parentPackage",
      pluralDisplayName: "parentPackage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesCausalGraph = defineLink({
  apiName: "producesCausalGraph",
  one: {
    object: objOoxmlPackage,
    metadata: {
      apiName: "graphs",
      displayName: "graphs",
      pluralDisplayName: "graphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCausalGraph,
    metadata: {
      apiName: "sourcePackage",
      displayName: "sourcePackage",
      pluralDisplayName: "sourcePackage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEmbedsPayload = defineLink({
  apiName: "embedsPayload",
  one: {
    object: objCausalGraph,
    metadata: {
      apiName: "payloads",
      displayName: "payloads",
      pluralDisplayName: "payloads",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmbeddedPayload,
    metadata: {
      apiName: "sourceGraph",
      displayName: "sourceGraph",
      pluralDisplayName: "sourceGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRendersVisual = defineLink({
  apiName: "rendersVisual",
  one: {
    object: objCausalGraph,
    metadata: {
      apiName: "visuals",
      displayName: "visuals",
      pluralDisplayName: "visuals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVisualOutput,
    metadata: {
      apiName: "sourceGraph",
      displayName: "sourceGraph",
      pluralDisplayName: "sourceGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTargetsPackage = defineLink({
  apiName: "targetsPackage",
  one: {
    object: objEmbeddedPayload,
    metadata: {
      apiName: "targetPackages",
      displayName: "targetPackages",
      pluralDisplayName: "targetPackages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOoxmlPackage,
    metadata: {
      apiName: "embeddingPayload",
      displayName: "embeddingPayload",
      pluralDisplayName: "embeddingPayload",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "officeOoxmlGraphToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "officeOoxmlGraphGovernedRecords",
      displayName: "officeOoxmlGraphGovernedRecords",
      pluralDisplayName: "officeOoxmlGraphGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOoxmlPackage,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "officeOoxmlGraphToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "officeOoxmlGraphDomainItems",
      displayName: "officeOoxmlGraphDomainItems",
      pluralDisplayName: "officeOoxmlGraphDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOoxmlPackage,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterOoxmlPackage = defineCreateObjectAction({
  objectType: objOoxmlPackage,
  apiName: "register-ooxml-package",
  displayName: "Register OOXML Package",
  description: "Register a new .pptx, .xlsx, or .docx package for graph extraction and payload embedding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    packageFormat: reqStr(),
    sourceFilePath: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtractOoxmlGraph = defineCreateObjectAction({
  objectType: objCausalGraph,
  apiName: "extract-ooxml-graph",
  displayName: "Extract OOXML Graph",
  description: "Extract the core OOXML parts into a portable EDN causal graph, preserving text entries, named entities, and natural part ordering.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graphFormat: reqStr(),
    nodeCount: reqInt(),
    edgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmbedCausalPayload = defineCreateObjectAction({
  objectType: objEmbeddedPayload,
  apiName: "embed-causal-payload",
  displayName: "Embed Causal Payload",
  description: "Embed the extracted causal graph back into the OOXML package as ocz/causal.edn without rewriting existing Office XML parts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    payloadDigest: reqStr(),
    embeddedAt: reqTs(),
    isIdempotent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGraphVisual = defineCreateObjectAction({
  objectType: objVisualOutput,
  apiName: "render-graph-visual",
  displayName: "Render Graph Visual",
  description: "Render a causal graph into DOT, GraphML, or SVG format with proper escaping for inspection output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    renderFormat: reqStr(),
    renderedAt: reqTs(),
    outputFilePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateEmbeddedPayload = defineCreateObjectAction({
  objectType: objEmbeddedPayload,
  apiName: "validate-embedded-payload",
  displayName: "Validate Embedded Payload",
  description: "Validate the integrity and digest of an embedded ocz/causal.edn payload, checking idempotency and metadata preservation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    payloadDigest: reqStr(),
    embeddedAt: reqTs(),
    isIdempotent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
