import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordEnforcementAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedRuleCode: {
      displayName: 'AffectedRuleCode';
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
    eventDate: {
      displayName: 'EventDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    eventType: {
      displayName: 'EventType';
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
    isSignificant: {
      displayName: 'IsSignificant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    summaryText: {
      displayName: 'SummaryText';
      multiplicity: false;
      nullable: true;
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
   * Log an enforcement action or penalty against a member bank for rule non-compliance.
   */
  export interface Params {
    readonly affectedRuleCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly eventType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSignificant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly summaryText?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log an enforcement action or penalty against a member bank for rule non-compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordEnforcementAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordEnforcementAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log an enforcement action or penalty against a member bank for rule non-compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} affectedRuleCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} eventDate
 * @param {ActionParam.PrimitiveType<"string">} eventType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSignificant]
 * @param {ActionParam.PrimitiveType<"string">} [summaryText]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordEnforcementAction extends ActionDefinition<recordEnforcementAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordEnforcementAction';
    description: 'Log an enforcement action or penalty against a member bank for rule non-compliance.';
    displayName: 'Record Enforcement Action';
    modifiedEntities: {
      RegulatoryHistoryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordEnforcementAction.ParamsDefinition;
    rid: 'ri.action.record-enforcement-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-enforcement-action';

    signatures: recordEnforcementAction.Signatures;
  };
  apiName: 'recordEnforcementAction';
  type: 'action';
  unsanitizedApiName: 'record-enforcement-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordEnforcementAction: recordEnforcementAction = {
  apiName: 'recordEnforcementAction',
  type: 'action',
  unsanitizedApiName: 'record-enforcement-action',
  osdkMetadata: $osdkMetadata,
};
