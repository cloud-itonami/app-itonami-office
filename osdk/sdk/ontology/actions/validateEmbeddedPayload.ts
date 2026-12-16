import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateEmbeddedPayload {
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    embeddedAt: {
      displayName: 'EmbeddedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isIdempotent: {
      displayName: 'IsIdempotent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    metadataPreserved: {
      displayName: 'MetadataPreserved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    payloadDigest: {
      displayName: 'PayloadDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    payloadSizeBytes: {
      displayName: 'PayloadSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Validate the integrity and digest of an embedded ocz/causal.edn payload, checking idempotency and metadata preservation.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly embeddedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isIdempotent: ActionParam.PrimitiveType<'boolean'>;

    readonly metadataPreserved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly payloadDigest: ActionParam.PrimitiveType<'string'>;

    readonly payloadSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validate the integrity and digest of an embedded ocz/causal.edn payload, checking idempotency and metadata preservation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateEmbeddedPayload.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateEmbeddedPayload.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validate the integrity and digest of an embedded ocz/causal.edn payload, checking idempotency and metadata preservation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} embeddedAt
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isIdempotent
 * @param {ActionParam.PrimitiveType<"boolean">} [metadataPreserved]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} payloadDigest
 * @param {ActionParam.PrimitiveType<"integer">} [payloadSizeBytes]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateEmbeddedPayload extends ActionDefinition<validateEmbeddedPayload.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateEmbeddedPayload';
    description: 'Validate the integrity and digest of an embedded ocz/causal.edn payload, checking idempotency and metadata preservation.';
    displayName: 'Validate Embedded Payload';
    modifiedEntities: {
      EmbeddedPayload: {
        created: true;
        modified: false;
      };
    };
    parameters: validateEmbeddedPayload.ParamsDefinition;
    rid: 'ri.action.validate-embedded-payload';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-embedded-payload';

    signatures: validateEmbeddedPayload.Signatures;
  };
  apiName: 'validateEmbeddedPayload';
  type: 'action';
  unsanitizedApiName: 'validate-embedded-payload';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateEmbeddedPayload: validateEmbeddedPayload = {
  apiName: 'validateEmbeddedPayload',
  type: 'action',
  unsanitizedApiName: 'validate-embedded-payload',
  osdkMetadata: $osdkMetadata,
};
