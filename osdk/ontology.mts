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
  description: "Common governed interface for cloud-itonami/app-itonami-ma under ADR-2608130100 and ADR-0093.",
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

export const objDealRecord = defineObject({
  apiName: "DealRecord",
  displayName: "Deal Record",
  pluralDisplayName: "Deal Records",
  description: "A single M&A deal flowing through the pipeline, carrying the buyer and seller profiles and current stage status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dealName: str(),
    currentStage: str(),
    dealValueUsd: dbl(),
    isLocked: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuyerProfile = defineObject({
  apiName: "BuyerProfile",
  displayName: "Buyer Profile",
  pluralDisplayName: "Buyer Profiles",
  description: "A registered buyer entity with acquisition criteria, appetite signals, and eligibility flags used during matching.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buyerName: str(),
    acquisitionCriteria: str(),
    appetiteScore: dbl(),
    isEligible: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSellerProfile = defineObject({
  apiName: "SellerProfile",
  displayName: "Seller Profile",
  pluralDisplayName: "Seller Profiles",
  description: "A registered seller entity with listing parameters, valuation range, and disclosure constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sellerName: str(),
    listingParameters: str(),
    valuationRangeLow: dbl(),
    valuationRangeHigh: dbl(),
    isListed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatchProposal = defineObject({
  apiName: "MatchProposal",
  displayName: "Match Proposal",
  pluralDisplayName: "Match Proposals",
  description: "A proposed pairing of a buyer and seller within a deal, subject to governor approval and staged rollout.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedBuyerId: str(),
    proposedSellerId: str(),
    matchScore: dbl(),
    governorVerdict: str(),
    proposedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorRule = defineObject({
  apiName: "GovernorRule",
  displayName: "Governor Rule",
  pluralDisplayName: "Governor Rules",
  description: "One of the seven un-overridable rules enforced by the independent governor during matching.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleDescription: str(),
    isUnoverridable: bool(),
    enforcementOrder: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRolloutGate = defineObject({
  apiName: "RolloutGate",
  displayName: "Rollout Gate",
  pluralDisplayName: "Rollout Gates",
  description: "A staged rollout gate controlling whether matching results are released to downstream stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    gateStatus: str(),
    approvalThreshold: dbl(),
    isBypassable: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDealHasBuyer = defineLink({
  apiName: "dealHasBuyer",
  one: {
    object: objDealRecord,
    metadata: {
      apiName: "buyerProfiles",
      displayName: "buyerProfiles",
      pluralDisplayName: "buyerProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuyerProfile,
    metadata: {
      apiName: "deals",
      displayName: "deals",
      pluralDisplayName: "deals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDealHasSeller = defineLink({
  apiName: "dealHasSeller",
  one: {
    object: objDealRecord,
    metadata: {
      apiName: "sellerProfiles",
      displayName: "sellerProfiles",
      pluralDisplayName: "sellerProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSellerProfile,
    metadata: {
      apiName: "deals",
      displayName: "deals",
      pluralDisplayName: "deals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalPairsBuyerToSeller = defineLink({
  apiName: "proposalPairsBuyerToSeller",
  one: {
    object: objMatchProposal,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuyerProfile,
    metadata: {
      apiName: "buyerProfiles",
      displayName: "buyerProfiles",
      pluralDisplayName: "buyerProfiles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalPairsSellerToBuyer = defineLink({
  apiName: "proposalPairsSellerToBuyer",
  one: {
    object: objMatchProposal,
    metadata: {
      apiName: "proposalsViaProposalPairsSellerToBuyer",
      displayName: "proposalsViaProposalPairsSellerToBuyer",
      pluralDisplayName: "proposalsViaProposalPairsSellerToBuyer",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSellerProfile,
    metadata: {
      apiName: "sellerProfiles",
      displayName: "sellerProfiles",
      pluralDisplayName: "sellerProfiles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalEvaluatedByRule = defineLink({
  apiName: "proposalEvaluatedByRule",
  one: {
    object: objMatchProposal,
    metadata: {
      apiName: "evaluatingRules",
      displayName: "evaluatingRules",
      pluralDisplayName: "evaluatingRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorRule,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeMatch = defineCreateObjectAction({
  objectType: objMatchProposal,
  apiName: "propose-match",
  displayName: "Propose Match",
  description: "Creates a new match proposal pairing a buyer and seller within a deal, triggering governor evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedBuyerId: reqStr(),
    proposedSellerId: reqStr(),
    matchScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorVerdict = defineCreateObjectAction({
  objectType: objMatchProposal,
  apiName: "approve-governor-verdict",
  displayName: "Approve Governor Verdict",
  description: "Records the governor's approval of a match proposal after all seven un-overridable rules have been evaluated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedBuyerId: reqStr(),
    proposedSellerId: reqStr(),
    matchScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectGovernorVerdict = defineCreateObjectAction({
  objectType: objMatchProposal,
  apiName: "reject-governor-verdict",
  displayName: "Reject Governor Verdict",
  description: "Records the governor's rejection of a match proposal when any un-overridable rule is violated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedBuyerId: reqStr(),
    proposedSellerId: reqStr(),
    matchScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenRolloutGate = defineCreateObjectAction({
  objectType: objRolloutGate,
  apiName: "open-rollout-gate",
  displayName: "Open Rollout Gate",
  description: "Transitions a rollout gate from closed to open, releasing approved match proposals to downstream stages.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    gateStatus: reqStr(),
    approvalThreshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBuyerProfile = defineCreateObjectAction({
  objectType: objBuyerProfile,
  apiName: "register-buyer-profile",
  displayName: "Register Buyer Profile",
  description: "Registers a new buyer entity with acquisition criteria and eligibility flags for the matching stage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buyerName: reqStr(),
    acquisitionCriteria: reqStr(),
    appetiteScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateDealStage = defineCreateObjectAction({
  objectType: objDealRecord,
  apiName: "update-deal-stage",
  displayName: "Update Deal Stage",
  description: "Advances or updates the current pipeline stage for a deal record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dealName: reqStr(),
    currentStage: reqStr(),
    dealValueUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
