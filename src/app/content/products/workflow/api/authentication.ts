import type { ApiGroup } from '../../../types';
import { body, both, field } from './shared';

export const authentication: ApiGroup = {
  id: 'access',
  icon: 'key',
  title: both('Access'),
  endpoints: [
    {
      id: 'sign-in',
      method: 'POST',
      path: '/Account/login',
      title: both('Sign in'),
      summary: both(
        'Exchanges a user’s email or username and password for an access token. Send the token with every other call. It’s valid for 8 hours.',
      ),
      note: both(
        'After 4 wrong passwords the account is locked for 5 minutes. The account behind an integration key can’t sign in; use the key itself.',
      ),
      auth: 'none',
      params: [
        body('email', 'string', false, 'The user’s email. Send either this or username.'),
        body('username', 'string', false, 'The user’s username, instead of the email.'),
        body('password', 'string', true, 'The user’s password.'),
      ],
      request: `{
  "email": "sara.ali@example.com",
  "password": "<PASSWORD>"
}`,
      response: `{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "passwordNeedsReset": false
}`,
      fields: [
        field('token', 'string', 'The access token (JWT).'),
        field(
          'passwordNeedsReset',
          'boolean',
          'true when the user hasn’t confirmed their email and phone yet.',
        ),
      ],
      otherResponses: [
        {
          label: '403',
          body: `{
  "Success": false,
  "Message": "Invalid username or password.",
  "TraceId": "baa63d69c45c605f5bcafa6bb55b344b"
}`,
        },
      ],
    },
    {
      id: 'get-current-user',
      method: 'GET',
      path: '/UserProfile',
      title: both('Get the current user'),
      summary: both(
        'Returns the account behind the token or the key, with its system roles and permissions. A quick way to check that access works.',
      ),
      auth: 'token',
      response: `{
  "id": "dccd62b0-dab6-477d-a652-a66237b4e8c8",
  "customId": 5,
  "email": "sara.ali@example.com",
  "firstName": "Sara",
  "lastName": "Ali",
  "displayName": "Sara Ali",
  "imageURL": null,
  "phone": "501234561",
  "mobile": "501234561",
  "countryCode": null,
  "positionName": null,
  "positionLevelName": null,
  "categoryId": null,
  "category": null,
  "categoryCustomId": 0,
  "type": 0,
  "createdFrom": 0,
  "isDeleted": false,
  "isFastUser": false,
  "passwordNeedsReset": false,
  "pendingOTPConfirmation": false,
  "roles": ["Guest"],
  "permissions": []
}`,
      fields: [
        field('id', 'uuid', 'The user’s ID.'),
        field('customId', 'integer', 'The user’s number in the system.'),
        field('displayName', 'string', 'Full name.'),
        field(
          'type',
          'integer',
          '0 employee, 1 vendor, 2 customer, 4 integration key, 5 Google Forms.',
        ),
        field(
          'createdFrom',
          'integer',
          '0 added in the system, 1 Azure Active Directory, 2 Active Directory.',
        ),
        field('roles', 'string[]', 'System roles.'),
        field('permissions', 'string[]', 'Permissions, such as Permissions.Users.View.'),
      ],
      otherResponses: [{ label: '401', body: '(no body)' }],
    },
  ],
};
