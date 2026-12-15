import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyComplianceEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dueDate: {
      displayName: 'DueDate';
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
    evidenceUrl: {
      displayName: 'EvidenceUrl';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    obligationStatus: {
      displayName: 'ObligationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    penaltyAmount: {
      displayName: 'PenaltyAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Mark a compliance obligation as independently verified by a governance body.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceUrl: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly obligationStatus: ActionParam.PrimitiveType<'string'>;

    readonly penaltyAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a compliance obligation as independently verified by a governance body.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyComplianceEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyComplianceEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a compliance obligation as independently verified by a governance body.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dueDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} evidenceUrl
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} obligationStatus
 * @param {ActionParam.PrimitiveType<"double">} [penaltyAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyComplianceEvidence extends ActionDefinition<verifyComplianceEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyComplianceEvidence';
    description: 'Mark a compliance obligation as independently verified by a governance body.';
    displayName: 'Verify Compliance Evidence';
    modifiedEntities: {
      ComplianceObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyComplianceEvidence.ParamsDefinition;
    rid: 'ri.action.verify-compliance-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-compliance-evidence';

    signatures: verifyComplianceEvidence.Signatures;
  };
  apiName: 'verifyComplianceEvidence';
  type: 'action';
  unsanitizedApiName: 'verify-compliance-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyComplianceEvidence: verifyComplianceEvidence = {
  apiName: 'verifyComplianceEvidence',
  type: 'action',
  unsanitizedApiName: 'verify-compliance-evidence',
  osdkMetadata: $osdkMetadata,
};
