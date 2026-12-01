# Request history

> 📷 Screenshot needed: a request's **History** tab in **Timeline** layout, showing one day with an approval by a person, an expanded **Automation rule** card with two actions (one **Failed**, one **Skipped**), and a **System** card for **Step SLA escalated**

The **History** tab records everything that happened to a request: what people did, every rule that ran, and what the system did on its own. Use it to find out who did what and when, or why a request moved, stopped or was escalated. Everyone who can open the request sees the whole history; see [Request details](request-details.md).

## Layouts and filters

Events are listed newest first. Two switches at the top change what you see:

| Switch | Options |
|---|---|
| Layout | **Timeline** groups events by day, in your time zone. **By step** groups the events that happened on one step in a row; a step visited twice, for example after a correction, appears twice, in the order the request moved. |
| Filter | **All activity**, **System** for events the system raised by itself, or **Failures** for rules and automatic actions that failed. **Failures** shows how many there are. |

## Actions by people

Each action taken on the request, such as submitting, picking up, approving, holding for correction or cancelling, has its own card. The card names the action and the step, and its line names the person who acted, followed by any comment they gave. A request arriving at the next step isn't listed separately, because the approval or rule just before it already shows the move.

## Rule runs

Every time a [rule](../process-design/step-logic-and-automation.md) runs on the request, an **Automation rule** card records it, whether or not its actions did anything.

| Part of the card | What it tells you |
|---|---|
| Name and outcome | The rule's name, with **Succeeded**, **Failed** or **No actions ran**. |
| Line under the name | The step, when the rule ran, such as *On approval* or *After step start*, and the branch taken: **IF**, **ELSE IF** or **ELSE**. |
| Summary | How many actions succeeded, where the run stopped if it failed, and how many actions were skipped. |
| **Show steps** | Opens the run: each API call a condition made, then each action in order, with its own outcome. |

An action marked **Skipped** didn't run because an earlier action in the same list failed. A failed action or call gives the reason in plain words, for example that the integration couldn't be reached or answered with an error code, that the target process is held, or that a new request's data no longer matches the target form.

> ℹ️ **A rule run is placed at the moment it started.** A rule that approves the step finishes after the events it caused, but it is listed before them, so the history reads in the order things happened.

## System events

Events the system raises by itself carry the **System** label:

| Event | What happened |
|---|---|
| **Step SLA escalated** | The step missed its deadline and was escalated. See [Request deadlines and escalation](request-sla.md). |
| **Request SLA escalated** | The whole request missed its deadline and was escalated. |
| **Request closed by SLA** or **Request rejected by SLA** | The request was closed or rejected because its deadline passed. |
| **Scheduled notification processed** | A scheduled reminder or notification was sent. |
| **Automation action** or **API function** | An automatic action or an integration call ran outside a rule card, with **Succeeded** or **Failed** and the reason. |

When the same system event repeats one after another on a step, it shows once; select **Show all** *n* **times** to see each time it happened.

## Related topics

- [Request details](request-details.md)
- [Logic and automation](../process-design/step-logic-and-automation.md)
- [Request deadlines and escalation](request-sla.md)
- [Request and step statuses](../concepts/statuses.md)
- [Conversations and activities](conversations-and-activities.md)
