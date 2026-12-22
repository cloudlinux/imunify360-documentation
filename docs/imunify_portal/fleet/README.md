---
title: Servers, accounts and domains
description: See why a server or hosting account has a risk rating, find the sites it hosts, and compare the agent's reported configuration with the recommended values.
---

# Servers, accounts and domains

Open <span class="notranslate">**Servers**</span> for a hostname or server IP, <span class="notranslate">**Accounts**</span> for a hosting username, or <span class="notranslate">**Domains**</span> for a website. One server can host many accounts, each with several domains.

[[toc]]

## Servers

1. Open <span class="notranslate">**Servers**</span> and search by name, IP address or full server ID. Use the control panel filter to narrow the results.
2. If you have several CLN accounts, check the <span class="notranslate">**CLN Account**</span> filter. If it is locked to one account, choose <span class="notranslate">**All Accounts**</span> in <span class="notranslate">**Account Settings**</span> and save before comparing servers across accounts.
3. Select <span class="notranslate">**High Risk**</span> or <span class="notranslate">**Warning**</span> to focus on those servers. Select a server name to open its <span class="notranslate">**Overview**</span>. To go straight to settings that need review, select the fraction in <span class="notranslate">**Config Compliance**</span>.

[![Servers list with the control panel, product, infection rate, configuration compliance, account count and status for each server](/images/imunify-portal/servers.png)](/images/imunify-portal/servers.png)

### Why did a server receive this status?

On <span class="notranslate">**Overview**</span>, read <span class="notranslate">**Recommendations**</span> alongside <span class="notranslate">**Protection Status**</span>. A single disabled protection can trigger a recommendation even when the server's risk rating stays the same.

To see the thresholds in effect, open the [Dashboard](/imunify_portal/dashboard/), hover over the <span class="notranslate">**Servers**</span> card and select its gear. <span class="notranslate">**Server Status Settings**</span> shows the conditions for each level. CLN users can inspect them but cannot change them. If <span class="notranslate">**The minimum is a floor**</span> is on, the rate must exceed both the fixed and fleet-based thresholds. With it off, exceeding either threshold is enough.

The Portal evaluates <span class="notranslate">**High Risk**</span> first. With the default settings, any one of these conditions is enough.

* The seven-day infection rate exceeds **both 2% and twice the fleet average**. For a fleet average of 1.5%, the server must exceed 3% to meet this condition.
* At least five hosting accounts have a critical vulnerability and they represent at least half the server's accounts. A server with 20 accounts needs 10 affected accounts to meet this condition.
* At least two recommended protections are disabled. The Portal checks WAF, Proactive Defense, Malware Scanner, Brute Force Protection and OSSEC. Only Proactive Defense and Brute Force Protection report an on/off state, so both must be off. This condition cannot apply to ImunifyAV or ImunifyAV+. Bot Protection contributes to the <span class="notranslate">**Active**</span> count but does not affect the risk rating.

If no High Risk condition applies, the default <span class="notranslate">**Warning**</span> conditions include an infection rate above both 1% and 1.5 times the fleet average, one account with a critical vulnerability, or at least two accounts with high-severity vulnerabilities. <span class="notranslate">**Secure**</span> means the server met none of the enabled risk conditions. Individual accounts can still need attention.

If the agent reports users without sending the account list, the server can also receive a warning. A dash in <span class="notranslate">**Accounts**</span> and <span class="notranslate">**Infection Rate**</span> means the Portal lacks the information to calculate those values. Check the agent on the server.

### Follow a recommendation

* Select <span class="notranslate">**View Vulnerable Accounts**</span> when available to see users on this server, filtered by severity when the recommendation identifies one.
* Under <span class="notranslate">**Quick Navigation**</span>, select <span class="notranslate">**Vulnerabilities**</span> to open [Software Inventory](/imunify_portal/software/) for vulnerable versions on the server. The card adds up vulnerabilities across accounts. One advisory affecting three accounts can contribute three to the card while the inventory shows a single affected version.
* Select <span class="notranslate">**Review Configuration**</span> to compare the agent's report with the recommendations. Check the full list there, as the overview highlights only selected differences.

## Server activity

Open a server and select <span class="notranslate">**Activity**</span>. Choose a period around the time the customer reported the problem. The first four cards open lists for that server and period.

[![Server Activity showing incidents, network blocks, Proactive Defense events, malware activity and infection rate for the selected period](/images/imunify-portal/server-activity.png)](/images/imunify-portal/server-activity.png)

