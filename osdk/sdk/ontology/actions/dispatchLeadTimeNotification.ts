import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchLeadTimeNotification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    channel: {
      displayName: 'Channel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryStatus: {
      displayName: 'DeliveryStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    leadTimeMinutes: {
      displayName: 'LeadTimeMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    notificationId: {
      displayName: 'NotificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sentAt: {
      displayName: 'SentAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    subject: {
      displayName: 'Subject';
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
   * Creates and dispatches a lead-time warning notification via Resend or Twilio for upcoming critical events or governor decisions.
   */
  export interface Params {
    readonly channel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly leadTimeMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly notificationId: ActionParam.PrimitiveType<'string'>;

    readonly sentAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly subject: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and dispatches a lead-time warning notification via Resend or Twilio for upcoming critical events or governor decisions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchLeadTimeNotification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchLeadTimeNotification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates and dispatches a lead-time warning notification via Resend or Twilio for upcoming critical events or governor decisions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} channel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deliveryStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [leadTimeMinutes]
 * @param {ActionParam.PrimitiveType<"string">} notificationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [sentAt]
 * @param {ActionParam.PrimitiveType<"string">} subject
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchLeadTimeNotification extends ActionDefinition<dispatchLeadTimeNotification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchLeadTimeNotification';
    description: 'Creates and dispatches a lead-time warning notification via Resend or Twilio for upcoming critical events or governor decisions.';
    displayName: 'Dispatch Lead-Time Notification';
    modifiedEntities: {
      NotificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchLeadTimeNotification.ParamsDefinition;
    rid: 'ri.action.dispatch-lead-time-notification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-lead-time-notification';

    signatures: dispatchLeadTimeNotification.Signatures;
  };
  apiName: 'dispatchLeadTimeNotification';
  type: 'action';
  unsanitizedApiName: 'dispatch-lead-time-notification';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchLeadTimeNotification: dispatchLeadTimeNotification = {
  apiName: 'dispatchLeadTimeNotification',
  type: 'action',
  unsanitizedApiName: 'dispatch-lead-time-notification',
  osdkMetadata: $osdkMetadata,
};
