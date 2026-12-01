import type { ApiField, ApiGroup } from '../../../types';
import { body, both, field, path, requestId, stepId } from './shared';

/** Approve, not approve and cancel answer with the request as it is afterwards. */
const actionFields: readonly ApiField[] = [
  field('message', 'string', 'A message to show to people.'),
  field('requestId', 'integer', 'The request.'),
  field('currentStepId', 'integer', 'The step the request is at now.'),
  field('requestData', 'object', 'The request, as in Get a request.'),
  field('enabledActions', 'string[]', 'What the caller can do next.'),
  field('stepMeta', 'object', 'The current step and the state of each step.'),
  field('stepFields', 'object[]', 'The answers, as in Get a request’s answers.'),
];

const message: readonly ApiField[] = [field('[0]', 'string', 'A message to show to people.')];

const actionResponse = (text: string, step: number, status: string) => `{
  "message": "${text}",
  "requestId": 1042,
  "currentStepId": ${step},
  "requestData": {
    "requestID": 1042,
    "requestStatus": "${status}",
    "...": "..."
  },
  "enabledActions": [],
  "stepMeta": {
    "currentStep": { "currentStepID": ${step}, "...": "..." },
    "stepData": []
  },
  "stepFields": []
}`;

const checklist = body(
  'requestStepTasksVM',
  'object[]',
  false,
  'The step’s check list: requestStateTaskID and checked for each item.',
);

const finished = {
  label: '400',
  body: `{
  "Success": false,
  "Message": "This step is already finishsed",
  "TraceId": "880ee28042a42e1f82b5da8b664562b9"
}`,
};

