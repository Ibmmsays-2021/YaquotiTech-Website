import type { ApiGroup, ApiParam } from '../../../types';
import { body, both, field, pageFields, pageNo, pageSize, path, query } from './shared';

const userId = path('id', 'uuid', true, 'The user.');
const id = 'f5d0dc8d-fcf2-4576-ad6e-08df4e1e35ba';

const placement = (required: boolean): ApiParam[] => [
  body('siteID', 'integer', required, 'The user’s site.'),
  body('departmentID', 'integer', required, 'The user’s department, at that site.'),
  body('positionID', 'integer', required, 'The user’s position.'),
  body('positionLevelID', 'integer', required, 'The user’s position level.'),
];

export const users: ApiGroup = {
  id: 'users',
  icon: 'users',
  title: both('Users'),
  endpoints: [
    {
      id: 'list-users',
      method: 'GET',
      path: '/User',
      title: both('List users'),
      summary: both('Lists employees, with filters and paging. Only active users, unless you ask.'),
      auth: 'token',
      permission: both('Users: Explore'),
      params: [
        query('nameContains', 'string', false, 'Text in the user’s name.'),
        query('id', 'integer', false, 'The user’s number (customId).'),
        query('role', 'string', false, 'System role.'),
        query('orgRole', 'integer', false, 'Organizational role.'),
        query('region', 'integer', false, 'Region.'),
        query('site', 'integer', false, 'Site.'),
        query('department', 'integer', false, 'Department.'),
        query('position', 'integer', false, 'Position.'),
        query('positionLevel', 'integer', false, 'Position level.'),
        query(
          'active',
          'boolean',
          false,
          'true (default) for active users, false for inactive. Send it empty for both.',
        ),
        query('isFastUser', 'boolean', false, 'Only fast users, or only full users.'),
        pageNo,
        pageSize,
      ],
      example: '/User?nameContains=Lina&pageNo=0&pageSize=10',
      response: `{
  "fromTo": "0 to 10",
  "vmList": [
    {
      "id": "${id}",
      "customId": 9,
      "email": "lina.fahad@example.com",
      "firstName": "Lina",
      "lastName": "Fahad",
      "fullName": "Lina Fahad",
      "createdFrom": 0,
      "reportsTo": "Huda Salem",
      "isDeleted": false,
      "isFastUser": false,
      "creationDate": "2026-11-29T13:40:23.464Z"
    }
  ],
  "listCount": 1,
  "pageNo": 0,
  "pageSize": 10
}`,
      fields: [
        field('vmList[].id', 'uuid', 'The user’s ID.'),
        field('vmList[].customId', 'integer', 'The user’s number in the system.'),
        field('vmList[].reportsTo', 'string | null', 'The user’s manager.'),
        field(
          'vmList[].createdFrom',
          'integer',
          '0 added in the system, 1 Azure Active Directory, 2 Active Directory.',
        ),
        field('vmList[].isDeleted', 'boolean', 'true for an inactive user.'),
        ...pageFields,
      ],
      otherResponses: [{ label: '403', body: '(no body)' }],
    },
    {
      id: 'get-user',
      method: 'GET',
      path: '/User/{id}',
      title: both('Get a user'),
      summary: both('Returns a user’s profile, place in the organization and system role.'),
      auth: 'token',
      permission: both('Users: View'),
      params: [userId],
      example: `/User/${id}`,
      response: `{
  "id": "${id}",
  "customId": 9,
  "firstName": "Lina",
  "lastName": "Fahad",
  "fullName": "Lina Fahad",
  "email": "lina.fahad@example.com",
  "userName": "lina.fahad",
  "mobile": "1098765432",
  "phone": null,
  "countryCode": { "id": 3, "countryName": "Egypt", "code": "+20", "icon": null },
  "description": "Accountant",
  "imageURL": null,
  "reportsToID": "8c125ae2-643d-49b5-a40d-0cb8c07a7059",
  "reportsTo": "Huda Salem",
  "regionID": 1,
  "region": "Egypt",
  "siteID": 1,
  "site": "Cairo",
  "departmentID": 2,
  "department": "Accounting",
  "positionID": 1,
  "positionName": "Accountant",
  "positionLevelID": 3,
  "positionLevelName": "Senior",
  "role": { "key": "F6CCF7DF-7B5D-43BC-A9F5-50E11A961011", "value": "Guest" },
  "employeeAdditionalFields": [],
  "passwordNeedsReset": true,
  "createdFrom": 0,
  "type": 0,
  "isDeleted": false,
  "isFastUser": false,
  "creationDate": "2026-11-29T13:40:23.464Z",
  "permissions": []
}`,
      fields: [
        field('id', 'uuid', 'The user’s ID.'),
        field('reportsToID', 'uuid | null', 'The user’s manager.'),
        field('siteID, departmentID', 'integer | null', 'Where the user works.'),
        field('positionID, positionLevelID', 'integer | null', 'The user’s position.'),
        field('role', 'object', 'System role: its ID in key and its name in value.'),
        field('employeeAdditionalFields', 'object[]', 'Values of the additional fields.'),
        field('passwordNeedsReset', 'boolean', 'true until the user activates the account.'),
        field('isDeleted', 'boolean', 'true for an inactive user.'),
      ],
      otherResponses: [
        {
          label: '404',
          body: `{
  "Success": false,
  "Message": "User Deactivated Or Not Found",
  "TraceId": "2ffabbd4fb3acbc2ceebb2faeb75bd89"
}`,
        },
      ],
    },
    {
      id: 'create-user',
      method: 'POST',
      path: '/User',
      title: both('Create a user'),
      summary: both(
        'Adds an employee with the Guest system role and emails them their sign-in details.',
      ),
      auth: 'token',
      permission: both('Users: Create'),
      params: [
        body('firstName', 'string', true, '2 to 20 characters.'),
        body('lastName', 'string', true, '2 to 20 characters.'),
        body(
          'userName',
          'string',
          true,
          '5 to 50 characters, in English. Must be unique. At most one of @ . / _ - +.',
        ),
        body('email', 'string', true, 'Must be unique. Not needed for a fast user.'),
        body('mobile', 'string', true, '8 to 11 digits. Must be unique.'),
        body('countryCodeId', 'integer', false, 'The mobile’s country code.'),
        body('reportsToID', 'uuid', true, 'The user’s manager.'),
        ...placement(true),
        body('phone', 'string', false, 'Up to 50 characters.'),
        body('description', 'string', false, 'Up to 100 characters.'),
        body(
          'isFastUser',
          'boolean',
          false,
          'true for a user without an email. The response is then the generated password.',
        ),
      ],
      request: `{
  "firstName": "Lina",
  "lastName": "Fahad",
  "userName": "lina.fahad",
  "email": "lina.fahad@example.com",
  "mobile": "1098765432",
  "countryCodeId": 3,
  "reportsToID": "8c125ae2-643d-49b5-a40d-0cb8c07a7059",
  "siteID": 1,
  "departmentID": 2,
  "positionID": 1,
  "positionLevelID": 3,
  "description": "Accountant",
  "isFastUser": false
}`,
      response: `[
  "User Added Successfully"
]`,
      fields: [
        field('[0]', 'string', 'A message to show to people, or the password of a fast user.'),
      ],
      otherResponses: [
        {
          label: '400',
          body: `{
  "Success": false,
  "Message": "Email already exists, Username already exists, Mobile number already exists.",
  "TraceId": "06efa5c827e6265a5ad4794e293f3399"
}`,
        },
      ],
    },
    {
      id: 'update-user',
      method: 'PUT',
      path: '/User',
      title: both('Update a user'),
      summary: both('Changes a user’s details.'),
      note: both('Send the user’s full details, not only the values that change.'),
      auth: 'token',
      permission: both('Users: Update'),
      params: [
        body('id', 'uuid', true, 'The user.'),
        body('firstName', 'string', true, '2 to 20 characters.'),
        body('lastName', 'string', true, '2 to 20 characters.'),
        body('email', 'string', true, 'Must be unique.'),
        body('mobile', 'string', true, '8 to 11 digits. Must be unique.'),
        body('countryCodeID', 'integer', true, 'The mobile’s country code.'),
        body('reportsToId', 'uuid', true, 'The user’s manager.'),
        ...placement(true),
        body('phone', 'string', false, 'Up to 50 characters.'),
        body('description', 'string', false, 'Up to 100 characters.'),
      ],
      request: `{
  "id": "${id}",
  "firstName": "Lina",
  "lastName": "Fahad",
  "email": "lina.fahad@example.com",
  "mobile": "1098765432",
  "countryCodeID": 3,
  "reportsToId": "8c125ae2-643d-49b5-a40d-0cb8c07a7059",
  "siteID": 1,
  "departmentID": 2,
  "positionID": 1,
  "positionLevelID": 3,
  "description": "Senior accountant"
}`,
      response: `[
  "User has been Successfully Updated"
]`,
      fields: [field('[0]', 'string', 'A message to show to people.')],
      otherResponses: [
        {
          label: '400',
          body: `{
  "errors": {
    "lastName": ["The field is required"],
    "firstName": ["The field is required"]
  },
  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400,
  "traceId": "00-44e3c027877b7d353a118e9b8b131c37-854743250d3e36d1-00"
}`,
        },
      ],
    },
    {
      id: 'activate-user',
      method: 'PUT',
      path: '/User/{id}',
      title: both('Activate a user'),
      summary: both('Lets an inactive user sign in and take part again.'),
      auth: 'token',
      permission: both('Users: Activate'),
      params: [userId],
      example: `/User/${id}`,
      response: `[
  "User is Successfully Activated"
]`,
      fields: [field('[0]', 'string', 'A message to show to people.')],
    },
    {
      id: 'deactivate-user',
      method: 'DELETE',
      path: '/User/{id}',
      title: both('Deactivate a user'),
      summary: both('Makes a user inactive. Their data is kept, and they can be activated again.'),
      auth: 'token',
      permission: both('Users: Deactivate'),
      params: [userId],
      example: `/User/${id}`,
      response: `[
  "User is Successfully Deactivated"
]`,
      fields: [field('[0]', 'string', 'A message to show to people.')],
    },
  ],
};
