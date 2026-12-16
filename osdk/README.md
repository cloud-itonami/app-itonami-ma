<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ma — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ma-v1`
- **Display Name**: M&A Matching Stage Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `maMatchingStageToRepositoryAnchor` -> `gov.RepositoryAnchor`, `maMatchingStageToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BuyerProfile` (PK: `entityId`) — A registered buyer entity with acquisition criteria, budget constraints, and eligibility flags used in the matching stage.
- `SellerProfile` (PK: `entityId`) — A registered seller entity with business metrics, asking price, and disclosure constraints.
- `MatchProposal` (PK: `entityId`) — A proposed pairing of a buyer and seller produced by the matching engine, subject to governor review.
- `GovernorRule` (PK: `entityId`) — An independent, un-overridable rule enforced by the matching governor to ensure compliance and fairness.
- `RolloutGate` (PK: `entityId`) — A staged rollout gate controlling the progression of match proposals from validation to execution.
- `DealRecord` (PK: `entityId`) — An active or completed M&A deal record tracking the lifecycle from proposal through closing.
