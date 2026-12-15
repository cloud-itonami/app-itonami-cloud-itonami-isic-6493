import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitReceivableIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    debtorId: {
      displayName: 'DebtorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    discountRate: {
      displayName: 'DiscountRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    faceValue: {
      displayName: 'FaceValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    invoiceNumber: {
      displayName: 'InvoiceNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sellerId: {
      displayName: 'SellerId';
      multiplicity: false;
      nullable: false;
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
   * Create a new receivable intake record when a seller submits an invoice for factoring.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly debtorId: ActionParam.PrimitiveType<'string'>;

    readonly discountRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly faceValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly invoiceNumber: ActionParam.PrimitiveType<'string'>;

    readonly sellerId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new receivable intake record when a seller submits an invoice for factoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitReceivableIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitReceivableIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new receivable intake record when a seller submits an invoice for factoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} debtorId
 * @param {ActionParam.PrimitiveType<"double">} [discountRate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [faceValue]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} invoiceNumber
 * @param {ActionParam.PrimitiveType<"string">} sellerId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitReceivableIntake extends ActionDefinition<submitReceivableIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitReceivableIntake';
    description: 'Create a new receivable intake record when a seller submits an invoice for factoring.';
    displayName: 'Submit Receivable Intake';
    modifiedEntities: {
      ReceivableIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: submitReceivableIntake.ParamsDefinition;
    rid: 'ri.action.submit-receivable-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-receivable-intake';

    signatures: submitReceivableIntake.Signatures;
  };
  apiName: 'submitReceivableIntake';
  type: 'action';
  unsanitizedApiName: 'submit-receivable-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitReceivableIntake: submitReceivableIntake = {
  apiName: 'submitReceivableIntake',
  type: 'action',
  unsanitizedApiName: 'submit-receivable-intake',
  osdkMetadata: $osdkMetadata,
};
