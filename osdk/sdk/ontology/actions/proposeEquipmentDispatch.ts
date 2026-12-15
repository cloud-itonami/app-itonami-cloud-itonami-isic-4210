import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeEquipmentDispatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentType: {
      displayName: 'EquipmentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    hasUnresolvedConcern: {
      displayName: 'HasUnresolvedConcern';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedWindowEnd: {
      displayName: 'ProposedWindowEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    proposedWindowStart: {
      displayName: 'ProposedWindowStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new proposal-only equipment dispatch record. The Road-Rail Advisor may propose but never dispatch; all proposals are hard-gated by the Road-Rail Governor.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision?: ActionParam.PrimitiveType<'string'> | null;

    readonly hasUnresolvedConcern?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly proposedWindowEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly proposedWindowStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new proposal-only equipment dispatch record. The Road-Rail Advisor may propose but never dispatch; all proposals are hard-gated by the Road-Rail Governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeEquipmentDispatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeEquipmentDispatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new proposal-only equipment dispatch record. The Road-Rail Advisor may propose but never dispatch; all proposals are hard-gated by the Road-Rail Governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorDecision]
 * @param {ActionParam.PrimitiveType<"boolean">} [hasUnresolvedConcern]
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposedWindowEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedWindowStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeEquipmentDispatch extends ActionDefinition<proposeEquipmentDispatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeEquipmentDispatch';
    description: 'Creates a new proposal-only equipment dispatch record. The Road-Rail Advisor may propose but never dispatch; all proposals are hard-gated by the Road-Rail Governor.';
    displayName: 'Propose Equipment Dispatch';
    modifiedEntities: {
      EquipmentDispatchProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeEquipmentDispatch.ParamsDefinition;
    rid: 'ri.action.propose-equipment-dispatch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-equipment-dispatch';

    signatures: proposeEquipmentDispatch.Signatures;
  };
  apiName: 'proposeEquipmentDispatch';
  type: 'action';
  unsanitizedApiName: 'propose-equipment-dispatch';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeEquipmentDispatch: proposeEquipmentDispatch = {
  apiName: 'proposeEquipmentDispatch',
  type: 'action',
  unsanitizedApiName: 'propose-equipment-dispatch',
  osdkMetadata: $osdkMetadata,
};
