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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-6419-phl-bap under ADR-2608130100 and ADR-0093.",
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

export const objBapRegulatoryRule = defineObject({
  apiName: "BapRegulatoryRule",
  displayName: "BAP Regulatory Rule",
  pluralDisplayName: "BAP Regulatory Rules",
  description: "A self-regulatory rule or circular issued by the Bankers Association of the Philippines governing member banking institutions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    isMandatory: bool(),
    revisionCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBapMemberBank = defineObject({
  apiName: "BapMemberBank",
  displayName: "BAP Member Bank",
  pluralDisplayName: "BAP Member Banks",
  description: "A banking institution that is a member of the Bankers Association of the Philippines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bankName: str(),
    membershipTier: str(),
    registrationDate: ts(),
    complianceScore: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific obligation linking a member bank to a regulatory rule requiring adherence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationStatus: str(),
    dueDate: ts(),
    evidenceUrl: str(),
    penaltyAmount: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBapGovernanceBody = defineObject({
  apiName: "BapGovernanceBody",
  displayName: "BAP Governance Body",
  pluralDisplayName: "BAP Governance Bodys",
  description: "An internal committee or board within BAP responsible for rule-making, oversight, or enforcement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bodyName: str(),
    jurisdictionScope: str(),
    foundedDate: ts(),
    memberCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryHistoryEntry = defineObject({
  apiName: "RegulatoryHistoryEntry",
  displayName: "Regulatory History Entry",
  pluralDisplayName: "Regulatory History Entrys",
  description: "A historical record of rule changes, amendments, or enforcement actions within BAP.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventDate: ts(),
    eventType: str(),
    affectedRuleCode: str(),
    summaryText: str(),
    isSignificant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberBankObligations = defineLink({
  apiName: "memberBankObligations",
  one: {
    object: objBapMemberBank,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "memberBank",
      displayName: "memberBank",
      pluralDisplayName: "memberBank",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationForRule = defineLink({
  apiName: "obligationForRule",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "rules",
      displayName: "rules",
      pluralDisplayName: "rules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBapRegulatoryRule,
    metadata: {
      apiName: "obligation",
      displayName: "obligation",
      pluralDisplayName: "obligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceBodyOverseesRule = defineLink({
  apiName: "governanceBodyOverseesRule",
  one: {
    object: objBapGovernanceBody,
    metadata: {
      apiName: "overseenRules",
      displayName: "overseenRules",
      pluralDisplayName: "overseenRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBapRegulatoryRule,
    metadata: {
      apiName: "governanceBody",
      displayName: "governanceBody",
      pluralDisplayName: "governanceBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleHistoryEntries = defineLink({
  apiName: "ruleHistoryEntries",
  one: {
    object: objBapRegulatoryRule,
    metadata: {
      apiName: "historyEntries",
      displayName: "historyEntries",
      pluralDisplayName: "historyEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryHistoryEntry,
    metadata: {
      apiName: "rule",
      displayName: "rule",
      pluralDisplayName: "rule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceBodyEnforcesObligation = defineLink({
  apiName: "governanceBodyEnforcesObligation",
  one: {
    object: objBapGovernanceBody,
    metadata: {
      apiName: "enforcedObligations",
      displayName: "enforcedObligations",
      pluralDisplayName: "enforcedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "governanceBody",
      displayName: "governanceBody",
      pluralDisplayName: "governanceBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMemberBank = defineCreateObjectAction({
  objectType: objBapMemberBank,
  apiName: "register-member-bank",
  displayName: "Register Member Bank",
  description: "Create a new BAP member bank record with initial membership tier and registration date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bankName: reqStr(),
    membershipTier: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateObligationStatus = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "update-obligation-status",
  displayName: "Update Obligation Status",
  description: "Change the status of a compliance obligation and optionally attach evidence documentation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationStatus: reqStr(),
    dueDate: reqTs(),
    evidenceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueRegulatoryRule = defineCreateObjectAction({
  objectType: objBapRegulatoryRule,
  apiName: "issue-regulatory-rule",
  displayName: "Issue Regulatory Rule",
  description: "Publish a new BAP regulatory rule or circular with effective date and category.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordEnforcementAction = defineCreateObjectAction({
  objectType: objRegulatoryHistoryEntry,
  apiName: "record-enforcement-action",
  displayName: "Record Enforcement Action",
  description: "Log an enforcement action or penalty against a member bank for rule non-compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventDate: reqTs(),
    eventType: reqStr(),
    affectedRuleCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyComplianceEvidence = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "verify-compliance-evidence",
  displayName: "Verify Compliance Evidence",
  description: "Mark a compliance obligation as independently verified by a governance body.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationStatus: reqStr(),
    dueDate: reqTs(),
    evidenceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
