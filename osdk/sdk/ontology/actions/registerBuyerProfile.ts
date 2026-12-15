import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerBuyerProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acquisitionCriteria: {
      displayName: 'AcquisitionCriteria';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    appetiteScore: {
      displayName: 'AppetiteScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    buyerName: {
      displayName: 'BuyerName';
      multiplicity: false;
      nullable: false;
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
    isEligible: {
      displayName: 'IsEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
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
   * Registers a new buyer entity with acquisition criteria and eligibility flags for the matching stage.
   */
  export interface Params {
    readonly acquisitionCriteria: ActionParam.PrimitiveType<'string'>;

    readonly appetiteScore: ActionParam.PrimitiveType<'double'>;

    readonly buyerName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new buyer entity with acquisition criteria and eligibility flags for the matching stage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerBuyerProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerBuyerProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new buyer entity with acquisition criteria and eligibility flags for the matching stage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} acquisitionCriteria
 * @param {ActionParam.PrimitiveType<"double">} appetiteScore
 * @param {ActionParam.PrimitiveType<"string">} buyerName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEligible]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerBuyerProfile extends ActionDefinition<registerBuyerProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerBuyerProfile';
    description: 'Registers a new buyer entity with acquisition criteria and eligibility flags for the matching stage.';
    displayName: 'Register Buyer Profile';
    modifiedEntities: {
      BuyerProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerBuyerProfile.ParamsDefinition;
    rid: 'ri.action.register-buyer-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-buyer-profile';

    signatures: registerBuyerProfile.Signatures;
  };
  apiName: 'registerBuyerProfile';
  type: 'action';
  unsanitizedApiName: 'register-buyer-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerBuyerProfile: registerBuyerProfile = {
  apiName: 'registerBuyerProfile',
  type: 'action',
  unsanitizedApiName: 'register-buyer-profile',
  osdkMetadata: $osdkMetadata,
};
