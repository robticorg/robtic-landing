This page explains what **Robtic System** keeps about the servers it is in and their members, why, and what you can do about it. Using the bot follows the [Robtic System Terms](/terms/system-bot); your Robtic account itself is covered in [Account Privacy](/privacy/account).

## What we collect

- **Server settings** chosen by administrators: channels, roles, rates, rewards, shortcuts, automatic replies, AutoMod rules and log channels.
- **Activity, per member and server:** how many messages counted (not their content), XP and level, voice time, streaks, combo scores, points and their history.
- **Invites:** which invite a member joined with, and who made it.
- **Moderation records:** punishments, their reasons, the moderator, the evidence attached, notes staff write about a member, and AutoMod strikes.
- **Audit log:** what happens in the server and who did it — channels, roles, members joining and leaving, bans, kicks, role and nickname changes, voice, invites, emoji, events and Discord AutoMod actions. For **deleted and edited messages** it keeps the message text and attachment links the bot still had.
- **Message copies:** in servers with Logging on, a short-term copy of members' messages (text, embeds, attachment links, stickers and reactions). When many messages are deleted at once, the copies let administrators see what was removed.
- **Ids:** Discord user, server, channel and role ids, needed to link all of the above.

The bot reads messages, and edits to them, as they are sent. It uses the text to check it against the server's AutoMod rules, to leave out very short or emoji-only messages when counting activity, to send the automatic replies a server set up, to answer questions asked to Robtic AI, and to run commands and shortcuts. Apart from the audit log and message copies above, it does **not** save the text. An AutoMod alert can quote the start of a message in the server's log channel, where it stays until the server deletes it.

## Why we use it

- To run the features a server turned on: levels, points, streaks, leaderboards, moderation and logs.
- To enforce the server's AutoMod rules.
- To keep a record of server changes, so administrators can see who did what, and to protect servers against abuse.
- To keep balances fair: finding spam, abuse and bugs.
- To show administrators their server's statistics in the dashboard, and to answer their questions in Robtic AI.

## Who can see it

- A member sees their own profile, balance and rank, and public leaderboards.
- The server's administrators and staff see their server's statistics, moderation records and logs. Log channels show what the administrators chose to post there.
- The page that shows messages deleted in bulk opens for the server's administrators, not for members or staff without that permission. It has no public link.
- Robtic AI can look things up in the server's audit log for the people allowed to use it. Message text from the audit log is shown only to the server's administrators, on the dashboard.
- When someone asks Robtic AI a question, the question and the server information needed to answer it are sent to an outside AI provider. When an administrator asks on the dashboard about deleted or edited messages, that can include their text.
- Robtic's administrators, only when needed to run the bot, fix a problem you ask about, or deal with abuse.

## How long we keep it

- Message copies: **3 days** after the message was sent, then deleted automatically.
- Audit log: every event is saved for **30 days**, deleted and edited messages (including bulk deletes) for **90 days**, then deleted automatically. Events are saved even when they aren't posted to a log channel.
- Activity and balances: as long as the bot is in the server.
- Moderation records: as long as the server keeps the bot, so appeals and history stay possible. AutoMod strikes count for 30 days.
- When the bot is removed from a server, what it saved there is not deleted automatically. The server's owner can ask us to delete it at [contact@robtic.org](mailto:contact@robtic.org).

## Your choices

- Administrators can switch features off, which stops collecting for them. Turning Logging off stops the message copies. The rest of the audit log, including single deleted and edited messages, is the exception: it is saved for the times above whether or not Logging is on, so a server's history is there when it's needed.
- Members can ask the server's administrators, or us, to remove their data from a server.
- To get a copy of the data this bot keeps about you, contact the Robtic team at [contact@robtic.org](mailto:contact@robtic.org). This is the only way to request a copy.

## Changes

If this page changes in an important way, we will tell server administrators in the dashboard before it applies.
