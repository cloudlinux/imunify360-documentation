---
title: Security operations
description: Trace a security event to a server, check malware cleanup history and find out how Imunify handled web requests, login attempts and PHP scripts.
---

# Security operations

Start with <span class="notranslate">**Security Events**</span> to see which rules trigger most often across your servers. If you already have a file path, a failed login or a specific web request to investigate, go directly to the relevant section below. If a visitor cannot reach a site, follow the [blocked website checklist](/imunify_portal/troubleshooting/#my-website-is-blocked).

The Portal shows what the agents reported. Make changes in Imunify on the affected server. Controls marked <span class="notranslate">**Coming Soon**</span> have no effect on the server.

[[toc]]

## Investigate security events

**Which servers reported the same rule?**

1. Open <span class="notranslate">**Security Events → Overview**</span> and select a period. Read the UTC range under each table title. The **as of** label tells you how long ago that range ended. Events after that time are excluded, even if they already appear in <span class="notranslate">**All events**</span>.
2. In <span class="notranslate">**Most Common Incident Types**</span>, use the filter beside <span class="notranslate">**Plugin**</span> to focus on one source, such as WAF. Each table shows up to eight results and has its own filter.
3. Check <span class="notranslate">**Servers qty**</span> to see how widespread the activity is. A rule name can cover several rule IDs. Hover over the ID followed by a plus sign to see the list.
4. Select the number under <span class="notranslate">**Hits**</span>. The Portal opens <span class="notranslate">**All events**</span> with the filters and time range behind that number. Select one server to narrow the results.
5. Expand an event to check the rule ID, scanner and message. For web requests, check the host, request URI and HTTP method when available. To change the period, select the **×** beside <span class="notranslate">**Overview window**</span>. The other filters stay in place.

Each row represents one **event**. The agent can group repeated occurrences into one event. The <span class="notranslate">**Count**</span> column tells you how many **hits** it represents. In this example, the server reported **2 events** with **438 + 714 = 1,152 hits**. The footer gives both totals for all matching rows.

[![All events filtered by server and WAF rule, with counts of 438 and 714 and a footer showing 2 events and 1,152 hits](/images/imunify-portal/filtered-events.png)](/images/imunify-portal/filtered-events.png)

Use <span class="notranslate">**Top Attacker IPs**</span> or <span class="notranslate">**Most Attacked Servers**</span> to start with an address or server instead. Select its hit count to see the events. Selecting the IP address itself opens <span class="notranslate">**IP Reputation**</span>. A rule can trigger many times without the firewall blocking the source IP. Look for a block record on the same server at the time of the request before attributing an outage to the firewall.

## Malware

**Where should I look first?** In <span class="notranslate">**Malware → Overview**</span>, check <span class="notranslate">**Top Infected Servers**</span> for servers with the most affected accounts during the selected period. <span class="notranslate">**Top Infected Accounts**</span> ranks accounts by the number of files still reported as infected. The account ranking reflects the latest data even when you change the period.

The <span class="notranslate">**Account Infection Rate Over Time**</span> chart shows the share of infected accounts per UTC day. It covers **7 to 15 UTC dates**. If you choose a shorter period, the chart shades the selected dates within the longer trend. The distinct account total covers the dates in the chart caption. An account infected on three days contributes to each daily count and only once to the total.

To look for the same malware elsewhere, hover over a shortened signature in <span class="notranslate">**Top 7 Malware Families**</span> to see the full name. Search for the full signature or a distinctive part in <span class="notranslate">**Detections**</span>. Leave out the dots at the end of a shortened label. The distribution by type compares the current week with the previous week.

**Was a particular file cleaned?**

1. Open <span class="notranslate">**Malware → Detections**</span>. Select the server and search for a file path, signature or hosting username. You can filter by file or database, scan type and status.
2. Filter by <span class="notranslate">**Infected**</span> for items that still need review or <span class="notranslate">**Cleaned**</span> for recorded cleanups. Expand the row and compare the full path with the affected site's directory. One account may host several sites.
3. Select <span class="notranslate">**File History**</span>. Compare the detection and cleanup times with the time the problem started. Hover over a relative time to see the timestamp.

[![A cleaned file with its detection details expanded and the File History button visible](/images/imunify-portal/malware-detections.png)](/images/imunify-portal/malware-detections.png)

**What does <span class="notranslate">All retained detections</span> cover?** Check the filter beside that label.

* **Account.** Links from an account or domain show files from the **192 hours (eight days)** before the account counters were last updated. To look further back, open <span class="notranslate">**Malware → Detections**</span> from the sidebar, [choose a date range](/imunify_portal/reports/#choose-a-time-range) and search by server and file path or username.
* **Scan.** In <span class="notranslate">**Servers**</span>, open the server and its <span class="notranslate">**Malware Scans**</span> tab. Select <span class="notranslate">**View Results**</span> beside a scan with findings. The list shows the results for that scan.

Use the server's [Malware Scanner](/dashboard/#malware-scanner) to start a new scan or [restore a clean version from backup](/dashboard/#how-to-restore-file).

## Web Protection

On <span class="notranslate">**Web Protection → Overview**</span>, the web application firewall (WAF) and Bot Protection cards show how many servers have each protection enabled. Each card counts only servers whose product includes that protection. Both cards exclude ImunifyAV and ImunifyAV+ servers. When servers are excluded, a note below the count tells you how many. Select a bar in the activity charts to inspect the events for that day in <span class="notranslate">**Security Events**</span>.

[![Web Protection overview with protection status cards and web application firewall activity](/images/imunify-portal/web-protection.png)](/images/imunify-portal/web-protection.png)

**Which rule matched a visitor's request?** Open <span class="notranslate">**WAF (ModSecurity)**</span>. Select the server, enter the visitor's IP and narrow the results by rule name or ID if you have it. Check <span class="notranslate">**Domain / Host**</span> and expand the matching row. For example, if a customer could browse a site but could not submit a form, compare the request URI and HTTP method with the form submission. Record the rule ID and time for the server administrator to review in [Incidents](/dashboard/#incidents).

**Did the visitor pass the challenge?** Open <span class="notranslate">**Bot Protection**</span> and filter by server and IP. Check the time, user agent and result. If 80 events passed and 20 failed, the overview shows an incident pass rate of 80%. <span class="notranslate">**Grouped**</span> means the agent combined several messages without a single pass or fail outcome. These rows appear in the list and are excluded from the rate. For server settings, see [Anti-bot protection](/dashboard/#anti-bot-protection).

## WordPress WAF

**Does a site have protection?** On <span class="notranslate">**WordPress WAF → Overview**</span>, <span class="notranslate">**Servers Enabled**</span> counts servers that last reported the setting enabled. <span class="notranslate">**Sites Protected**</span> counts WordPress sites with the Imunify Security plugin. Both show current coverage. The mode banner summarizes what happened to requests during the selected period. <span class="notranslate">**Partly blocking**</span> means some events were blocked and others logged.

[![WordPress WAF overview showing server and site coverage alongside incident counts](/images/imunify-portal/wordpress-waf.png)](/images/imunify-portal/wordpress-waf.png)

In <span class="notranslate">**Protected Sites**</span>, search by domain, server or account. Check the plugin version and protection mode. Hover over <span class="notranslate">**Not Protected**</span> for the reason when known. To find gaps in deployment, combine <span class="notranslate">**WP WAF Enabled**</span> with <span class="notranslate">**Not Protected**</span>. Check the listed sites against the [plugin installation and settings](/wordpress_plugin/hosting_providers/).

**Was an exploit attempt blocked?** From the overview, select an event count in <span class="notranslate">**Top Triggered Rules**</span> or <span class="notranslate">**Top Targeted Plugins/Themes**</span>. In <span class="notranslate">**Incidents**</span>, filter by domain or CVE ID. Expand a row to check the target, site path, request and mode. <span class="notranslate">**Block**</span> means the plugin stopped the request. <span class="notranslate">**Monitor**</span> means it logged the request only.

You can also expand a WordPress event in <span class="notranslate">**Security Events**</span> and select <span class="notranslate">**View in WordPress WAF**</span> to investigate it in the same time range.

The WordPress WAF table groups reports with the same server, domain, rule, CVE, attacker IP, target, software identifier and mode into **unique incidents**. Three identical reports produce one row with a count of three **events**. Check [Software Inventory](/imunify_portal/software/) to see which installed versions have the vulnerability.

## Intrusion Detection

Use <span class="notranslate">**Intrusion Detection → Overview**</span> to compare OSSEC alerts with authentication activity. Select a daily bar to open the corresponding events. PAM (Pluggable Authentication Modules) events include successful logins as well as failures and lockouts.

[![Intrusion Detection overview showing OSSEC and brute-force protection coverage and alert activity](/images/imunify-portal/intrusion-detection.png)](/images/imunify-portal/intrusion-detection.png)

**What triggered a system alert?** In <span class="notranslate">**OSSEC Alerts**</span>, select the server and search by IP or event text. Filter by severity and expand the row for the rule ID, event name and available alert details. Follow the IP link to check for other activity from that address.

**Why did a login fail?** In <span class="notranslate">**Brute-Force (PAM)**</span>, filter by server, source IP and service, such as SSH. Check events around the reported time.

* <span class="notranslate">**Failed Login**</span> records an unsuccessful attempt. The account name may be a guess. A name can also appear without a link if the account was created after the latest account report or the Portal could not check the list.
* <span class="notranslate">**Account Locked**</span>, <span class="notranslate">**IP Locked**</span> and <span class="notranslate">**Account+IP Locked**</span> identify the scope of a lock. Check the server's [PAM protection settings](/dashboard/#pam-brute-force-attack-protection) and confirm whether the lock is still active.

## Proactive Defense

**Which PHP script triggered protection?** Open <span class="notranslate">**Proactive Defense → Overview**</span>. Coverage includes servers in <span class="notranslate">**Log Only**</span> mode. Use the mode table's <span class="notranslate">**View**</span> link to identify these servers. The activity charts show blocked executions and terminated processes. For detections that the agent only logged, check Imunify on the server. The charts and <span class="notranslate">**Detected Events**</span> omit those detections. Compare the totals above the charts, since the two vertical scales can differ.

[![Proactive Defense overview showing the Blocked and Killed charts and protection coverage](/images/imunify-portal/proactive-defense.png)](/images/imunify-portal/proactive-defense.png)

1. Open <span class="notranslate">**Detected Events**</span> and select the server. To search by site, switch the search field from <span class="notranslate">**General**</span> to <span class="notranslate">**Domain**</span>. General searches paths, descriptions, accounts and IPs.
2. Check <span class="notranslate">**Action**</span>. <span class="notranslate">**Blocked**</span> means execution was prevented. <span class="notranslate">**Killed**</span> means a running process was terminated.
3. Expand the row for the full script path and description. Select the address under <span class="notranslate">**First Call IP**</span> to investigate the source of the first call to the script.

To include full paths in a [CSV export](/imunify_portal/reports/), enable <span class="notranslate">**Table settings → Columns → Script Path**</span>. Review the operating mode and any ignore rules in [Proactive Defense on the server](/dashboard/#proactive-defense).
