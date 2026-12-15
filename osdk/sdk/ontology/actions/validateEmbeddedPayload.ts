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
    embedTimestamp: {
      displayName: 'EmbedTimestamp';
      multiplicity: false;
      nullable: true;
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
    metadataEscaped: {
      displayName: 'MetadataEscaped';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    payloadPath: {
      displayName: 'PayloadPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    payloadSize: {
      displayName: 'PayloadSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Verifies that an embedded causal.edn payload is well-formed, idempotent, and metadata-consistent.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly embedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isIdempotent: ActionParam.PrimitiveType<'boolean'>;

    readonly metadataEscaped?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly payloadPath: ActionParam.PrimitiveType<'string'>;

    readonly payloadSize: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies that an embedded causal.edn payload is well-formed, idempotent, and metadata-consistent.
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
 * Verifies that an embedded causal.edn payload is well-formed, idempotent, and metadata-consistent.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [embedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isIdempotent
 * @param {ActionParam.PrimitiveType<"boolean">} [metadataEscaped]
 * @param {ActionParam.PrimitiveType<"string">} payloadPath
 * @param {ActionParam.PrimitiveType<"integer">} payloadSize
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateEmbeddedPayload extends ActionDefinition<validateEmbeddedPayload.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateEmbeddedPayload';
    description: 'Verifies that an embedded causal.edn payload is well-formed, idempotent, and metadata-consistent.';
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