export const approvals: ApiGroup = {
  id: 'approvals',
  icon: 'check',
  title: both('Approvals'),
  endpoints: [
    {
      id: 'list-available-actions',
      method: 'GET',
      path: '/Request/{requestId}/{stepId}/GetEnabledActions',
      title: both('List available actions'),
      summary: both(
        'Lists what the caller can do on a step right now. Call it before any of the actions below.',
      ),
      note: both(
        'Approvals are made in the name of the person who signs in. Call them with that person’s access token rather than an integration key.',
      ),
      auth: 'token',
      params: [requestId, stepId],
      example: '/Request/1042/5311/GetEnabledActions',
      response: `[
  "MakeAnAction",
  "UnPickAsApprover"
]`,
      fields: [
        field('PickAsApprover', 'string', 'Pick up the step.'),
        field('UnPickAsApprover', 'string', 'Release the step.'),
        field('MakeAnAction', 'string', 'Approve the step.'),
        field('DeclineByApprover', 'string', 'Not approve the step.'),
        field('CancelByApprover', 'string', 'Cancel the request from the step.'),
        field('AssignToApprover', 'string', 'Assign the step, as a request admin.'),
        field('ConfirmAssignmentAsApprover', 'string', 'Accept a step assigned to you.'),
        field('DeclineAssignmentAsApprover', 'string', 'Turn down a step assigned to you.'),
        field('CancelByRequester', 'string', 'Cancel your own request.'),
        field('ReOpenByRequester', 'string', 'Reopen your own cancelled request.'),
      ],
      otherResponses: [
        {
          label: '403',
          body: `{
  "Success": false,
  "Message": "User 9e03cfdc-6007-4be7-9bf2-43a7534632f8 has no recognised role on request 1042.",
  "TraceId": "08b213361ef274110b6bf473c3417a47"
}`,
        },
      ],
    },
    {
      id: 'pick-up-step',
      method: 'POST',
      path: '/RequestActions/{requestId}/{stepId}/PickUpAsApprover',
      title: both('Pick up a step'),
      summary: both('Takes a step that waits for an approval group, so the caller can act on it.'),
      auth: 'token',
      params: [requestId, stepId],
      example: '/RequestActions/1042/5311/PickUpAsApprover',
      response: `[
  "Request has been Picked."
]`,
      fields: message,
      otherResponses: [
        {
          label: '400',
          body: `{
  "Success": false,
  "Message": "This Step Is already Picked",
  "TraceId": "297af0cd39d8143e05e33ddfb9a4e7be"
}`,
        },
      ],
    },
    {
      id: 'release-step',
      method: 'POST',
      path: '/RequestActions/{requestId}/{stepId}/UnPickAsApprover',
      title: both('Release a step'),
      summary: both('Gives a picked-up step back to its approval group.'),
      auth: 'token',
      params: [requestId, stepId],
      example: '/RequestActions/1042/5311/UnPickAsApprover',
      response: `[
  "Request had been UnPicked Successfully."
]`,
      fields: message,
    },
    {
      id: 'approve-step',
      method: 'POST',
      path: '/RequestActions/Approve',
      title: both('Approve a step'),
      summary: both('Approves the current step. The request moves on to the next one.'),
      auth: 'token',
      params: [
        body('requestId', 'integer', true, 'The request.'),
        body('currentStepId', 'integer', true, 'The request’s current step.'),
        body(
          'formData',
          'object',
          true,
          'Answers to the step’s own form, as in Submit a request. {} when it has none.',
        ),
        body('note', 'string', false, 'A note, shown in the request’s history.'),
        checklist,
      ],
      request: `{
  "requestId": 1042,
  "currentStepId": 5311,
  "formData": {},
  "note": "Balance checked."
}`,
      response: actionResponse('Step has been approved successfully', 5312, 'Processing'),
      fields: actionFields,
      otherResponses: [finished],
    },
    {
      id: 'not-approve-step',
      method: 'POST',
      path: '/RequestActions/NotApprove',
      title: both('Not approve a step'),
      summary: both(
        'Closes the current step as not approved. The request isn’t rejected: it follows the route the process sets.',
      ),
      auth: 'token',
      params: [
        body('requestId', 'integer', true, 'The request.'),
        body('currentStepId', 'integer', true, 'The request’s current step.'),
        body('note', 'string', false, 'The reason, shown in the request’s history.'),
        checklist,
      ],
      request: `{
  "requestId": 1042,
  "currentStepId": 5312,
  "note": "Please choose other dates."
}`,
      response: actionResponse('Request has been not approved successfully.', 5313, 'Completed'),
      fields: actionFields,
      otherResponses: [finished],
    },
    {
      id: 'cancel-as-approver',
      method: 'POST',
      path: '/RequestActions/CancelByApprover',
      title: both('Cancel as approver'),
      summary: both(
        'Ends the request from the current step, when the step lets its approver cancel.',
      ),
      auth: 'token',
      params: [
        body('requestId', 'integer', true, 'The request.'),
        body('currentStepId', 'integer', true, 'The request’s current step.'),
        body('note', 'string', false, 'The reason, shown in the request’s history.'),
        body('customerNote', 'string', false, 'A note for the requester, when they’re a customer.'),
        checklist,
      ],
      request: `{
  "requestId": 1042,
  "currentStepId": 5311,
  "note": "Duplicate request."
}`,
      response: actionResponse('Request has been Cancelled.', 5314, 'CancelledByApprover'),
      fields: actionFields,
    },
    {
      id: 'list-assignees',
      method: 'GET',
      path: '/Request/{requestId}/{stepId}/GetAssignedToUsers',
      title: both('List assignees'),
      summary: both('Lists the people the step can be assigned to.'),
      auth: 'token',
      params: [requestId, stepId],
      example: '/Request/1042/5311/GetAssignedToUsers',
      response: `[
  {
    "key": "1165f7bb-5f3a-4b57-9fbb-245521394fb4",
    "value": "Huda Salem"
  },
  {
    "key": "b02f896f-7db9-4fd9-bd59-b60cd7c72ee2",
    "value": "Omar Hassan"
  }
]`,
      fields: [
        field('[].key', 'uuid', 'The user’s ID.'),
        field('[].value', 'string', 'The user’s name.'),
      ],
    },
    {
      id: 'assign-step',
      method: 'POST',
      path: '/RequestActions/{requestId}/{stepId}/AssignToApprover/{userId}',
      title: both('Assign a step'),
      summary: both(
        'Assigns a step nobody has picked up to a member of its approval group. For request admins.',
      ),
      auth: 'token',
      params: [requestId, stepId, path('userId', 'uuid', true, 'The person, from List assignees.')],
      example: '/RequestActions/1042/5311/AssignToApprover/b02f896f-7db9-4fd9-bd59-b60cd7c72ee2',
      response: `[
  "Request had been Assigned Successfully."
]`,
      fields: message,
      otherResponses: [
        {
          label: '500',
          body: `{
  "Success": false,
  "Message": "You cannot assign this step",
  "TraceId": "e339225fd09a5b4a5685e324a5b0ee7d"
}`,
        },
      ],
    },
    {
      id: 'reply-to-assignment',
      method: 'POST',
      path: '/RequestActions/{requestId}/{stepId}/ReplyToAssignmentAsApprover/{accept}',
      title: both('Reply to an assignment'),
      summary: both('Accepts or turns down a step assigned to the caller.'),
      auth: 'token',
      params: [
        requestId,
        stepId,
        path('accept', 'boolean', true, 'true to accept it, false to turn it down.'),
      ],
      example: '/RequestActions/1042/5311/ReplyToAssignmentAsApprover/true',
      response: `[
  "Request has been Assigned To You Successfully"
]`,
      fields: message,
    },
  ],
};
