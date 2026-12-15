import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReceivableIntake } from './ReceivableIntake.js';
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

export namespace InvoiceVerification {
  export type PropertyKeys =
    | 'authenticityScore'
    | 'createdAt'
    | 'duplicatePledgeFlag'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'kycStatus'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationId'
    | 'verificationMethod'
    | 'verifiedAt';

  export interface Links {
    readonly receivable: $SingleLinkAccessor<ReceivableIntake>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthenticityScore'
     */
    readonly authenticityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DuplicatePledgeFlag'
     */
    readonly duplicatePledgeFlag: $PropType['boolean'] | undefined;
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
     *   display name: 'KycStatus'
     */
    readonly kycStatus: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerificationId'
     */
    readonly verificationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationMethod'
     */
    readonly verificationMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<InvoiceVerification, InvoiceVerification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InvoiceVerification.Props = keyof InvoiceVerification.Props,
  > = $Osdk.Instance<InvoiceVerification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InvoiceVerification.Props = keyof InvoiceVerification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InvoiceVerification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InvoiceVerification';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InvoiceVerification.ObjectSet;
    props: InvoiceVerification.Props;
    linksType: InvoiceVerification.Links;
    strictProps: InvoiceVerification.StrictProps;
    requiredProps: 'entityId';
    apiName: 'InvoiceVerification';
    description: 'Verification record covering invoice authenticity, duplicate-pledge check, and KYC validation for a receivable.';
    displayName: 'Invoice Verification';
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
      receivable: $ObjectMetadata.Link<ReceivableIntake, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthenticityScore'
       */
      authenticityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DuplicatePledgeFlag'
       */
      duplicatePledgeFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'KycStatus'
       */
      kycStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerificationId'
       */
      verificationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationMethod'
       */
      verificationMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.InvoiceVerification';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const InvoiceVerification = {
  type: 'object',
  apiName: 'InvoiceVerification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InvoiceVerification',
  },
} satisfies InvoiceVerification & { internalDoNotUseMetadata: { rid: string } } as InvoiceVerification;
