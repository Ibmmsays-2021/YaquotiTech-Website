import type { ApiGroup } from '../../../types';
import { both, field, query } from './shared';

export const notifications: ApiGroup = {
  id: 'notifications',
  icon: 'bell',
  title: both('Notifications'),
  endpoints: [
    {
      id: 'list-notifications',
      method: 'GET',
      path: '/UserNotifications',
      title: both('List notifications'),
      summary: both('Lists the user’s notifications, newest first.'),
      auth: 'token',
      params: [
        query('pageSize', 'integer', false, 'Items to return, 1 to 50. Default 5.'),
        query('pageNumber', 'integer', false, 'Page to return, starting at 0.'),
        query(
          'beforeCreatedAt',
          'date-time',
          false,
          'For older notifications: nextCursor.createdAt from the last response.',
        ),
        query('beforeId', 'integer', false, 'nextCursor.id. Send it with beforeCreatedAt.'),
      ],
      example: '/UserNotifications?pageSize=20',
      response: `{
  "notifications": [
    {
      "id": 7,
      "title": "Request submitted",
      "message": "Your request has been submitted successfully.",
      "createdAt": "2026-11-29T13:46:00.223Z",
      "requestID": 1042,
      "stepID": 5310,
      "requestCode": "HR-LV-LV261129a9d36",
      "requestTitle": "Leave request",
      "processName": "Leave request",
      "requestStatus": 1,
      "requestStatusName": "Processing",
      "isReaded": false
    }
  ],
  "count": 7,
  "unreadCount": 7,
  "hasMore": true,
  "nextCursor": { "createdAt": "2026-11-29T13:46:00.223Z", "id": 7 }
}`,
      fields: [
        field('notifications[].id', 'integer', 'The notification’s ID.'),
        field('notifications[].title', 'string', 'Short title.'),
        field('notifications[].message', 'string', 'Full text.'),
        field('notifications[].requestID', 'integer | null', 'The request it’s about.'),
        field('notifications[].isReaded', 'boolean', 'Whether the user has read it.'),
        field('count', 'integer', 'Number of notifications.'),
        field('unreadCount', 'integer', 'Number of unread notifications.'),
        field('hasMore', 'boolean', 'Whether older notifications remain.'),
        field('nextCursor', 'object | null', 'Where the next call continues from.'),
      ],
    },
    {
      id: 'mark-notifications-read',
      method: 'PUT',
      path: '/UserNotifications',
      title: both('Mark notifications as read'),
      summary: both('Marks one notification, or all of them, as read.'),
      auth: 'token',
      params: [
        query('id', 'integer', false, 'The notification. Required unless readAll is true.'),
        query('readAll', 'boolean', false, 'true to mark all of them.'),
      ],
      example: '/UserNotifications?readAll=true',
      response: `[
  "Notifications Cleared"
]`,
      fields: [field('[0]', 'string', 'A message to show to people.')],
      otherResponses: [
        {
          label: '404',
          body: `{
  "Success": false,
  "Message": "There Is Nothing To Clear !",
  "TraceId": "66ab67f1145c3ed76d45175a137d7c0d"
}`,
        },
      ],
    },
  ],
};
