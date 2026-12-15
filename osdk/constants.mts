export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ma" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ma-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mamatchingstage" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMa" as const;
export const ONTOLOGY_DISPLAY_NAME = "M&A Matching Stage Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Matching stage of an M&A deal pipeline, modelling buyer-seller pairing, disclosure decisions, and the seven un-overridable governor rules that constrain every match." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ma-matching-stage-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DealRecord": "entityId",
  "BuyerProfile": "entityId",
  "SellerProfile": "entityId",
  "MatchProposal": "entityId",
  "GovernorRule": "entityId",
  "RolloutGate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-match": {
    "objectType": "MatchProposal",
    "primaryKey": "entityId"
  },
  "approve-governor-verdict": {
    "objectType": "MatchProposal",
    "primaryKey": "entityId"
  },
  "reject-governor-verdict": {
    "objectType": "MatchProposal",
    "primaryKey": "entityId"
  },
  "open-rollout-gate": {
    "objectType": "RolloutGate",
    "primaryKey": "entityId"
  },
  "register-buyer-profile": {
    "objectType": "BuyerProfile",
    "primaryKey": "entityId"
  },
  "update-deal-stage": {
    "objectType": "DealRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
