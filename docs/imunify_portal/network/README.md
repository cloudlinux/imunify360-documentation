---
title: Network protection and IP reputation
description: Check why a visitor could not reach a site. Compare incidents, firewall decisions, blocklist records and access attempts for an IP address.
---

# Network protection and IP reputation

If a visitor reports an access problem, ask which site they tried to reach, when it happened (including the time zone) and which public IP address they used. [Find the site's server](/imunify_portal/dashboard/#find-a-server-account-or-domain) before interpreting the results. The same IP can reach several servers and receive a different response from each.

[[toc]]

## Investigate an IP address

1. Open <span class="notranslate">**IP Reputation**</span>, enter the visitor's address and select <span class="notranslate">**Investigate**</span>. Alternatively, select an address under <span class="notranslate">**Top attacker IPs**</span>.
2. Choose a period that includes the reported time. If you followed an IP link from a log, the report may already show that log's time range. Select the **×** beside the range to choose another period.
3. Choose the server from <span class="notranslate">**All Servers**</span> if it appears in the results. The selector offers servers where the IP appeared. Check the server and period again after starting a new search.
4. Compare the incident details, firewall decisions and access attempts below. Match the time and, for web requests, the request path to the visitor's report.

The screenshots use fictional activity for `198.51.100.77`.

[![IP Reputation showing incident totals and affected servers for 198.51.100.77](/images/imunify-portal/ip-reputation.png)](/images/imunify-portal/ip-reputation.png)

### Did a rule deny the request?

<span class="notranslate">**Total Incidents (hits)**</span> includes repeated occurrences grouped by the agent. <span class="notranslate">**Servers Affected**</span> counts distinct servers with incidents. <span class="notranslate">**First Seen**</span> and <span class="notranslate">**Last Activity**</span> cover both incidents and firewall list decisions in the report period.

Use <span class="notranslate">**IP Incidents Summary**</span> to identify the rule. The table shows up to 1,000 groups ranked by hits. A server can appear under several rules, so the server counts can overlap.

For a web request, check <span class="notranslate">**Denied**</span>. The **Yes** in the first row means the web application firewall (WAF) denied all 140 hits in that group. A dash means no verdict was recorded. <span class="notranslate">**RC**</span> gives the HTTP response code. A 403 alone cannot tell you whether the WAF caused the error. A shield in <span class="notranslate">**WL**</span> means the server had the IP on a whitelist when it recorded the incident.

Use <span class="notranslate">**IP Hits in Incidents**</span> to compare times, servers and request paths. This table shows up to 200 groups with the most hits. Choose a rule under <span class="notranslate">**All rules**</span> to narrow both incident tables and see hit and server totals for that rule. If the Portal says the counts cover the whole IP, use the filtered rows for that rule. The rule filter leaves firewall decisions and access attempts unchanged.

### Why does a blacklisted IP have an empty log?

The <span class="notranslate">**Blacklisted**</span> badge reflects a recorded block on **any visible server** today or during the previous 14 UTC dates. Check <span class="notranslate">**Last blocked**</span>, select <span class="notranslate">**All Servers**</span> and adjust the period to include that date. A block on Monday can explain the badge even when Tuesday's log is empty.

<span class="notranslate">**Block Log**</span> shows up to 500 recent list decisions. Compare the trigger, lifetime and delist time with <span class="notranslate">**Unblock History**</span>, which shows up to 100 recent removals across servers. Check the [server firewall](/dashboard/#firewall) to see whether the block is still in effect. The Portal cannot change IP lists or port rules in the public beta. If the status is <span class="notranslate">**Unknown**</span> or a section is unavailable, retry before ruling out a block.

## Blocked IPs Log

Open <span class="notranslate">**Network Protection → Overview**</span> to see daily activity by action. <span class="notranslate">**Recent Blocked IPs**</span> shows up to five recent decisions independently of the selected period. For a specific investigation, open <span class="notranslate">**Blocked IPs Log**</span> and search by IP. You can filter by server, action and triggering plugin.

| Action | What the visitor may experience |
| --- | --- |
| <span class="notranslate">Drop</span> | Traffic is dropped. |
| <span class="notranslate">Captcha</span> | The visitor must complete a challenge. |
| <span class="notranslate">SplashScreen</span> | The browser receives a verification page. |

A row groups decisions for one IP, action, plugin and rule. In the example, the first row for `198.51.100.77` groups **five** drops. Expand it to see that the WAF triggered the latest block with a lifetime (<span class="notranslate">TTL</span>) of one day. <span class="notranslate">**Last blocked on**</span> identifies the server of that decision. Select one server to see how many decisions it contributed.

Choose <span class="notranslate">**Investigate**</span> to open [IP Reputation](#investigate-an-ip-address) for the address and period, or <span class="notranslate">**Security Events**</span> to look up [related incidents](/imunify_portal/security/) by IP. Check the period on the events page.

[![Block Details for 198.51.100.77 showing five drops, a WAF trigger and a one-day lifetime](/images/imunify-portal/network-blocks.png)](/images/imunify-portal/network-blocks.png)

::: tip Checking a particular hour
With all servers selected, both <span class="notranslate">Blocked IPs Log</span> and <span class="notranslate">RBL Blocks</span> count whole UTC days. Select a server to narrow either report to specific hours. Check the filters after switching tabs.
:::

## RBL Blocks

An external real-time blocklist (RBL) can list an address even if it never contacted your servers. <span class="notranslate">**IP Reputation → RBL Status**</span> shows IPv4 membership by day for the last seven UTC dates, including today. For older periods, check which dates the section covers. <span class="notranslate">**Not covered**</span> means the list history is unavailable for that period.

To check what your servers dropped, open <span class="notranslate">**Network Protection → RBL Blocks**</span>. Search for the IP and choose a block reason. Each row groups drops for that IP and reason. With all servers selected, the <span class="notranslate">**Server**</span> column names the host that reported the latest drop.

Select <span class="notranslate">**Events**</span> to open the corresponding access attempts for that IP, reason, period and server selection. One event can have several reasons, so adding drops across reasons can count the same traffic twice.

## Access Attempts

Open <span class="notranslate">**Network Protection → Access Attempts**</span> to see traffic that iptables or WebShield acted on, including events without a blocklist reason. Enter a full IPv4 or IPv6 address, or an IPv6 `/64` network. Both this search and IP Reputation group IPv6 addresses by `/64`. Other visitors on that network can appear in the results.

* <span class="notranslate">**Received at**</span> is when the agent's report arrived. Allow for [reporting delays](/imunify_portal/reports/).
* <span class="notranslate">**Reason**</span> describes the event. <span class="notranslate">**Block Reasons**</span> lists any associated blocklist reasons.
* <span class="notranslate">**Times**</span> counts packets for iptables and requests for WebShield. Filter by method to see a single unit. Two WebShield events with values of 3 and 5 account for eight requests.

For a blocked outgoing connection, the agent records `127.0.0.1` as a placeholder. This address cannot identify the remote destination.

In IP Reputation, the <span class="notranslate">**Access Attempts**</span> section shows up to 500 recent events. Use its **View all** link to open the matching list. If the link specifies <span class="notranslate">**This registration only**</span>, clear that filter to include the host's earlier registrations when available.
