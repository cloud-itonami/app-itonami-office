<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-office — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-office-v1`
- **Display Name**: Office OOXML Graph Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `officeOoxmlGraphToRepositoryAnchor` -> `gov.RepositoryAnchor`, `officeOoxmlGraphToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 10 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `OoxmlPackage` (PK: `entityId`) — A Microsoft Office Open XML zip package (.pptx, .xlsx, .docx) registered for graph extraction and embedding.
- `OoxmlPart` (PK: `entityId`) — An individual zip entry within an OOXML package, representing a document part such as a slide, sheet, or section.
- `CausalGraph` (PK: `entityId`) — An EDN graph extracted from OOXML parts, representing document structure, relationships, and semantic edges.
- `EmbeddedPayload` (PK: `entityId`) — An ocz/causal.edn payload embedded back into an OOXML package for non-destructive round-trip storage.
- `VisualOutput` (PK: `entityId`) — A rendered graph visualization artifact (DOT, GraphML, or SVG) produced from a causal graph.
