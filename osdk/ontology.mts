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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4210 under ADR-2608130100 and ADR-0093.",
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

export const objConstructionProject = defineObject({
  apiName: "ConstructionProject",
  displayName: "Construction Project",
  pluralDisplayName: "Construction Projects",
  description: "A road or railway construction project tracked under ISIC 4210, representing the full scope of civil works coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectCode: str(),
    projectName: str(),
    isicCode: str(),
    startDate: ts(),
    endDate: ts(),
    budgetAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkPhase = defineObject({
  apiName: "WorkPhase",
  displayName: "Work Phase",
  pluralDisplayName: "Work Phases",
  description: "A discrete phase of construction work (e.g., earthworks, subgrade, ballast, track-laying, pavement) governed by the Road-Rail Governor's phase-transition rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseName: str(),
    status: str(),
    governorApprovalTimestamp: ts(),
    isBlocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentDispatchProposal = defineObject({
  apiName: "EquipmentDispatchProposal",
  displayName: "Equipment Dispatch Proposal",
  pluralDisplayName: "Equipment Dispatch Proposals",
  description: "A proposal-only record of potential heavy-equipment dispatch scheduling. The advisor may propose but never dispatch; the governor gates all proposals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalId: str(),
    equipmentType: str(),
    proposedWindowStart: ts(),
    proposedWindowEnd: ts(),
    governorDecision: str(),
    hasUnresolvedConcern: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety, traffic-control, or utility-locate concern that the Road-Rail Governor must resolve before any phase transition or dispatch proposal can proceed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernId: str(),
    concernCategory: str(),
    severity: str(),
    reportedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorIdentity = defineObject({
  apiName: "OperatorIdentity",
  displayName: "Operator Identity",
  pluralDisplayName: "Operator Identitys",
  description: "A qualified operator identity record used for authentication and audit-ledger attribution across all coordination actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    displayName: str(),
    licenseNumber: str(),
    lastActiveAt: ts(),
    accountActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNotificationRecord = defineObject({
  apiName: "NotificationRecord",
  displayName: "Notification Record",
  pluralDisplayName: "Notification Records",
  description: "An outbound notification (Resend/Twilio) dispatched by the Road-Rail Notify module for lead-time warnings, governor decisions, or concern escalations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    notificationId: str(),
    channel: str(),
    subject: str(),
    sentAt: ts(),
    deliveryStatus: str(),
    leadTimeMinutes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectHasWorkPhase = defineLink({
  apiName: "projectHasWorkPhase",
  one: {
    object: objConstructionProject,
    metadata: {
      apiName: "workPhases",
      displayName: "workPhases",
      pluralDisplayName: "workPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkPhase,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkPhaseHasEquipmentProposal = defineLink({
  apiName: "workPhaseHasEquipmentProposal",
  one: {
    object: objWorkPhase,
    metadata: {
      apiName: "equipmentProposals",
      displayName: "equipmentProposals",
      pluralDisplayName: "equipmentProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentDispatchProposal,
    metadata: {
      apiName: "parentPhase",
      displayName: "parentPhase",
      pluralDisplayName: "parentPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernBlocksPhase = defineLink({
  apiName: "safetyConcernBlocksPhase",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "blockedPhases",
      displayName: "blockedPhases",
      pluralDisplayName: "blockedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkPhase,
    metadata: {
      apiName: "concernSource",
      displayName: "concernSource",
      pluralDisplayName: "concernSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorFilesConcern = defineLink({
  apiName: "operatorFilesConcern",
  one: {
    object: objOperatorIdentity,
    metadata: {
      apiName: "filedConcerns",
      displayName: "filedConcerns",
      pluralDisplayName: "filedConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "filingOperator",
      displayName: "filingOperator",
      pluralDisplayName: "filingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasNotification = defineLink({
  apiName: "projectHasNotification",
  one: {
    object: objConstructionProject,
    metadata: {
      apiName: "notifications",
      displayName: "notifications",
      pluralDisplayName: "notifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNotificationRecord,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeEquipmentDispatch = defineCreateObjectAction({
  objectType: objEquipmentDispatchProposal,
  apiName: "propose-equipment-dispatch",
  displayName: "Propose Equipment Dispatch",
  description: "Creates a new proposal-only equipment dispatch record. The Road-Rail Advisor may propose but never dispatch; all proposals are hard-gated by the Road-Rail Governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    equipmentType: reqStr(),
    proposedWindowStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "file-safety-concern",
  displayName: "File Safety Concern",
  description: "Registers a new safety, traffic-control, or utility-locate concern. Unresolved concerns act as hard-gates blocking phase transitions and dispatch proposals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernId: reqStr(),
    concernCategory: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceWorkPhase = defineCreateObjectAction({
  objectType: objWorkPhase,
  apiName: "advance-work-phase",
  displayName: "Advance Work Phase",
  description: "Attempts to transition a work phase to the next status. The Road-Rail Governor validates site-verification, utility-locate, notification-lead-time, and unresolved-concern gates bef",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseCode: reqStr(),
    phaseName: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Marks a safety concern as resolved after verification. Only a qualified operator with appropriate authority may resolve a concern.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernId: reqStr(),
    concernCategory: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchLeadTimeNotification = defineCreateObjectAction({
  objectType: objNotificationRecord,
  apiName: "dispatch-lead-time-notification",
  displayName: "Dispatch Lead-Time Notification",
  description: "Creates and dispatches a lead-time warning notification via Resend or Twilio for upcoming critical events or governor decisions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    notificationId: reqStr(),
    channel: reqStr(),
    subject: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
