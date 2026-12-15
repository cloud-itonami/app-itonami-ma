import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openRolloutGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalThreshold: {
      displayName: 'ApprovalThreshold';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    gateName: {
      displayName: 'GateName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateStatus: {
      displayName: 'GateStatus';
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
    isBypassable: {
      displayName: 'IsBypassable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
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
   * Transitions a rollout gate from closed to open, releasing approved match proposals to downstream stages.
   */
  export interface Params {
    readonly approvalThreshold: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateName: ActionParam.PrimitiveType<'string'>;

    readonly gateStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBypassable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a rollout gate from closed to open, releasing approved match proposals to downstream stages.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openRolloutGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openRolloutGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a rollout gate from closed to open, releasing approved match proposals to downstream stages.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} approvalThreshold
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateName
 * @param {ActionParam.PrimitiveType<"string">} gateStatus
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBypassable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openRolloutGate extends ActionDefinition<openRolloutGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openRolloutGate';
    description: 'Transitions a rollout gate from closed to open, releasing approved match proposals to downstream stages.';
    displayName: 'Open Rollout Gate';
    modifiedEntities: {
      RolloutGate: {
        created: true;
        modified: false;
      };
    };
    parameters: openRolloutGate.ParamsDefinition;
    rid: 'ri.action.open-rollout-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-rollout-gate';

    signatures: openRolloutGate.Signatures;
  };
  apiName: 'openRolloutGate';
  type: 'action';
  unsanitizedApiName: 'open-rollout-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const openRolloutGate: openRolloutGate = {
  apiName: 'openRolloutGate',
  type: 'action',
  unsanitizedApiName: 'open-rollout-gate',
  osdkMetadata: $osdkMetadata,
};
