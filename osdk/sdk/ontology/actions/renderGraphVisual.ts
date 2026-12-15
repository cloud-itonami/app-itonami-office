import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderGraphVisual {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    diagnosisType: {
      displayName: 'DiagnosisType';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEscaped: {
      displayName: 'IsEscaped';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    outputFormat: {
      displayName: 'OutputFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outputPath: {
      displayName: 'OutputPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    renderTimestamp: {
      displayName: 'RenderTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Generates DOT, GraphML, or SVG inspection output from a causal graph with proper escaping.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diagnosisType?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEscaped: ActionParam.PrimitiveType<'boolean'>;

    readonly outputFormat: ActionParam.PrimitiveType<'string'>;

    readonly outputPath: ActionParam.PrimitiveType<'string'>;

    readonly renderTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates DOT, GraphML, or SVG inspection output from a causal graph with proper escaping.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderGraphVisual.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderGraphVisual.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates DOT, GraphML, or SVG inspection output from a causal graph with proper escaping.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [diagnosisType]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEscaped
 * @param {ActionParam.PrimitiveType<"string">} outputFormat
 * @param {ActionParam.PrimitiveType<"string">} outputPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [renderTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renderGraphVisual extends ActionDefinition<renderGraphVisual.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderGraphVisual';
    description: 'Generates DOT, GraphML, or SVG inspection output from a causal graph with proper escaping.';
    displayName: 'Render Graph Visual';
    modifiedEntities: {
      VisualOutput: {
        created: true;
        modified: false;
      };
    };
    parameters: renderGraphVisual.ParamsDefinition;
    rid: 'ri.action.render-graph-visual';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-graph-visual';

    signatures: renderGraphVisual.Signatures;
  };
  apiName: 'renderGraphVisual';
  type: 'action';
  unsanitizedApiName: 'render-graph-visual';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderGraphVisual: renderGraphVisual = {
  apiName: 'renderGraphVisual',
  type: 'action',
  unsanitizedApiName: 'render-graph-visual',
  osdkMetadata: $osdkMetadata,
};
