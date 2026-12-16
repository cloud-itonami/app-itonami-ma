import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBuyerProfile = defineObject({
  apiName: "BuyerProfile",
  displayName: "Buyer Profile",
  pluralDisplayName: "Buyer Profiles",
  description: "A registered buyer entity with acquisition criteria, budget constraints, and eligibility flags used in the matching stage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organizationName: str(),
    targetSector: str(),
    budgetCeiling: dbl(),
    isEligible: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSellerProfile = defineObject({
  apiName: "SellerProfile",
  displayName: "Seller Profile",
  pluralDisplayName: "Seller Profiles",
  description: "A registered seller entity with business metrics, asking price, and disclosure constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organizationName: str(),
    askingPrice: dbl(),
    ebitdaMultiple: dbl(),
    disclosureLevel: str(),
    listedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatchProposal = defineObject({
  apiName: "MatchProposal",
  displayName: "Match Proposal",
  pluralDisplayName: "Match Proposals",
  description: "A proposed pairing of a buyer and seller produced by the matching engine, subject to governor review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    confidenceScore: dbl(),
    proposedDealValue: dbl(),
    governorVerdict: str(),
    proposedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorRule = defineObject({
  apiName: "GovernorRule",
  displayName: "Governor Rule",
  pluralDisplayName: "Governor Rules",
  description: "An independent, un-overridable rule enforced by the matching governor to ensure compliance and fairness.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleDescription: str(),
    isEnforced: bool(),
    overridable: bool(),
    lastEvaluatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRolloutGate = defineObject({
  apiName: "RolloutGate",
  displayName: "Rollout Gate",
  pluralDisplayName: "Rollout Gates",
  description: "A staged rollout gate controlling the progression of match proposals from validation to execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateStage: str(),
    openedAt: ts(),
    closedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDealRecord = defineObject({
  apiName: "DealRecord",
  displayName: "Deal Record",
  pluralDisplayName: "Deal Records",
  description: "An active or completed M&A deal record tracking the lifecycle from proposal through closing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dealStage: str(),
    finalDealValue: dbl(),
    isClosed: bool(),
    openedAt: ts(),
    lastStageChangeAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBuyerProposedMatch = defineLink({
  apiName: "buyerProposedMatch",
  one: {
    object: objBuyerProfile,
    metadata: {
      apiName: "proposedMatches",
      displayName: "proposedMatches",
      pluralDisplayName: "proposedMatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatchProposal,
    metadata: {
      apiName: "originatingBuyer",
      displayName: "originatingBuyer",
      pluralDisplayName: "originatingBuyer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSellerProposedMatch = defineLink({
  apiName: "sellerProposedMatch",
  one: {
    object: objSellerProfile,
    metadata: {
      apiName: "proposedMatches",
      displayName: "proposedMatches",
      pluralDisplayName: "proposedMatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatchProposal,
    metadata: {
      apiName: "originatingSeller",
      displayName: "originatingSeller",
      pluralDisplayName: "originatingSeller",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorEvaluatedProposal = defineLink({
  apiName: "governorEvaluatedProposal",
  one: {
    object: objGovernorRule,
    metadata: {
      apiName: "evaluatedProposals",
      displayName: "evaluatedProposals",
      pluralDisplayName: "evaluatedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatchProposal,
    metadata: {
      apiName: "governingRule",
      displayName: "governingRule",
      pluralDisplayName: "governingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalBecameDeal = defineLink({
  apiName: "proposalBecameDeal",
  one: {
    object: objMatchProposal,
    metadata: {
      apiName: "resultingDeals",
      displayName: "resultingDeals",
      pluralDisplayName: "resultingDeals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDealRecord,
    metadata: {
      apiName: "sourceProposal",
      displayName: "sourceProposal",
      pluralDisplayName: "sourceProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateControlsProposal = defineLink({
  apiName: "gateControlsProposal",
  one: {
    object: objRolloutGate,
    metadata: {
      apiName: "controlledProposals",
      displayName: "controlledProposals",
      pluralDisplayName: "controlledProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatchProposal,
    metadata: {
      apiName: "governingGate",
      displayName: "governingGate",
      pluralDisplayName: "governingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "maMatchingStageToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "maMatchingStageGovernedRecords",
      displayName: "maMatchingStageGovernedRecords",
      pluralDisplayName: "maMatchingStageGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuyerProfile,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "maMatchingStageToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "maMatchingStageDomainItems",
      displayName: "maMatchingStageDomainItems",
      pluralDisplayName: "maMatchingStageDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuyerProfile,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterBuyerProfile = defineCreateObjectAction({
  objectType: objBuyerProfile,
  apiName: "register-buyer-profile",
  displayName: "Register Buyer Profile",
  description: "Creates a new buyer profile with eligibility screening and budget constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    organizationName: reqStr(),
    targetSector: reqStr(),
    budgetCeiling: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeMatch = defineCreateObjectAction({
  objectType: objMatchProposal,
  apiName: "propose-match",
  displayName: "Propose Match",
  description: "Generates a match proposal pairing a buyer and seller with a confidence score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    confidenceScore: reqDbl(),
    proposedDealValue: reqDbl(),
    governorVerdict: reqStr(),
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
  description: "Records an APPROVED governor verdict on a match proposal after rule evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    confidenceScore: reqDbl(),
    proposedDealValue: reqDbl(),
    governorVerdict: reqStr(),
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
  description: "Records a REJECTED governor verdict on a match proposal, blocking deal progression.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    confidenceScore: reqDbl(),
    proposedDealValue: reqDbl(),
    governorVerdict: reqStr(),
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
  description: "Opens a rollout gate at the specified stage to allow match proposals to proceed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateStage: reqStr(),
    openedAt: reqTs(),
    closedAt: reqTs(),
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
  description: "Advances or updates the current stage of an active deal record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dealStage: reqStr(),
    finalDealValue: reqDbl(),
    isClosed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
