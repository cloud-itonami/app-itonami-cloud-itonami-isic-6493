import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InvoiceVerification } from './InvoiceVerification.js';
import type { UnderwritingAssessment } from './UnderwritingAssessment.js';
import type { CollectionRecord } from './CollectionRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ReceivableIntake {
  export type PropertyKeys =
    | 'createdAt'
    | 'debtorId'
    | 'discountRate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'faceValue'
    | 'governanceStatus'
    | 'intakeTimestamp'
    | 'invoiceNumber'
    | 'sellerId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly collectionRecords: CollectionRecord.ObjectSet;
    readonly underwritingAssessments: UnderwritingAssessment.ObjectSet;
    readonly verifications: InvoiceVerification.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DebtorId'
     */
    readonly debtorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiscountRate'
     */
    readonly discountRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FaceValue'
     */
    readonly faceValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InvoiceNumber'
     */
    readonly invoiceNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SellerId'
     */
    readonly sellerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ReceivableIntake, ReceivableIntake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReceivableIntake.Props = keyof ReceivableIntake.Props,
  > = $Osdk.Instance<ReceivableIntake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReceivableIntake.Props = keyof ReceivableIntake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ReceivableIntake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ReceivableIntake';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ReceivableIntake.ObjectSet;
    props: ReceivableIntake.Props;
    linksType: ReceivableIntake.Links;
    strictProps: ReceivableIntake.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ReceivableIntake';
    description: 'A purchased account receivable (invoice) submitted by a seller for factoring under ISIC 6493.';
    displayName: 'Receivable Intake';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      collectionRecords: $ObjectMetadata.Link<CollectionRecord, true>;
      underwritingAssessments: $ObjectMetadata.Link<UnderwritingAssessment, true>;
      verifications: $ObjectMetadata.Link<InvoiceVerification, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DebtorId'
       */
      debtorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiscountRate'
       */
      discountRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FaceValue'
       */
      faceValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InvoiceNumber'
       */
      invoiceNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SellerId'
       */
      sellerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ReceivableIntake';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ReceivableIntake = {
  type: 'object',
  apiName: 'ReceivableIntake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ReceivableIntake',
  },
} satisfies ReceivableIntake & { internalDoNotUseMetadata: { rid: string } } as ReceivableIntake;
