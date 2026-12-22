---
title: Network protection and IP reputation
description: Check an IP's status, investigate a visitor's failed request and compare firewall decisions with access attempts on the affected server.
---

# Network protection and IP reputation

Ask the visitor for the site, the time of the problem with its time zone and the public IP address they used. [Find the site's server](/imunify_portal/dashboard/#find-a-server-account-or-domain). A visitor can reach several servers and receive a different response from each.

[[toc]]

## Investigate an IP address

1. Open <span class="notranslate">**IP Reputation**</span>, enter the visitor's address and select <span class="notranslate">**Investigate**</span>. You can also select an address under <span class="notranslate">**Top attacker IPs**</span>.
2. Choose a period that includes the visit. If you followed a link from a log, select the **×** beside the fixed range to choose another period.
3. Choose a server from <span class="notranslate">**All Servers**</span>. The selector offers up to 1,000 servers with incidents or access attempts for this IP during the selected period. If a server recorded only a firewall list decision, keep <span class="notranslate">**All Servers**</span> selected and check the <span class="notranslate">**Server**</span> column of <span class="notranslate">**Block Log**</span>.
4. Match the time, server and request path to the visitor's report. The badge describes the status at the time of the lookup. The records below it describe what happened during the selected period.

### What does the IP status mean?

The Portal checks automatic decisions reported across **all visible servers** in the selected CLN accounts. It uses today and the previous 14 UTC dates, regardless of the report period and server filter.

| Status | What the Portal found at the last check |
| --- | --- |
| <span class="notranslate">**Greylisted**</span> | A challenge is still within its recorded lifetime and no active drop takes priority. The visitor may need to complete verification. |
| <span class="notranslate">**Blacklisted**</span> | A decision to drop traffic is still in force on at least one server. |
| <span class="notranslate">**Whitelisted**</span> | An automatic whitelist entry is in force with no higher-priority action. |
| <span class="notranslate">**Not Listed**</span> | No retained decision is still in force. An earlier decision may have expired. |
| <span class="notranslate">**Unknown**</span> | The lookup failed. Reload the page to check again. |

If your servers report only challenges, expect <span class="notranslate">**Greylisted**</span> while one is in force and <span class="notranslate">**Not Listed**</span> after they all expire.

When several actions apply, the Portal checks them in order, starting with <span class="notranslate">Drop</span>, then <span class="notranslate">Captcha</span>, <span class="notranslate">SplashScreen</span> and <span class="notranslate">White</span>. For the same action, the Portal shows the decision with the longest remaining lifetime. <span class="notranslate">**No expiry**</span> means the recorded decision is permanent.

In the demo, `198.51.100.24` has two CAPTCHA decisions. The newer one expired after 30 minutes. The earlier one still applies, so the badge shows <span class="notranslate">**Greylisted**</span> and the line below it gives that decision's start and expiry.

[![IP Reputation showing an active CAPTCHA decision for 198.51.100.24 with its start and expiry times](/images/imunify-portal/ip-reputation.png)](/images/imunify-portal/ip-reputation.png)

For `198.51.100.25`, the only challenge expired. <span class="notranslate">**Not Listed**</span> shows the decision that expired last. If no decision was recorded in the 15 UTC dates, the badge has no decision line.

[![Not Listed for 198.51.100.25 with the time its last CAPTCHA decision expired](/images/imunify-portal/ip-expired.png)](/images/imunify-portal/ip-expired.png)

If the decision expires while the page is open, the summary shows when the status was checked. Expand the summary if you closed it. Select <span class="notranslate">**Refresh**</span> to see whether another decision applies.

::: tip Confirm current enforcement on the server
If a visitor passes a challenge or someone removes the IP early, the badge can remain until the recorded expiry. Check <span class="notranslate">**Unblock History**</span> for a removal. The status excludes decisions older than the 15 retained UTC dates, manual entries, country rules and CloudLinux's own lists. Check the [server firewall](/dashboard/#firewall) for the current state.
:::

### Did a rule deny the request?

<span class="notranslate">**Total Incidents (hits)**</span> includes repeated occurrences grouped by the agent. <span class="notranslate">**Servers Affected**</span> counts distinct servers with incidents. <span class="notranslate">**First Seen**</span> and <span class="notranslate">**Last Activity**</span> cover both incidents and firewall list decisions in the report period.

<span class="notranslate">**IP Incidents Summary**</span> ranks up to 1,000 groups by hits. <span class="notranslate">**Denied**</span> gives the WAF verdict for a group of web requests. A dash means no verdict. <span class="notranslate">**RC**</span> is the HTTP response code. A 403 alone cannot establish a WAF denial. A shield in <span class="notranslate">**WL**</span> records a whitelist match at the time.

<span class="notranslate">**IP Hits in Incidents**</span> shows up to 200 groups ranked by hits. Compare times, servers and paths. For a specific request, [check the host and URI in WAF](/imunify_portal/security/#web-protection).

Selecting a rule under <span class="notranslate">**All rules**</span> filters only the groups already loaded in each table. A rule in the summary can be missing from the top 200. Try a shorter period or one server. If counters still cover the whole IP, use the filtered rows. Firewall decisions and access attempts stay unchanged.

### Why does a blacklisted IP have an empty log?

The <span class="notranslate">**Block Log**</span> follows the report's time range and server filter. The decision behind a <span class="notranslate">**Blacklisted**</span> or <span class="notranslate">**Greylisted**</span> badge may be outside that range or on another server. Select <span class="notranslate">**All Servers**</span> and a range that includes the time under the badge.

<span class="notranslate">**Block Log**</span> shows up to 500 recent decisions, including expired ones. Compare triggers, lifetimes and scheduled delist times. Check actions in [Blocked IPs Log](#blocked-ips-log).

<span class="notranslate">**Unblock History**</span> lists up to 100 removals across servers for the selected period. It omits server names. Widen the period to find earlier removals.

## Blocked IPs Log

<span class="notranslate">**Network Protection → Overview**</span> shows daily activity by action. <span class="notranslate">**Recent Blocked IPs**</span> shows up to five groups from today and yesterday in UTC, regardless of the period selected. For a specific visit, open <span class="notranslate">**Blocked IPs Log**</span>, search by IP or [IPv6 network](#access-attempts) and select the server.

Keep <span class="notranslate">**All Actions**</span> selected and check <span class="notranslate">**Action**</span>. <span class="notranslate">**Captcha**</span> and <span class="notranslate">**SplashScreen**</span> indicate challenges. <span class="notranslate">**Drop**</span> records a decision to drop traffic. <span class="notranslate">**White**</span> records a whitelist decision. Some servers report only challenges here. Check [Access Attempts](#access-attempts) for dropped packets and requests.

Each row groups decisions by IP, action, plugin and rule. In the example, expanding the row for `198.51.100.24` shows only the latest of two CAPTCHA decisions. Its <span class="notranslate">**TTL**</span> is 30 minutes. <span class="notranslate">**Last blocked on**</span> identifies its server. The earlier, longer-lasting decision explains the [IP status](#what-does-the-ip-status-mean).

[![Blocked IPs Log with two CAPTCHA decisions for 198.51.100.24 and a 30-minute lifetime for the latest one](/images/imunify-portal/network-blocks.png)](/images/imunify-portal/network-blocks.png)

Select <span class="notranslate">**Investigate**</span> to open IP Reputation for that address and period, or <span class="notranslate">**Security Events**</span> to find [related incidents](/imunify_portal/security/) by IP. Check the dates when switching pages.

::: tip Checking a particular hour
With all servers selected, <span class="notranslate">**Blocked IPs Log**</span> and <span class="notranslate">**RBL Blocks**</span> count whole UTC days. Select a server to narrow either report to specific hours.
:::

## RBL Blocks

An external real-time blocklist (RBL) can list an address even if it never contacted your servers. <span class="notranslate">**IP Reputation → RBL Status**</span> shows IPv4 membership by day for the selected period. The lists refresh hourly and cover the last seven UTC dates, including today. <span class="notranslate">**Not covered**</span> means the entire period falls outside those dates.

In <span class="notranslate">**Network Protection → RBL Blocks**</span>, search by IP or [IPv6 network](#access-attempts) and choose an Imunify blocklist reason. Each row groups activity by IP and reason. An IP can appear here even if <span class="notranslate">**RBL Status**</span> shows no external listing.

<span class="notranslate">**Drops**</span> includes both packets dropped by iptables and requests answered with a WebShield SplashScreen when the agent reports a blocklist reason. <span class="notranslate">**Server**</span> names the latest reporting host. Select <span class="notranslate">**Events**</span> to check <span class="notranslate">**Reason**</span> for the matching access attempts.

The [WebShield example](/imunify_portal/troubleshooting/#visitors-see-a-captcha) has three requests with two reasons. Both rows show three. Adding them would count each request twice.

## Access Attempts

Open <span class="notranslate">**Network Protection → Access Attempts**</span>. Enter a full IPv4 or IPv6 address, or an IPv6 `/64` network. Some attempts record accepted traffic.

**IPv6 searches.** Access Attempts and IP Reputation group visitors by `/64`. For `2001:db8:12:34::1`, Access Attempts shows <span class="notranslate">**Matches**</span> `2001:db8:12:34::/64`. Use this network in Blocked IPs Log, RBL Blocks, WAF and Bot Protection. The full address can miss records there. Check the server and time because several visitors can share a network.

* <span class="notranslate">**Received at**</span> is when the report arrived. The time filter and sort use this timestamp. Expand the row to compare it with <span class="notranslate">**Agent Time**</span>, when the agent recorded the last event in the group. At window widths of 1,920 pixels or more, Agent Time is also available as a column.
* <span class="notranslate">**Reason**</span> describes the event. <span class="notranslate">**Block Reasons**</span> lists associated blocklist reasons.
* <span class="notranslate">**Times**</span> counts packets for iptables and requests for WebShield. Filter by method to see a single unit.

For **iptables**, <span class="notranslate">**First Seen**</span> is when the agent created the group. Expand a row to inspect destination ports, packet counts by protocol and TCP flags. The example shows two UDP packets to port 53. One TCP packet can carry several flags, so adding the flag counts can overstate the number of packets.

[![An expanded iptables event showing Agent Time, First Seen, two UDP packets to port 53 and the TCP flag counts](/images/imunify-portal/access-packets.png)](/images/imunify-portal/access-packets.png)

For **WebShield**, expand a row to compare <span class="notranslate">**First Seen**</span> (first request) and <span class="notranslate">**Agent Time**</span> (last request). The row omits packet counts, URLs and user agents. For a user agent, check [Bot Protection](/imunify_portal/troubleshooting/#visitors-see-a-captcha). Older events may show <span class="notranslate">**Not recorded**</span> for missing details.

For a blocked outgoing connection, `127.0.0.1` is a placeholder. It cannot identify the remote destination.

In IP Reputation, <span class="notranslate">**Access Attempts**</span> shows up to 500 recent events. Select <span class="notranslate">**View all**</span> to open the full table and expand a row. If the link specifies <span class="notranslate">**This registration only**</span>, clear that filter to include the host's earlier registrations when available.
