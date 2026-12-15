import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace disburseCashAdvance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advanceAmount: {
      displayName: 'AdvanceAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    advanceId: {
      displayName: 'AdvanceId';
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
    disbursedAt: {
      displayName: 'DisbursedAt';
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
    reserveHeld: {
      displayName: 'ReserveHeld';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    settlementStatus: {
      displayName: 'SettlementStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    swiftReference: {
      displayName: 'SwiftReference';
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
   * Execute a governed cash advance disbursement to the seller against an approved receivable.
   */
  export interface Params {
    readonly advanceAmount: ActionParam.PrimitiveType<'double'>;

    readonly advanceId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disbursedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reserveHeld?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly settlementStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly swiftReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a governed cash advance disbursement to the seller against an approved receivable.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: disburseCashAdvance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<disburseCashAdvance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a governed cash advance disbursement to the seller against an approved receivable.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} advanceAmount
 * @param {ActionParam.PrimitiveType<"string">} advanceId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} disbursedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [reserveHeld]
 * @param {ActionParam.PrimitiveType<"string">} [settlementStatus]
 * @param {ActionParam.PrimitiveType<"string">} [swiftReference]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface disburseCashAdvance extends ActionDefinition<disburseCashAdvance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'disburseCashAdvance';
    description: 'Execute a governed cash advance disbursement to the seller against an approved receivable.';
    displayName: 'Disburse Cash Advance';
    modifiedEntities: {
      CashAdvance: {
        created: true;
        modified: false;
      };
    };
    parameters: disburseCashAdvance.ParamsDefinition;
    rid: 'ri.action.disburse-cash-advance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'disburse-cash-advance';

    signatures: disburseCashAdvance.Signatures;
  };
  apiName: 'disburseCashAdvance';
  type: 'action';
  unsanitizedApiName: 'disburse-cash-advance';
  osdkMetadata: typeof $osdkMetadata;
}

export const disburseCashAdvance: disburseCashAdvance = {
  apiName: 'disburseCashAdvance',
  type: 'action',
  unsanitizedApiName: 'disburse-cash-advance',
  osdkMetadata: $osdkMetadata,
};
