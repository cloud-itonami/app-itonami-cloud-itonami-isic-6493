import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { UnderwritingAssessment } from './UnderwritingAssessment.js';
import type { ReserveSettlement } from './ReserveSettlement.js';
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

export namespace CashAdvance {
  export type PropertyKeys =
    | 'advanceAmount'
    | 'advanceId'
    | 'createdAt'
    | 'disbursedAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'reserveHeld'
    | 'settlementStatus'
    | 'swiftReference'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly reserveSettlements: ReserveSettlement.ObjectSet;
    readonly underwritingAssessment: $SingleLinkAccessor<UnderwritingAssessment>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvanceAmount'
     */
    readonly advanceAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AdvanceId'
     */
    readonly advanceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisbursedAt'
     */
    readonly disbursedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReserveHeld'
     */
    readonly reserveHeld: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettlementStatus'
     */
    readonly settlementStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SwiftReference'
     */
    readonly swiftReference: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CashAdvance, CashAdvance.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CashAdvance.Props = keyof CashAdvance.Props,
  > = $Osdk.Instance<CashAdvance, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CashAdvance.Props = keyof CashAdvance.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CashAdvance extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CashAdvance';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CashAdvance.ObjectSet;
    props: CashAdvance.Props;
    linksType: CashAdvance.Links;
    strictProps: CashAdvance.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CashAdvance';
    description: 'A governed cash advance disbursed to the seller against a purchased receivable.';
    displayName: 'Cash Advance';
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
      reserveSettlements: $ObjectMetadata.Link<ReserveSettlement, true>;
      underwritingAssessment: $ObjectMetadata.Link<UnderwritingAssessment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvanceAmount'
       */
      advanceAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdvanceId'
       */
      advanceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisbursedAt'
       */
      disbursedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReserveHeld'
       */
      reserveHeld: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementStatus'
       */
      settlementStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SwiftReference'
       */
      swiftReference: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CashAdvance';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CashAdvance = {
  type: 'object',
  apiName: 'CashAdvance',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CashAdvance',
  },
} satisfies CashAdvance & { internalDoNotUseMetadata: { rid: string } } as CashAdvance;
