import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCollection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectedAmount: {
      displayName: 'CollectedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    collectedAt: {
      displayName: 'CollectedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    collectionId: {
      displayName: 'CollectionId';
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
    daysPastDue: {
      displayName: 'DaysPastDue';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partialPayment: {
      displayName: 'PartialPayment';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    paymentMethod: {
      displayName: 'PaymentMethod';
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
   * Log a payment collected from the debtor against a purchased receivable.
   */
  export interface Params {
    readonly collectedAmount: ActionParam.PrimitiveType<'double'>;

    readonly collectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly collectionId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly daysPastDue?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly partialPayment?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly paymentMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a payment collected from the debtor against a purchased receivable.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCollection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCollection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a payment collected from the debtor against a purchased receivable.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} collectedAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} collectedAt
 * @param {ActionParam.PrimitiveType<"string">} collectionId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [daysPastDue]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [partialPayment]
 * @param {ActionParam.PrimitiveType<"string">} [paymentMethod]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCollection extends ActionDefinition<recordCollection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCollection';
    description: 'Log a payment collected from the debtor against a purchased receivable.';
    displayName: 'Record Collection';
    modifiedEntities: {
      CollectionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCollection.ParamsDefinition;
    rid: 'ri.action.record-collection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-collection';

    signatures: recordCollection.Signatures;
  };
  apiName: 'recordCollection';
  type: 'action';
  unsanitizedApiName: 'record-collection';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCollection: recordCollection = {
  apiName: 'recordCollection',
  type: 'action',
  unsanitizedApiName: 'record-collection',
  osdkMetadata: $osdkMetadata,
};
