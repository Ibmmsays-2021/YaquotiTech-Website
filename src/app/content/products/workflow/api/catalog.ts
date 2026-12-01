import type { ApiGroup } from '../../../types';
import { both, field, path, query } from './shared';

export const catalog: ApiGroup = {
  id: 'service-catalog',
  icon: 'layers',
  title: both('Service catalog'),
  endpoints: [
    {
      id: 'list-categories',
      method: 'GET',
      path: '/WFCategory/AsRequester',
      title: both('List categories'),
      summary: both('Lists the categories that hold services the user can request.'),
      note: both(
        'With an integration key, the category and sub category lists are empty, because a key isn’t a member of any user group. Call the other endpoints with the IDs you need.',
      ),
      auth: 'token',
      response: `[
  {
    "id": 1,
    "name": "Human Resources",
    "initials": "HR",
    "description": "Requests for the HR team",
    "imageURL": "",
    "subCategoryCount": 1,
    "createdBy": "Nora Khalid",
    "creationDate": "2026-11-29T13:39:41.614Z",
    "modifiedBy": "Nora Khalid",
    "lastModificationDate": "2026-11-29T13:39:41.614Z"
  }
]`,
      fields: [
        field('[].id', 'integer', 'The category’s ID.'),
        field('[].name', 'string', 'Category name.'),
        field('[].subCategoryCount', 'integer', 'Number of sub categories.'),
      ],
    },
    {
      id: 'list-sub-categories',
      method: 'GET',
      path: '/WFSubCategory/GetAllAsRequester',
      title: both('List sub categories'),
      summary: both('Lists the sub categories of a category.'),
      auth: 'token',
      params: [query('categoryID', 'integer', true, 'The category.')],
      example: '/WFSubCategory/GetAllAsRequester?categoryID=1',
      response: `{
  "categoryID": 1,
  "categoryName": "Human Resources",
  "subcategories": [
    {
      "id": 1,
      "name": "Leave",
      "initials": "LV",
      "description": null,
      "imageURL": "",
      "isDeleted": false,
      "createdBy": "Nora Khalid",
      "creationDate": "2026-11-29T13:39:41.687Z",
      "modifiedBy": "Nora Khalid",
      "lastModificationDate": "2026-11-29T13:39:41.687Z"
    }
  ]
}`,
      fields: [
        field('categoryID', 'integer', 'The category’s ID.'),
        field('categoryName', 'string', 'Category name.'),
        field('subcategories[].id', 'integer', 'The sub category’s ID.'),
        field('subcategories[].name', 'string', 'Sub category name.'),
      ],
    },
    {
      id: 'list-services',
      method: 'GET',
      path: '/WFProcess/ProcessListAsRequester',
      title: both('List services'),
      summary: both('Lists the services (processes) of a sub category.'),
      auth: 'token',
      params: [query('subCategoryID', 'integer', true, 'The sub category.')],
      example: '/WFProcess/ProcessListAsRequester?subCategoryID=1',
      response: `{
  "categoryID": 1,
  "categoryName": "Human Resources",
  "subCategoryID": 1,
  "subCategoryName": "Leave",
  "processes": [
    {
      "id": 12,
      "title": "Leave request",
      "description": "Ask for annual leave",
      "isValid": true,
      "isHolded": false,
      "isSubRequest": false,
      "stepsCount": 2,
      "duration": "5d 0h 0m",
      "startHoldTime": null,
      "endHoldTime": null,
      "createdBy": "Nora Khalid",
      "creationDate": "2026-11-29T13:39:42.523Z",
      "modifiedBy": "Nora Khalid",
      "lastModificationDate": "2026-11-29T13:39:42.523Z"
    }
  ]
}`,
      fields: [
        field('processes[].id', 'integer', 'The process ID, used to submit a request.'),
        field('processes[].title', 'string', 'Service name.'),
        field('processes[].isValid', 'boolean', 'Whether the process is ready for requests.'),
        field(
          'processes[].isHolded',
          'boolean',
          'Whether the process is on hold. Requests can’t be submitted while it is.',
        ),
        field('processes[].stepsCount', 'integer', 'Number of steps.'),
        field('processes[].duration', 'string', 'Expected time to finish a request.'),
        field('processes[].startHoldTime', 'date-time | null', 'When the hold starts.'),
        field('processes[].endHoldTime', 'date-time | null', 'When the hold ends.'),
      ],
    },
    {
      id: 'list-all-services',
      method: 'GET',
      path: '/WFCategory/getSearchListAsRequester',
      title: both('List all services'),
      summary: both(
        'Lists every service the user can request in one call, for a search box or a menu.',
      ),
      auth: 'token',
      response: `[
  {
    "processName": "Leave request",
    "category": "Human Resources",
    "subCategory": "Leave",
    "categoryId": 1,
    "subCategoryId": 1,
    "processId": 12
  }
]`,
      fields: [
        field('[].processId', 'integer', 'The process ID.'),
        field('[].processName', 'string', 'Service name.'),
        field('[].category', 'string', 'Category name.'),
        field('[].subCategory', 'string', 'Sub category name.'),
      ],
    },
    {
      id: 'get-service-form',
      method: 'GET',
      path: '/Request/Template/FillRequest/{processId}',
      title: both('Get a service’s form'),
      summary: both(
        'Returns the request form of a service. Use each field’s keyComposite as its key when you submit a request.',
      ),
      auth: 'token',
      params: [path('processId', 'integer', true, 'The process.')],
      example: '/Request/Template/FillRequest/12',
      response: `{
  "processID": 12,
  "processStageID": 40,
  "processName": "Leave request",
  "processDescription": "Ask for annual leave",
  "categoryID": 1,
  "categoryName": "Human Resources",
  "subCategoryID": 1,
  "subCategoryName": "Leave",
  "timeZoneLabel": "(UTC+02:00) Cairo",
  "onBehalfRequest": false,
  "isBulk": true,
  "currenUserId": "dccd62b0-dab6-477d-a652-a66237b4e8c8",
  "maxNumDuplicationForm": 0,
  "stepID": 0,
  "drafts": [],
  "components": [
    {
      "key": "7a1f2c40-5d3e-4b86-9c11-0e6f5a2b8d01",
      "keyComposite": "7a1f2c40-5d3e-4b86-9c11-0e6f5a2b8d01",
      "type": "textfield",
      "label": "From",
      "input": true,
      "validate": { "required": true }
    },
    {
      "key": "7a1f2c40-5d3e-4b86-9c11-0e6f5a2b8d02",
      "keyComposite": "7a1f2c40-5d3e-4b86-9c11-0e6f5a2b8d02",
      "type": "number",
      "label": "Days",
      "input": true,
      "validate": { "required": true }
    }
  ]
}`,
      fields: [
        field('timeZoneLabel', 'string', 'The clock the request’s deadlines are counted on.'),
        field(
          'onBehalfRequest',
          'boolean',
          'Whether the user may raise the request for someone else.',
        ),
        field('isBulk', 'boolean', 'Whether the service accepts bulk requests.'),
        field('drafts', 'object[]', 'The user’s saved drafts for this service.'),
        field('components[]', 'object', 'The form’s fields, in order. A layout holds its own.'),
        field('components[].keyComposite', 'string', 'The field’s key when you submit.'),
        field('components[].type', 'string', 'Field type, such as textfield, number or file.'),
        field('components[].label', 'string', 'Field label.'),
        field('components[].validate.required', 'boolean', 'Whether it must be filled in.'),
      ],
      otherResponses: [
        {
          label: '400',
          body: `{
  "Success": false,
  "Message": "Value cannot be null. (Parameter 'Try To Get Template But an Error Occured')",
  "TraceId": "833474fdcb896cb1c055b2d785662c1c"
}`,
        },
      ],
    },
  ],
};
