import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceWorkPhase {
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
    governorApprovalTimestamp: {
      displayName: 'GovernorApprovalTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isBlocked: {
      displayName: 'IsBlocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseCode: {
      displayName: 'PhaseCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Attempts to transition a work phase to the next status. The Road-Rail Governor validates site-verification, utility-locate, notification-lead-time, and unresolved-concern gates bef
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isBlocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseCode: ActionParam.PrimitiveType<'string'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Attempts to transition a work phase to the next status. The Road-Rail Governor validates site-verification, utility-locate, notification-lead-time, and unresolved-concern gates bef
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceWorkPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceWorkPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Attempts to transition a work phase to the next status. The Road-Rail Governor validates site-verification, utility-locate, notification-lead-time, and unresolved-concern gates bef
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [governorApprovalTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [isBlocked]
 * @param {ActionParam.PrimitiveType<"string">} phaseCode
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceWorkPhase extends ActionDefinition<advanceWorkPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceWorkPhase';
    description: 'Attempts to transition a work phase to the next status. The Road-Rail Governor validates site-verification, utility-locate, notification-lead-time, and unresolved-concern gates bef';
    displayName: 'Advance Work Phase';
    modifiedEntities: {
      WorkPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceWorkPhase.ParamsDefinition;
    rid: 'ri.action.advance-work-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-work-phase';

    signatures: advanceWorkPhase.Signatures;
  };
  apiName: 'advanceWorkPhase';
  type: 'action';
  unsanitizedApiName: 'advance-work-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceWorkPhase: advanceWorkPhase = {
  apiName: 'advanceWorkPhase',
  type: 'action',
  unsanitizedApiName: 'advance-work-phase',
  osdkMetadata: $osdkMetadata,
};
