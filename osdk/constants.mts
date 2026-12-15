export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4210" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-421-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.roadrailconstructioncoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4210" as const;
export const ONTOLOGY_DISPLAY_NAME = "Road-Rail Construction Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for ISIC Rev.5 4210 road and railway construction project operations, where the Road-Rail Advisor proposes and the Road-Rail Governor hard-gates every action without equipme" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/road-rail-construction-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConstructionProject": "entityId",
  "WorkPhase": "entityId",
  "EquipmentDispatchProposal": "entityId",
  "SafetyConcern": "entityId",
  "OperatorIdentity": "entityId",
  "NotificationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-equipment-dispatch": {
    "objectType": "EquipmentDispatchProposal",
    "primaryKey": "entityId"
  },
  "file-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "advance-work-phase": {
    "objectType": "WorkPhase",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "dispatch-lead-time-notification": {
    "objectType": "NotificationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
