import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace embedCausalPayload {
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
   * Embeds the causal graph EDN into an OOXML package as ocz/causal.edn without rewriting existing Office XML parts.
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
     * Embeds the causal graph EDN into an OOXML package as ocz/causal.edn without rewriting existing Office XML parts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: embedCausalPayload.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<embedCausalPayload.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Embeds the causal graph EDN into an OOXML package as ocz/causal.edn without rewriting existing Office XML parts.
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
export interface embedCausalPayload extends ActionDefinition<embedCausalPayload.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'embedCausalPayload';
    description: 'Embeds the causal graph EDN into an OOXML package as ocz/causal.edn without rewriting existing Office XML parts.';
    displayName: 'Embed Causal Payload';
    modifiedEntities: {
      EmbeddedPayload: {
        created: true;
        modified: false;
      };
    };
    parameters: embedCausalPayload.ParamsDefinition;
    rid: 'ri.action.embed-causal-payload';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'embed-causal-payload';

    signatures: embedCausalPayload.Signatures;
  };
  apiName: 'embedCausalPayload';
  type: 'action';
  unsanitizedApiName: 'embed-causal-payload';
  osdkMetadata: typeof $osdkMetadata;
}

export const embedCausalPayload: embedCausalPayload = {
  apiName: 'embedCausalPayload',
  type: 'action',
  unsanitizedApiName: 'embed-causal-payload',
  osdkMetadata: $osdkMetadata,
};
