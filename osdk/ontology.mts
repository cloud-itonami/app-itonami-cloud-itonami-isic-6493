import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6493 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objReceivableIntake = defineObject({
  apiName: "ReceivableIntake",
  displayName: "Receivable Intake",
  pluralDisplayName: "Receivable Intakes",
  description: "A purchased account receivable (invoice) submitted by a seller for factoring under ISIC 6493.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invoiceNumber: str(),
    sellerId: str(),
    debtorId: str(),
    faceValue: dbl(),
    discountRate: dbl(),
    intakeTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvoiceVerification = defineObject({
  apiName: "InvoiceVerification",
  displayName: "Invoice Verification",
  pluralDisplayName: "Invoice Verifications",
  description: "Verification record covering invoice authenticity, duplicate-pledge check, and KYC validation for a receivable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationId: str(),
    authenticityScore: dbl(),
    duplicatePledgeFlag: bool(),
    kycStatus: str(),
    verifiedAt: ts(),
    verificationMethod: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUnderwritingAssessment = defineObject({
  apiName: "UnderwritingAssessment",
  displayName: "Underwriting Assessment",
  pluralDisplayName: "Underwriting Assessments",
  description: "Account-debtor underwriting record evaluating creditworthiness and risk for a receivable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    creditScore: int(),
    riskTier: str(),
    approvedAdvanceAmount: dbl(),
    assessedAt: ts(),
    governorDecision: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCashAdvance = defineObject({
  apiName: "CashAdvance",
  displayName: "Cash Advance",
  pluralDisplayName: "Cash Advances",
  description: "A governed cash advance disbursed to the seller against a purchased receivable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    advanceId: str(),
    advanceAmount: dbl(),
    disbursedAt: ts(),
    settlementStatus: str(),
    reserveHeld: bool(),
    swiftReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionRecord = defineObject({
  apiName: "CollectionRecord",
  displayName: "Collection Record",
  pluralDisplayName: "Collection Records",
  description: "Record of payment collected from the debtor against a purchased receivable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    collectionId: str(),
    collectedAmount: dbl(),
    collectedAt: ts(),
    paymentMethod: str(),
    partialPayment: bool(),
    daysPastDue: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReserveSettlement = defineObject({
  apiName: "ReserveSettlement",
  displayName: "Reserve Settlement",
  pluralDisplayName: "Reserve Settlements",
  description: "Governed reserve settlement record releasing or applying held reserves after receivable maturity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementId: str(),
    reserveAmount: dbl(),
    settledAt: ts(),
    settlementType: str(),
    governorApproval: bool(),
    auditLedgerHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkReceivableHasVerification = defineLink({
  apiName: "receivableHasVerification",
  one: {
    object: objReceivableIntake,
    metadata: {
      apiName: "verifications",
      displayName: "verifications",
      pluralDisplayName: "verifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvoiceVerification,
    metadata: {
      apiName: "receivable",
      displayName: "receivable",
      pluralDisplayName: "receivable",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReceivableHasUnderwriting = defineLink({
  apiName: "receivableHasUnderwriting",
  one: {
    object: objReceivableIntake,
    metadata: {
      apiName: "underwritingAssessments",
      displayName: "underwritingAssessments",
      pluralDisplayName: "underwritingAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUnderwritingAssessment,
    metadata: {
      apiName: "receivable",
      displayName: "receivable",
      pluralDisplayName: "receivable",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnderwritingEnablesAdvance = defineLink({
  apiName: "underwritingEnablesAdvance",
  one: {
    object: objUnderwritingAssessment,
    metadata: {
      apiName: "cashAdvances",
      displayName: "cashAdvances",
      pluralDisplayName: "cashAdvances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCashAdvance,
    metadata: {
      apiName: "underwritingAssessment",
      displayName: "underwritingAssessment",
      pluralDisplayName: "underwritingAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReceivableHasCollection = defineLink({
  apiName: "receivableHasCollection",
  one: {
    object: objReceivableIntake,
    metadata: {
      apiName: "collectionRecords",
      displayName: "collectionRecords",
      pluralDisplayName: "collectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionRecord,
    metadata: {
      apiName: "receivable",
      displayName: "receivable",
      pluralDisplayName: "receivable",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCashAdvanceTriggersSettlement = defineLink({
  apiName: "cashAdvanceTriggersSettlement",
  one: {
    object: objCashAdvance,
    metadata: {
      apiName: "reserveSettlements",
      displayName: "reserveSettlements",
      pluralDisplayName: "reserveSettlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReserveSettlement,
    metadata: {
      apiName: "cashAdvance",
      displayName: "cashAdvance",
      pluralDisplayName: "cashAdvance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitReceivableIntake = defineCreateObjectAction({
  objectType: objReceivableIntake,
  apiName: "submit-receivable-intake",
  displayName: "Submit Receivable Intake",
  description: "Create a new receivable intake record when a seller submits an invoice for factoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    sellerId: reqStr(),
    debtorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunInvoiceVerification = defineCreateObjectAction({
  objectType: objInvoiceVerification,
  apiName: "run-invoice-verification",
  displayName: "Run Invoice Verification",
  description: "Execute automated invoice authenticity, duplicate-pledge, and KYC verification pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationId: reqStr(),
    authenticityScore: reqDbl(),
    duplicatePledgeFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveUnderwriting = defineCreateObjectAction({
  objectType: objUnderwritingAssessment,
  apiName: "approve-underwriting",
  displayName: "Approve Underwriting",
  description: "Record the governor-approved underwriting decision for a receivable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentId: reqStr(),
    creditScore: reqInt(),
    riskTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDisburseCashAdvance = defineCreateObjectAction({
  objectType: objCashAdvance,
  apiName: "disburse-cash-advance",
  displayName: "Disburse Cash Advance",
  description: "Execute a governed cash advance disbursement to the seller against an approved receivable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    advanceId: reqStr(),
    advanceAmount: reqDbl(),
    disbursedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCollection = defineCreateObjectAction({
  objectType: objCollectionRecord,
  apiName: "record-collection",
  displayName: "Record Collection",
  description: "Log a payment collected from the debtor against a purchased receivable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    collectionId: reqStr(),
    collectedAmount: reqDbl(),
    collectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteReserveSettlement = defineCreateObjectAction({
  objectType: objReserveSettlement,
  apiName: "execute-reserve-settlement",
  displayName: "Execute Reserve Settlement",
  description: "Settle held reserves after receivable maturity with governor approval and audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementId: reqStr(),
    reserveAmount: reqDbl(),
    settledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
