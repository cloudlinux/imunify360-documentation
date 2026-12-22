---
title: Dashboard
description: Find the server behind a website, identify high-risk accounts, and trace changes in malware, firewall and bot activity to the records behind the totals.
---

# Dashboard

Open <span class="notranslate">**Dashboard**</span> to review the servers in your selected CloudLinux Network (CLN) account or accounts. For a daily review, start with the status counts at the top. If a customer has already given you a domain or IP address, go straight to [search](#find-a-server-account-or-domain).

[[toc]]

## Decide what to investigate first

The <span class="notranslate">**Summary**</span> cards show the latest inventory and status counts. Changing the activity period below the cards leaves these counts in place.

[![Fleet Security Dashboard with status counts for servers and hosting accounts and a breakdown of vulnerable software](/images/imunify-portal/dashboard-summary.png)](/images/imunify-portal/dashboard-summary.png)

| Card | How to read the numbers from left to right |
| --- | --- |
| <span class="notranslate">**Servers**</span> | Servers classified as <span class="notranslate">High Risk</span>, <span class="notranslate">Warning</span> and <span class="notranslate">Secure</span>. Start with the first count and open a server to review its recommendations. |
| <span class="notranslate">**Accounts**</span> | Hosting accounts in the same three categories. One server can host many accounts. Select the first count to find accounts that need attention, even on servers with a lower risk rating. |
| <span class="notranslate">**Vulnerable Software**</span> | Vulnerable application and version pairs grouped by severity. <span class="notranslate">Critical</span> and <span class="notranslate">High</span> come first. <span class="notranslate">Other</span> includes medium, low and unknown severity. One version installed on 30 sites counts once. |

Hover over a count to see its label and exact value. Select the count to open a filtered list, or the card title to see the entire list it summarizes. For example, select the critical count on <span class="notranslate">**Vulnerable Software**</span> to list the versions with critical vulnerabilities. Open a version to [find the affected accounts](/imunify_portal/software/#affected-accounts).

Use the gear beside <span class="notranslate">**Summary**</span> to show or hide cards in this browser. Hover over an individual card to reveal its own gear. On the software card, you can switch between a single total and the severity breakdown. On the other two cards, you can [inspect the status thresholds](/imunify_portal/fleet/#servers). The thresholds apply to your Portal login in this organization. CLN users can view them.

## Find a server, account or domain

1. Enter a domain, hosting username, server name, full server ID or IP address in the search box below <span class="notranslate">**Summary**</span>. The Portal starts matching server names and server IPs from the first character. Account and domain searches start after three characters.
2. Check the result type. A domain can match a server name and a hosting account as well as a website. Select the row marked <span class="notranslate">**Domain**</span> to see both the site's owner and its server. You can also use the arrow keys and press **Enter**.
3. On the [domain page](/imunify_portal/fleet/#domains), confirm the username and server before following a link to malware or security events.

[![Search results for migrated-one.example.com showing the domain and its hosting account on migration-target.example.com](/images/imunify-portal/dashboard-search.png)](/images/imunify-portal/dashboard-search.png)

The dropdown shows up to ten results. If a short search matches many sites, enter the full domain or open the corresponding list in the sidebar. A complete IP address offers a shortcut to [IP Reputation](/imunify_portal/network/) unless it matches a server's own IP address.

## Trace a total to the underlying records

Choose the period beside the search box. In <span class="notranslate">**Security Impact Summary**</span>, hover over a tile to check the time range it counted, then select the tile to open the corresponding report.

| Select | What opens |
| --- | --- |
| <span class="notranslate">Malware Cleaned</span> | Detections filtered to cleaned items |
| <span class="notranslate">Proactive Defense</span> | Detected PHP events for the selected period |
| <span class="notranslate">WAF Incidents</span> or <span class="notranslate">WordPress WAF Incidents</span> | The incident list for the corresponding firewall |
| <span class="notranslate">OSSEC Detections</span> | OSSEC alerts under Intrusion Detection |
| <span class="notranslate">Brute Force Incidents</span> or <span class="notranslate">Bot Protection Incidents</span> | Security events filtered by type |
| <span class="notranslate">IP Blocks Applied</span> | The Blocked IPs Log, including challenges, for the whole UTC days covered by the period |

To see which rule, IP or server accounted for the most hits, select one of the three rankings below the totals. Each opens <span class="notranslate">**Security Events → Overview**</span>. Each ranking shows the row with the most hits for a single plugin. One IP can appear under several plugins. Top attacker rankings exclude loopback and IPv6 link-local addresses.

A single event can contain several hits. When comparing an incident tile with its [events list](/imunify_portal/security/), use the event total. When following a ranking, use the hits total. If a read fails, retry before interpreting a missing value as zero.

## Read the daily charts

[![Security Activity charts showing daily WAF, Bot Protection, Malware and OSSEC events](/images/imunify-portal/dashboard-activity.png)](/images/imunify-portal/dashboard-activity.png)

**When did activity change?** Hover over a bar in <span class="notranslate">**Security Activity**</span> to see the date and count. Check the time shown below the charts before comparing the latest day with a complete day. The malware chart counts detections across whole UTC days. It can show more activity than the <span class="notranslate">**Malware Cleaned**</span> tile because it also includes infections with no recorded cleanup.

**How widespread was the malware?** Hover over a day in the <span class="notranslate">**Infection Rate**</span> chart to see the daily infected account count and the current account total used for the percentage. Ten confirmed detections on one account on the same day contribute one infected account. A rise in detections with little change in the rate can point to repeated detections on a few accounts.

**Did visitors pass their challenges?** In <span class="notranslate">**Bot Protection Overview**</span>, the pass rate uses answered challenges. For example, suppose 20 of 100 challenges received an answer. With 18 <span class="notranslate">**Passed**</span> and 2 <span class="notranslate">**Blocked**</span>, the pass rate is 18 out of 20, or **90%**. Unanswered challenges contribute only to <span class="notranslate">**Challenges Served**</span>. Select <span class="notranslate">**View all incidents**</span> to review the bot events for the [selected period](/imunify_portal/reports/).
