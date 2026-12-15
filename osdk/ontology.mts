import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-office under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOoxmlPackage = defineObject({
  apiName: "OoxmlPackage",
  displayName: "OOXML Package",
  pluralDisplayName: "OOXML Packages",
  description: "A Microsoft Office Open XML zip package (.pptx, .xlsx, .docx) that serves as the source artifact for graph extraction and embedding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    packageFormat: str(),
    sourcePath: str(),
    byteSize: int(),
    lastModified: ts(),
    isEmbedded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOoxmlPart = defineObject({
  apiName: "OoxmlPart",
  displayName: "OOXML Part",
  pluralDisplayName: "OOXML Parts",
  description: "An individual named part within an OOXML package, such as a slide, sheet, or document body, extracted into the EDN graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partName: str(),
    contentType: str(),
    isTextBearing: bool(),
    naturalOrder: int(),
    extractionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCausalGraph = defineObject({
  apiName: "CausalGraph",
  displayName: "Causal Graph",
  pluralDisplayName: "Causal Graphs",
  description: "A portable EDN graph representation extracted from an OOXML package, capturing structural and semantic relationships between parts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphVersion: str(),
    nodeCount: int(),
    edgeCount: int(),
    embeddingDepth: int(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmbeddedPayload = defineObject({
  apiName: "EmbeddedPayload",
  displayName: "Embedded Payload",
  pluralDisplayName: "Embedded Payloads",
  description: "Theocz/causal.edn payload embedded back into an OOXML package as a non-destructive addition without rewriting existing Office XML parts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    payloadPath: str(),
    payloadSize: int(),
    isIdempotent: bool(),
    embedTimestamp: ts(),
    metadataEscaped: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVisualOutput = defineObject({
  apiName: "VisualOutput",
  displayName: "Visual Output",
  pluralDisplayName: "Visual Outputs",
  description: "A rendered inspection artifact such as DOT, GraphML, or SVG output derived from the causal graph for human review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outputFormat: str(),
    outputPath: str(),
    isEscaped: bool(),
    renderTimestamp: ts(),
    diagnosisType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsPart = defineLink({
  apiName: "containsPart",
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

export const linkExtractedFromPackage = defineLink({
  apiName: "extractedFromPackage",
  one: {
    object: objCausalGraph,
    metadata: {
      apiName: "sourcePackages",
      displayName: "sourcePackages",
      pluralDisplayName: "sourcePackages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOoxmlPackage,
    metadata: {
      apiName: "derivedGraph",
      displayName: "derivedGraph",
      pluralDisplayName: "derivedGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEmbedsIntoPackage = defineLink({
  apiName: "embedsIntoPackage",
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
      apiName: "embeddedPayload",
      displayName: "embeddedPayload",
      pluralDisplayName: "embeddedPayload",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRendersFromGraph = defineLink({
  apiName: "rendersFromGraph",
  one: {
    object: objVisualOutput,
    metadata: {
      apiName: "sourceGraphs",
      displayName: "sourceGraphs",
      pluralDisplayName: "sourceGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCausalGraph,
    metadata: {
      apiName: "renderedOutput",
      displayName: "renderedOutput",
      pluralDisplayName: "renderedOutput",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoversPart = defineLink({
  apiName: "coversPart",
  one: {
    object: objCausalGraph,
    metadata: {
      apiName: "coveredParts",
      displayName: "coveredParts",
      pluralDisplayName: "coveredParts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOoxmlPart,
    metadata: {
      apiName: "sourceGraph",
      displayName: "sourceGraph",
      pluralDisplayName: "sourceGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionExtractOoxmlGraph = defineCreateObjectAction({
  objectType: objCausalGraph,
  apiName: "extract-ooxml-graph",
  displayName: "Extract OOXML Graph",
  description: "Reads an OOXML package, extracts core parts into a portable EDN causal graph, and records extraction metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graphVersion: reqStr(),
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
  description: "Embeds the causal graph EDN into an OOXML package as ocz/causal.edn without rewriting existing Office XML parts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    payloadPath: reqStr(),
    payloadSize: reqInt(),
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
  description: "Generates DOT, GraphML, or SVG inspection output from a causal graph with proper escaping.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outputFormat: reqStr(),
    outputPath: reqStr(),
    isEscaped: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOoxmlPackage = defineCreateObjectAction({
  objectType: objOoxmlPackage,
  apiName: "register-ooxml-package",
  displayName: "Register OOXML Package",
  description: "Registers a new OOXML package artifact into the ontology for tracking and downstream processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    packageFormat: reqStr(),
    sourcePath: reqStr(),
    byteSize: reqInt(),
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
  description: "Verifies that an embedded causal.edn payload is well-formed, idempotent, and metadata-consistent.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    payloadPath: reqStr(),
    payloadSize: reqInt(),
    isIdempotent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
