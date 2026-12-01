# Mobile app

When a request needs you, the Yaquoti mobile app alerts your phone, and one tap takes you to that request. It's available on Android, and iOS is coming soon.

```phones
android | mobile-alerts | The alerts in the mobile app, with the unread ones first | Android | Available now
ios | mobile-request | A purchase order in the mobile app: its approver, steps, time left and the Approve button | iOS | Coming soon
```

## Get the app

```stores
play | Google Play | Android | figures/qr-android.svg | Scan the code with your phone's camera. | https://play.google.com/store/apps/details?id=com.yaquotitech.workflow
apple | App Store | iPhone | figures/qr-ios-soon.svg | The code will appear here when the app is released. |
```

## Sign in

Sign in with the account you use on the web. Your permissions, requests and rules are the same.

> 💡 **Sign in with your fingerprint.** After you sign in once, save your fingerprint. From then on, touch the fingerprint reader to sign in, instead of typing your password.

## How an alert reaches your phone

![Something happens in a process, Yaquoti decides who must know, the alert goes out through Firebase, and one tap opens the request](figures/alert.svg)

1. **Something happens in a process.** A request reaches a step, is sent back, or is escalated.
2. **Yaquoti decides who must know**, with the same rules that drive [notifications](../requests/notifications.md) on the web.
3. **The alert goes out at once** through Firebase to every phone the person is signed in on, with sound, even when the app is closed.
4. **One tap opens the request**, at the right step.

## What to expect

```cards
Instant, even when closed | High-priority alerts with sound wake the phone. Nobody has to keep the app open.
Nothing is missed | Every alert is also kept in the app, so a phone that was off can catch up.
In your language | Alerts arrive in Arabic or English, like the rest of Yaquoti.
Easy sign-in | Save your fingerprint once, then sign in with a touch.
Same account, same engine | The same account, permissions, requests and rules as on the web.
Several phones | Alerts reach every phone you're signed in on. Signing out or uninstalling stops them there.
```

> ℹ️ **What an alert shows.** The title is the request code and the text is the notification's message. A phone set to hide sensitive content doesn't show the text on the lock screen. A new alert replaces the one before it, and the app keeps them all.

## Turn on push alerts

Push alerts are off until a Firebase service account is added to the server's settings, in the cloud or on-premises. An on-premises server also needs outbound access to Google's push service.

> ℹ️ **Without push, nothing is lost.** Notifications still appear on the web and in the app.

## Related topics

- [Notifications](../requests/notifications.md)
- [Architecture](architecture.md)
- [Deployment](deployment.md)
- [Sign in](../administration/sign-in.md)
