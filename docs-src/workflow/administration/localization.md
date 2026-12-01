# Localization

> 📷 Screenshot needed: **Configuration** > **Localization** > **Translations**, Arabic selected, showing the module list with its counts, one section open with a **Draft** row and a **Missing** row, and the **Publish** button showing the number of changes

Localization lets you change the labels people see in Yaquoti, such as button names, field names, menu items and messages, in Arabic and in English. Use it to translate labels that are missing in Arabic, or to reword any label to match your organization's terms. Your changes are kept as drafts until someone publishes them, and every publish is recorded.

Your system role needs the **Translations** permissions: **View** to open the pages, **Update** to edit labels, and **Publish** to make changes live. See [System roles](../user-management/system-roles.md).

To open it, go to **Configuration** > **Localization**, then select **Translations** or **Publish History**.

## Translations

Choose the language to edit from the list at the top:

| Language | What you edit |
|---|---|
| **عربي** | The labels people see when they use Yaquoti in Arabic. Opens by default. |
| **English** | The labels people see when they use Yaquoti in English. |

The list on the left groups the labels by the module of the system they appear in. Select a module to see its labels, grouped in sections. Each label shows its **Key**, the **English (source)** text, the text in the language you're editing, and its **Status**. To find a label anywhere in the system, type in the search box: it looks across all modules and shows the first 300 matches.

The number next to each module tells you what needs attention there:

| Number | What it counts |
|---|---|
| Warning-colored badge | Labels not yet translated in the selected language. |
| Badge in the main color | Unpublished changes in the module. Shown instead of the missing count while the module has drafts. |
| Plain gray number | All the module's labels. Shown when nothing is missing or drafted. |

Use **All**, **Missing** and **Changed** above the labels to narrow the list. **Changed** shows every label that differs from the built-in text: **Override**, **Draft** and **Reverting**.

## Label statuses

| Status | What it means |
|---|---|
| **Built-in** | The label shows the text that comes with the system. |
| **Missing** | The label has no translation in this language. An Arabic label that is the same as the English one also counts as missing. |
| **Draft** | You or someone else changed the label, and the change isn't live yet. The person who made it is shown under the label. |
| **Override** | A changed label that has been published. People see it instead of the built-in text. |
| **Reverting** | A published label set back to the built-in text. People see the built-in text once you publish. |

## Edit a label

1. Select the label's text and type the new text.
2. Press Enter, or move to another field.

The change is saved as a **Draft** straight away; there's nothing else to save. Press Esc instead to undo the edit before it's saved. A label can't be left empty, and it must keep every placeholder in double curly braces from the English text, such as `{{count}}`: the system fills these in with names and numbers.

Typing the current published text back in removes the draft.

## Revert a label

Select the arrow next to the label. What happens depends on its status:

| Status | What the arrow does |
|---|---|
| **Draft**, never published | Removes the draft. The label goes back to the built-in text straight away. |
| **Override** | Sets the label to **Reverting**. People keep seeing your text until the next publish, then the built-in text. |
| **Draft** on top of an **Override** | Reverts the label all the way to the built-in text at the next publish, not to the published text. To keep the published text and drop only the draft, type the published text back in. |

## Discard all drafts

1. Select **Discard drafts**.
2. Select **Discard** to confirm.

> ⚠️ **Discarding removes every unpublished change, in both languages and by everyone, and can't be undone.** Published labels aren't affected. The button appears only while there are drafts.

## Replace a word across the system

Use **Replace** to change a word or phrase everywhere it appears, instead of editing each label, for example to call every *Request* a *Ticket*.

1. Select **Replace**.
2. Enter the text to **Find** and the text to **Replace with**.
3. Under **Where**, choose **All modules** or the module you're in.
4. Check the list of labels that would change, and untick any you want left as they are.
5. Select **Replace in** *n* **labels**.

Replace changes only the language you have selected; to change both, run it once in each. **Whole word** is on by default, so *create* doesn't also change *created*. **Match case** finds only the exact capitals you typed, and **Preserve case** keeps each label's capitals, so *Create* becomes *Add* and *create* becomes *add*.

Placeholders are never changed, and a label that would end up empty is skipped. Every replacement is saved as a **Draft**, so it needs a publish to go live.

## Publish changes

1. Select **Publish** *n* **changes**. The number is every draft waiting, in both languages.
2. Select **Publish** to confirm.

> ⚠️ **Publishing makes every draft live at once, in both languages and by everyone.** You can't publish only some drafts, or only one language. Check **Changed** in each language first, and revert or discard what isn't ready.

Without the **Publish** permission you can still edit labels; a note tells you your changes are waiting for someone who can publish. The **Localization** card on **Configuration** shows how many drafts are waiting, so they aren't forgotten.

## Publish History

**Publish History** lists the latest 20 publishes, newest first. Older publishes are kept but not listed.

| Column | What it shows |
|---|---|
| **Version** | The publish number, counting up from the first. |
| **Published** | When it was published. |
| **Published by** | Who published it. |
| **Changes** | How many labels it changed. |

Select a publish to see each label it changed, with its language, module and key, and its **Before** and **After** text, with the changed words highlighted. **Built-in text** marks a side that was the system's own text, for example when a label was reverted. For a publish with many changes, search them by key or text.

Publish History is a record only; nothing can be undone from it. To take a change back, revert the label on **Translations** and publish again.

## Related topics

- [System roles](../user-management/system-roles.md)
