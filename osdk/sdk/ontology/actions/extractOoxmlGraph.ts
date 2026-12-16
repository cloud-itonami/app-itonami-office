import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace extractOoxmlGraph {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeCount: {
      displayName: 'EdgeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    extractedAt: {
      displayName: 'ExtractedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    graphFormat: {
      displayName: 'GraphFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasLocalEmbeddings: {
      displayName: 'HasLocalEmbeddings';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Extract the core OOXML parts into a portable EDN causal graph, preserving text entries, named entities, and natural part ordering.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphFormat: ActionParam.PrimitiveType<'string'>;

    readonly hasLocalEmbeddings?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Extract the core OOXML parts into a portable EDN causal graph, preserving text entries, named entities, and natural part ordering.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: extractOoxmlGraph.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<extractOoxmlGraph.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Extract the core OOXML parts into a portable EDN causal graph, preserving text entries, named entities, and natural part ordering.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} edgeCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [extractedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} graphFormat
 * @param {ActionParam.PrimitiveType<"boolean">} [hasLocalEmbeddings]
 * @param {ActionParam.PrimitiveType<"integer">} nodeCount
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extractOoxmlGraph extends ActionDefinition<extractOoxmlGraph.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extractOoxmlGraph';
    description: 'Extract the core OOXML parts into a portable EDN causal graph, preserving text entries, named entities, and natural part ordering.';
    displayName: 'Extract OOXML Graph';
    modifiedEntities: {
      CausalGraph: {
        created: true;
        modified: false;
      };
    };
    parameters: extractOoxmlGraph.ParamsDefinition;
    rid: 'ri.action.extract-ooxml-graph';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'extract-ooxml-graph';

    signatures: extractOoxmlGraph.Signatures;
  };
  apiName: 'extractOoxmlGraph';
  type: 'action';
  unsanitizedApiName: 'extract-ooxml-graph';
  osdkMetadata: typeof $osdkMetadata;
}

export const extractOoxmlGraph: extractOoxmlGraph = {
  apiName: 'extractOoxmlGraph',
  type: 'action',
  unsanitizedApiName: 'extract-ooxml-graph',
  osdkMetadata: $osdkMetadata,
};