| Card | What to check |
| --- | --- |
| <span class="notranslate">**Incidents**</span> | Open the event list to identify which rules triggered. |
| <span class="notranslate">**Network Protection**</span> | Check the [Blocked IPs Log](/imunify_portal/network/) for the server’s decisions, including challenges. Check the [IP status](/imunify_portal/network/#what-does-the-ip-status-mean) separately. |
| <span class="notranslate">**Proactive Defense**</span> | In this example, 4 of 10 events were blocked. <span class="notranslate">**Active**</span> means the server recorded events in the period. Check <span class="notranslate">**Overview → Protection Status**</span> for the latest reported setting. |
| <span class="notranslate">**Malware Activity**</span> | Read the two counts as infected and cleaned. Open the list to check paths and timestamps. |

Use <span class="notranslate">**Security Activity Over Time**</span> to locate a spike. The bars cover whole UTC dates, so the first and last bars may include activity outside the hours you selected.

### How the infection rate works

For each day, the Portal counts accounts with confirmed malware once per account. It averages the daily counts, including zero for days without detections. It then divides that average by the server's current account count and caps the resulting percentage at 100%. For example, on a server with 100 accounts, daily counts of 3, 0 and 0 give a three-day rate of **1%**.

The server status uses the last seven UTC dates, including today. The <span class="notranslate">**Infection Rate**</span> card uses the number of days in the selected period, rounded up to whole days and ending on its last UTC date. Choose <span class="notranslate">**Last 7 days**</span> to compare it with the server list. Selecting the rate opens the fleet malware overview. Use <span class="notranslate">**Malware Activity**</span> to stay on one server.

### Check a scan

Open <span class="notranslate">**Malware Scans**</span> to review the scan type, status, objects scanned and results. Choose <span class="notranslate">**View Results**</span> for a scan with detections to [inspect its findings](/imunify_portal/security/#malware). The list shows the latest 5,000 scans in the selected period. To find an older scan, choose a range that ends earlier. The server’s <span class="notranslate">**Ignore List**</span> tab is marked <span class="notranslate">Coming Soon</span>. Start new scans and review exclusions in [Malware Scanner](/dashboard/#malware-scanner) on the server.

## Accounts

Search <span class="notranslate">**Accounts**</span> by username, primary domain, server name or server IP. Confirm the server if usernames repeat. For an addon, subdomain or parked domain, use [Domains](#domains) or [Dashboard search](/imunify_portal/dashboard/#find-a-server-account-or-domain).

By default, an active infection or a critical vulnerability makes an account <span class="notranslate">**High Risk**</span>. Other vulnerabilities, including those of unknown severity, give it <span class="notranslate">**Warning**</span> if it has no High Risk condition. Inspect the active rules using the gear on the Dashboard's <span class="notranslate">**Accounts**</span> card.

[![Account user32 with four infected items, 19 cleaned items, eight vulnerabilities and five domains](/images/imunify-portal/account-details.png)](/images/imunify-portal/account-details.png)

* **Malware.** In the account list, **4 / 19** for `user32` means four infected items and 19 cleaned items. Both counts cover detections in the **192 hours (eight days)** before the last counter update. Select <span class="notranslate">**Malware Detected**</span> or <span class="notranslate">**Malware Cleaned**</span> for details. The <span class="notranslate">**Recent Malware Activity**</span> period affects only that list. <span class="notranslate">**View all**</span> opens the [account's eight-day results](/imunify_portal/security/#malware).
* **Domains.** The overview previews up to five domains, with the primary domain first. Select <span class="notranslate">**View all domains**</span> to see the account's full list.
* **Vulnerabilities.** The tab counts distinct advisories. Each finding represents a combination of advisory, domain and version. The same issue on two sites can give one vulnerability and two findings. Search by domain or CVE to identify the affected application.

## Domains

Search by domain, username or server name. To narrow the results, filter by server or domain type. <span class="notranslate">**Primary**</span> identifies the account's main domain, <span class="notranslate">**Addon**</span> an additional domain, <span class="notranslate">**Subdomain**</span> a name under another domain and <span class="notranslate">**Parked**</span> an alias.

[![shop.example.com on server4.example.com showing malware counts for the hosting account user32](/images/imunify-portal/domain-details.png)](/images/imunify-portal/domain-details.png)

Select a domain to see its hosting username, primary domain and server. Under <span class="notranslate">**Quick Actions**</span>, choose <span class="notranslate">**View Account Details**</span> to investigate the user or <span class="notranslate">**View Server Details**</span> to compare other sites on the server.

<span class="notranslate">**With Malware**</span> lists domains whose account has an uncleaned detection. All five domains of `user32` share the same four detections. Open <span class="notranslate">**Malware Detections**</span> for the account's eight-day results and check file paths to identify the site. <span class="notranslate">**Security Events**</span> covers the entire server. Confirm the site and time.

## Review server configuration

1. In <span class="notranslate">**Servers**</span>, select the server and open <span class="notranslate">**Configuration**</span>. Hover over <span class="notranslate">**Last synced**</span> for the report time. By default, the agent reports every eight hours and when system settings change. Confirm recent changes on the server if the report is old.
2. Turn on <span class="notranslate">**Show only settings to review**</span>. In the example, 21 of 28 settings match, leaving seven to review. A setting marked <span class="notranslate">**Not reported**</span> also needs review.
3. Expand <span class="notranslate">**Raw Configuration**</span> to find the exact keys and values the agent sent.

[![Configuration report showing the last sync, 21 of 28 settings matching recommendations and two of the seven settings to review](/images/imunify-portal/server-configuration.png)](/images/imunify-portal/server-configuration.png)

The comparison covers settings for the installed product. A protection marked <span class="notranslate">**Not in ImunifyAV+**</span> on the overview falls outside that product. <span class="notranslate">**Disabled**</span> on a switch in the configuration means the agent reported it as off. An included protection can be active and still differ from the recommendation. For example, Proactive Defense in `LOG` mode records events, while the recommended `KILL` mode stops malicious PHP processes.

The separate <span class="notranslate">**Configuration Management**</span> page is marked <span class="notranslate">Coming Soon</span>. Make changes in [Settings](/dashboard/#settings) on the server or consult the [configuration file reference](/config_file_description/) and [CLI configuration commands](/command_line_interface/#config).
