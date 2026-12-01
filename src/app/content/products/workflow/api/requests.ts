import type { ApiGroup } from '../../../types';
import {
  body,
  both,
  field,
  form,
  pageFields,
  pageNo,
  pageSize,
  path,
  query,
  requestId,
  stepId,
} from './shared';

export const requests: ApiGroup = {
  id: 'requests',
  icon: 'inbox',
  title: both('Requests'),
  endpoints: [
    {
      id: 'submit-request',
      method: 'POST',
      path: '/RequestActions/Template/FillRequest',
      title: both('Submit a request'),
      summary: both(
        'Submits a new request for a service, in the caller’s name. Get the form first to know its fields.',
      ),
      note: both(
        'Send every field of the form and no others, with an empty value for a field left blank. If the form changed in the meantime, the request isn’t submitted: get the form again.',
      ),
      auth: 'token',
      params: [
        body('processID', 'integer', true, 'The process.'),
        body(
          'formData',
          'object',
          true,
          'The answers: one entry per form field, keyed by its keyComposite.',
        ),
        body(
          'formData.{key}.value',
          'any',
          true,
          'The answer: text, number, list, file list or grid rows.',
        ),
        body('formData.{key}.isFile', 'boolean', false, 'true for a file field.'),
        body('formData.{key}.isGrid', 'boolean', false, 'true for a data grid or edit grid.'),
        body(
          'userOnBehalfID',
          'uuid',
          false,
          'The person the request is raised for. Needs Users: Act On Behalf, and the process must allow it. Can’t be used with an integration key.',
        ),
        body('subRequestId', 'integer', false, 'When the request answers a sub-request: its ID.'),
      ],
      request: `{
  "processID": 12,
  "formData": {
    "7a1f2c40-5d3e-4b86-9c11-0e6f5a2b8d01": {
      "value": "2026-12-01",
      "isFile": false,
      "isGrid": false
    },
    "7a1f2c40-5d3e-4b86-9c11-0e6f5a2b8d02": {
      "value": 5,
      "isFile": false,
      "isGrid": false
    }
  }
}`,
      response: `[
  { "key": "Response", "value": "Request has been Submitted Successfully." },
  { "key": "RequestId", "value": "1042" },
  { "key": "RequestCurrentStepId", "value": "5311" }
]`,
      fields: [
        field('Response', 'string', 'A message to show to people.'),
        field('RequestId', 'string', 'The new request’s ID.'),
        field('RequestCurrentStepId', 'string', 'The step the request is waiting at.'),
      ],
      otherResponses: [
        {
          label: '400',
          body: `{
  "Success": false,
  "Message": "This Process Is Already Deleted",
  "TraceId": "500157181cb06dbfcc3ad43c516bd6fc"
}`,
        },
        {
          label: '500',
          body: `{
  "Success": false,
  "Message": "there are change in form of this request",
  "TraceId": "d13a3421d4007ef925b00b850d06770b"
}`,
        },
      ],
    },
    {
      id: 'list-requests',
      method: 'GET',
      path: '/Request/SideBarRequests',
      title: both('List requests'),
      summary: both('Lists requests the user takes part in, with filters, sorting and paging.'),
      auth: 'token',
      params: [
        query(
          'requestSorting',
          'string',
          true,
          'Sort by RequestID, RequestTitle, RequesterName, Status, CreationDate, DueDate or Pirority (spelled this way).',
        ),
        query('sortOrder', 'string', false, 'Ascending or Descending.'),
        query(
          'requestCriteria',
          'string',
          false,
          'The list to read: All (default), MyRequests, OnBehalf, Pick, MakeAnAction, AssignedToYou, AssignedByYou, ManagedByYou, MakeAnUpdate, HoldedByYou, Escalated, Closed or Archive.',
        ),
        query(
          'requestStatus',
          'string',
          false,
          'Processing, Escalated, Completed, CancelledByApprover, CancelledByRequester, Rejected or Waiting. Separate several with commas.',
        ),
        query(
          'requestTypes',
          'string',
          false,
          'Manual, Bulk or GoogleForm. Separate several with commas.',
        ),
        query('processID', 'string', false, 'Process IDs, separated with commas.'),
        query('processName', 'string', false, 'Text in the service name.'),
        query('requesterID', 'string', false, 'Requester IDs, separated with commas.'),
        query('requesterName', 'string', false, 'Text in the requester’s name.'),
        query('requestID', 'integer', false, 'One request by its ID.'),
        query('requestCodeContains', 'string', false, 'Text in the request code.'),
        query('currentStep', 'string', false, 'Text in the current step’s name.'),
        query('createdFrom', 'date-time', false, 'Created on or after this time.'),
        query('createdTo', 'date-time', false, 'Created on or before this time.'),
        query('requestTags', 'string', false, 'Text in the user’s own tags.'),
        pageNo,
        pageSize,
      ],
      example:
        '/Request/SideBarRequests?requestCriteria=MyRequests&requestSorting=CreationDate&sortOrder=Descending&pageNo=0&pageSize=10',
      response: `{
  "fromTo": "0 to 10",
  "vmList": [
    {
      "requestID": 1042,
      "requestCode": "HR-LV-LV261129a9d36",
      "processTitle": "Leave request",
      "processPriority": "Normal",
      "requestStatus": 1,
      "requestStatusName": "Processing",
      "requestType": 0,
      "requestTypeName": "Manual",
      "currentStateID": 5311,
      "currentStep": "HR review",
      "requesterName": "Sara Ali",
      "createdBy": "Sara Ali",
      "creationDate": "2026-11-29T13:45:25.504Z",
      "requestDueDate": "2026-12-06T13:45:24.104Z",
      "modifiedBy": null,
      "lastModificationDate": null,
      "conclusion": "N/A",
      "requestTags": "",
      "subRequestId": null,
      "isPendingSubRequest": false,
      "isRequiredSubRequest": false,
      "canCancelSubRequest": false
    }
  ],
  "listCount": 1,
  "pageNo": 0,
  "pageSize": 10
}`,
      fields: [
        field('vmList[].requestID', 'integer', 'The request’s ID.'),
        field('vmList[].requestCode', 'string', 'The code shown to people.'),
        field('vmList[].processTitle', 'string', 'Service name.'),
        field(
          'vmList[].requestStatus',
          'integer',
          '1 Processing, 2 Escalated, 3 Completed, 4 Cancelled by approver, 5 Cancelled by requester, 6 Rejected, 7 Waiting.',
        ),
        field('vmList[].requestType', 'integer', '0 Manual, 1 Bulk, 2 Google Form.'),
        field('vmList[].currentStateID', 'integer | null', 'The current step’s ID.'),
        field('vmList[].currentStep', 'string', 'The current step’s name.'),
        field('vmList[].requestDueDate', 'date-time | null', 'When the request is due.'),
        ...pageFields,
      ],
      otherResponses: [
        {
          label: '500',
          body: `{
  "Success": false,
  "Message": "Invalid sorting option (Parameter 'requestSorting')",
  "TraceId": "453ac4cedbfaca6dac57592de90bb6f1"
}`,
        },
      ],
    },
    {
      id: 'get-request',
      method: 'GET',
      path: '/Request/{requestId}/GetRequestData',
      title: both('Get a request'),
      summary: both('Returns a request’s main details: status, requester, deadline and approver.'),
      auth: 'token',
      params: [requestId],
      example: '/Request/1042/GetRequestData',
      response: `{
  "requestID": 1042,
  "requestCode": "HR-LV-LV261129a9d36",
  "processTitle": "Leave request",
  "processPriority": "Normal",
  "requestStatus": "Processing",
  "requestType": "Manual",
  "requesterInfo": {
    "fullName": "Sara Ali",
    "email": "sara.ali@example.com",
    "mobile": "501234561",
    "countryCode": null,
    "userType": "Employee"
  },
  "requestDueDate": "2026-12-06T13:45:24.104Z",
  "slaUsedPercent": 0,
  "slaWorkingMinutes": 2400,
  "creationDate": "2026-11-29T13:45:25.504Z",
  "lastModificationDate": "2026-11-29T13:45:40.983Z",
  "joinedAs": ["Requester"],
  "approvalGroup": "HR approvers",
  "approvalGroupID": "8",
  "approver": null,
  "requestTags": [],
  "requestConclusion": null,
  "parentRequestId": null,
  "parentRequestStepID": null,
  "parentRequestTitle": null
}`,
      fields: [
        field('requestStatus', 'string', 'Status name, such as Processing or Completed.'),
        field('requesterInfo', 'object', 'The person the request is for.'),
        field('requestDueDate', 'date-time | null', 'When the request is due.'),
        field('slaUsedPercent', 'integer | null', 'Share of the working time already used.'),
        field('slaWorkingMinutes', 'integer | null', 'Working time allowed, in minutes.'),
        field('joinedAs', 'string[]', 'The caller’s part in the request, such as Requester.'),
        field('approvalGroup', 'string | null', 'The group the current step waits for.'),
        field('approver', 'string | null', 'The person the current step waits for.'),
        field('requestTags', 'string[]', 'The caller’s own tags.'),
        field('requestConclusion', 'object | null', 'The conclusion, its author and date.'),
        field('parentRequestId', 'string | null', 'For a sub-request: the request it belongs to.'),
      ],
      otherResponses: [
        {
          label: '400',
          body: `{
  "Success": false,
  "Message": "Value cannot be null. (Parameter 'Try To get Request But An Error Occured')",
  "TraceId": "4ed723fbee75a7489e48880e642aea23"
}`,
        },
      ],
    },
    {
      id: 'list-request-steps',
      method: 'GET',
      path: '/Request/{requestId}/Stages',
      title: both('List a request’s steps'),
      summary: both('Lists the steps the request has reached, who approves them and their result.'),
      auth: 'token',
      params: [requestId],
      example: '/Request/1042/Stages',
      response: `[
  {
    "requestStepID": 5310,
    "requestStepName": "Submit",
    "order": 1,
    "stateType": 1,
    "submitted": true,
    "submittedBy": "Approved By Sara Ali",
    "approved": true,
    "isCurrent": false,
    "approvers": ["Sara Ali"],
    "isGroupAssigned": false,
    "approvalGroupName": null,
    "assignedApproverName": null,
    "childs": []
  },
  {
    "requestStepID": 5311,
    "requestStepName": "HR review",
    "order": 2,
    "stateType": 2,
    "submitted": false,
    "submittedBy": "Queued",
    "approved": false,
    "isCurrent": true,
    "approvers": ["Huda Salem", "Omar Hassan"],
    "isGroupAssigned": true,
    "approvalGroupName": "HR approvers",
    "assignedApproverName": null,
    "childs": []
  }
]`,
      fields: [
        field('[].requestStepID', 'integer', 'The step’s ID. Use it as stepId in other calls.'),
        field('[].stateType', 'integer', '1 Submit, 2 Approval, 3 Complete, 4 Cancelled.'),
        field('[].submitted', 'boolean', 'Whether the step is finished.'),
        field('[].submittedBy', 'string', 'The step’s state in words.'),
        field('[].approved', 'boolean', 'Whether it was approved.'),
        field('[].isCurrent', 'boolean', 'Whether the request is waiting at it.'),
        field('[].approvers', 'string[] | null', 'Names of the people who can approve it.'),
        field('[].approvalGroupName', 'string | null', 'The approval group, if any.'),
      ],
    },
    {
      id: 'get-request-answers',
      method: 'GET',
      path: '/Request/{requestId}/{stepId}/GetStepFields',
      title: both('Get a request’s answers'),
      summary: both(
        'Returns the form answers and notes of each step that the caller is allowed to see.',
      ),
      auth: 'token',
      params: [requestId, stepId],
      example: '/Request/1042/5311/GetStepFields',
      response: `[
  {
    "stepId": 5310,
    "stepName": "Submit",
    "isSubmitted": true,
    "isCurrent": false,
    "fields": [
      {
        "key": "7a1f2c40-5d3e-4b86-9c11-0e6f5a2b8d01",
        "keyComposite": "7a1f2c40-5d3e-4b86-9c11-0e6f5a2b8d01",
        "type": "textfield",
        "label": "From",
        "input": true,
        "validate": { "required": true },
        "defaultValue": "2026-12-01",
        "disabled": true
      }
    ],
    "drafts": []
  }
]`,
      fields: [
        field('[].stepId', 'integer', 'The step’s ID.'),
        field('[].fields[].label', 'string', 'Field label.'),
        field('[].fields[].defaultValue', 'any', 'The answer.'),
        field(
          '[].fields[].value',
          'string',
          'For a note: its text. Notes have only label and value.',
        ),
        field('[].drafts', 'object[]', 'The caller’s saved drafts for the step.'),
      ],
    },
    {
      id: 'get-request-history',
      method: 'GET',
      path: '/Request/{requestId}/History',
      title: both('Get a request’s history'),
      summary: both('Returns everything that happened to the request, grouped by day.'),
      auth: 'token',
      params: [requestId],
      example: '/Request/1042/History',
      response: `[
  {
    "day": "2026-11-29T00:00:00Z",
    "records": [
      {
        "id": 14,
        "eventType": "Approve",
        "stepName": "HR review",
        "hour": "2026-11-29T13:45:39.658Z",
        "title": "Approve ( HR review )",
        "message": "Approved By Omar Hassan : Balance checked.",
        "automationAction": null,
        "failureReason": null,
        "failureStatus": null,
        "ruleRun": null
      }
    ]
  }
]`,
      fields: [
        field('[].day', 'date-time', 'The day, in the caller’s X-Time-Zone.'),
        field('[].records[].eventType', 'string', 'What happened, such as Approve or Pick.'),
        field('[].records[].stepName', 'string', 'The step it happened at.'),
        field('[].records[].hour', 'date-time', 'When it happened.'),
        field('[].records[].title', 'string', 'Short title.'),
        field('[].records[].message', 'string', 'Who did it, with their note.'),
        field('[].records[].failureReason', 'string | null', 'Why an automation failed.'),
      ],
    },
    {
      id: 'cancel-request',
      method: 'POST',
      path: '/RequestActions/{requestId}/{stepId}/CancelByRequester',
      title: both('Cancel a request'),
      summary: both(
        'Cancels the caller’s own request, when the current step lets the requester cancel.',
      ),
      auth: 'token',
      params: [requestId, stepId],
      example: '/RequestActions/1042/5311/CancelByRequester',
      response: `{
  "item1": "Request has been Cancelled.",
  "item2": 5314
}`,
      fields: [
        field('item1', 'string', 'A message to show to people.'),
        field('item2', 'integer', 'The cancelled step’s ID. Use it to reopen the request.'),
      ],
      otherResponses: [
        {
          label: '500',
          body: `{
  "Success": false,
  "Message": "This Request Is already cancelled",
  "TraceId": "ac2f0356db8fc210963b6a63bcd105ba"
}`,
        },
      ],
    },
    {
      id: 'reopen-request',
      method: 'POST',
      path: '/RequestActions/{requestId}/{stepId}/ReOpenRequest',
      title: both('Reopen a request'),
      summary: both('Reopens a request its requester cancelled. It goes back to an approval step.'),
      auth: 'token',
      params: [
        requestId,
        path('stepId', 'integer', true, 'The cancelled step, from the cancel response.'),
      ],
      example: '/RequestActions/1042/5314/ReOpenRequest',
      response: `{
  "key": "Request Re-Opened",
  "value": "5311"
}`,
      fields: [
        field('key', 'string', 'A message to show to people.'),
        field('value', 'string', 'The step the request is waiting at.'),
      ],
    },
    {
      id: 'set-request-conclusion',
      method: 'PUT',
      path: '/RequestActions/{requestId}/Conclusion',
      title: both('Set the conclusion'),
      summary: both(
        'Adds or replaces the request’s conclusion, which everyone who opens it can read. For request admins.',
      ),
      auth: 'token',
      params: [requestId, body('conclusion', 'string', true, 'The conclusion.')],
      example: '/RequestActions/1042/Conclusion',
      request: `{
  "conclusion": "Approved for five days."
}`,
      response: `{
  "success": true,
  "message": "Conclusion updated successfully",
  "conclusion": "Approved for five days."
}`,
      fields: [
        field('success', 'boolean', 'Whether it was saved.'),
        field('message', 'string', 'A message to show to people.'),
        field('conclusion', 'string', 'The saved conclusion.'),
      ],
    },
    {
      id: 'set-request-tags',
      method: 'PUT',
      path: '/RequestActions/{requestId}/Tag',
      title: both('Set tags'),
      summary: both('Replaces the caller’s own tags on the request. Nobody else sees them.'),
      auth: 'token',
      params: [requestId, body('tags', 'string', true, 'The tags, as one text.')],
      example: '/RequestActions/1042/Tag',
      request: `{
  "tags": "leave,urgent"
}`,
      response: `{
  "success": true,
  "message": "Tag updated successfully",
  "tag": "leave,urgent"
}`,
      fields: [
        field('success', 'boolean', 'Whether they were saved.'),
        field('message', 'string', 'A message to show to people.'),
        field('tag', 'string', 'The saved tags.'),
      ],
    },
  ],
};

