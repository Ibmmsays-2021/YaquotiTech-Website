// The Workflow REST API. URLs, fields and sample responses were taken from the backend
// (Workflow-BETA) and checked against its running API; the IDs and names in them are made up.
import type { ApiGroup, ApiReference } from '../../types';
import { authentication } from './api/authentication';
import { catalog } from './api/catalog';
import { notifications } from './api/notifications';
import { organization } from './api/organization';
import { requests } from './api/requests';
import { BASE_URL, both } from './api/shared';
import { users } from './api/users';

/** Publishes only these endpoints of a group. */
const only = (group: ApiGroup, ...ids: readonly string[]): ApiGroup => ({
  ...group,
  endpoints: group.endpoints.filter((e) => ids.includes(e.id)),
});

export const api: ApiReference = {
  overview: both(
    'The Workflow REST API lets other systems browse the service catalog, submit and read requests, and manage users.',
  ),
  baseUrl: BASE_URL,
  format: both(
    'JSON over HTTPS, UTF-8. Dates use ISO 8601 in UTC. Replace {your-domain} with the address of your system.',
  ),
  versioning: both('The URL has no version number. The API matches the release your system runs.'),
  auth: both(
    'Send an access token in the Authorization header to act as a user, or an integration key in the X-Api-Key header to act as another system. Get a token from Sign in. An administrator creates integration keys under Configuration > Developer Space > Integration Keys; the key’s system role decides what it may do. When both headers are sent, the token is used.',
  ),
  authExample: `# As a user
curl '${BASE_URL}/UserProfile' \\
  -H 'Authorization: Bearer <TOKEN>'

# As another system
curl '${BASE_URL}/UserProfile' \\
  -H 'X-Api-Key: <INTEGRATION_KEY>'`,
  headers: [
    {
      name: 'Authorization',
      type: 'Bearer <TOKEN>',
      required: false,
      desc: both('The access token from Sign in. Required unless you send X-Api-Key.'),
    },
    {
      name: 'X-Api-Key',
      type: '<INTEGRATION_KEY>',
      required: false,
      desc: both('An integration key, instead of a token.'),
    },
    {
      name: 'Content-Type',
      type: 'application/json',
      required: false,
      desc: both('Required when the call has a JSON body.'),
    },
    {
      name: 'Accept-Language',
      type: 'en-US | ar',
      required: false,
      desc: both('The language of messages. Default en-US.'),
    },
    {
      name: 'X-Time-Zone',
      type: 'IANA time zone',
      required: false,
      desc: both('The caller’s time zone, such as Asia/Riyadh. Default UTC.'),
    },
  ],
  groups: [
    authentication,
    catalog,
    only(requests, 'submit-request', 'get-request'),
    // Not published for now. To show them, import `approvals` from './api/approvals' and
    // `bulkRequests` from './api/requests'.
    // approvals,
    // bulkRequests,
    users,
    organization,
    only(notifications, 'list-notifications'),
  ],
  errors: {
    overview: both(
      'Errors carry a Message you can show to people and a TraceId to give to support; the TraceId is also in the X-Trace-Id header. A body that fails validation is answered with an errors object that names each field. Some business rules are answered with 500 instead of 400, so read the Message before you retry.',
    ),
    codes: [
      { status: '400', meaning: both('The request isn’t valid, or a rule doesn’t allow it.') },
      { status: '401', meaning: both('The token or key is missing, wrong or expired. No body.') },
      { status: '402', meaning: both('The license has expired or its limit is reached.') },
      {
        status: '403',
        meaning: both('The sign-in details are wrong, or the caller isn’t allowed to do this.'),
      },
      { status: '404', meaning: both('The item doesn’t exist.') },
      {
        status: '429',
        meaning: both(
          'Too many calls: more than 300 a minute, or 10 a minute for Sign in. Wait and try again.',
        ),
      },
      { status: '500', meaning: both('A rule doesn’t allow the action, or the server failed.') },
    ],
    example: `{
  "Success": false,
  "Message": "Invalid username or password.",
  "TraceId": "baa63d69c45c605f5bcafa6bb55b344b"
}`,
  },
};