export const bulkRequests: ApiGroup = {
  id: 'bulk-requests',
  icon: 'file',
  title: both('Bulk requests'),
  endpoints: [
    {
      id: 'download-bulk-template',
      method: 'GET',
      path: '/RequestActions/bulk-template/{processId}',
      title: both('Download the template'),
      summary: both(
        'Downloads the Excel template of a service, with one column per form field. Fill in one row per request.',
      ),
      auth: 'token',
      params: [path('processId', 'integer', true, 'A process that accepts bulk requests.')],
      example: '/RequestActions/bulk-template/12',
      response: `Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet

(Excel file: BulkTemplate_12.xlsx)`,
      otherResponses: [
        {
          label: '400',
          body: `{
  "Success": false,
  "Message": "This process has no form fields, so a bulk request template cannot be generated.",
  "TraceId": "c43f2a9b0fb019519983442221208efd"
}`,
        },
      ],
    },
    {
      id: 'upload-bulk-requests',
      method: 'POST',
      path: '/RequestActions/bulk-upload',
      title: both('Upload requests'),
      summary: both(
        'Uploads a filled-in template. The requests are raised in the background, in the caller’s name, and the result is emailed to them.',
      ),
      auth: 'token',
      params: [
        form('file', 'file (.xlsx)', true, 'The filled-in template.'),
        form('processId', 'integer', true, 'The process the template belongs to.'),
      ],
      request: `file=@BulkTemplate_12.xlsx
processId=12`,
      response: `{
  "success": true,
  "message": "File is Under Processing"
}`,
      fields: [
        field('success', 'boolean', 'Whether the file was accepted.'),
        field('message', 'string', 'A message to show to people.'),
      ],
      otherResponses: [
        {
          label: '400',
          body: `{
  "Success": false,
  "Message": "Empty files are not allowed.",
  "TraceId": "6689f9c22f0526c6b403e228a0a2b1d5"
}`,
        },
      ],
    },
  ],
};
