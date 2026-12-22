---
title: Software inventory
description: Find installed versions of web applications, plugins and themes. Review known vulnerabilities and identify the hosting accounts and servers to check.
---

# Software inventory

Use <span class="notranslate">**Software Inventory**</span> to find which versions your servers run and which sites need attention.

Each row represents one reported application and version. Two versions of a plugin across 40 servers take two rows. The [Dashboard](/imunify_portal/dashboard/) also counts each vulnerable version once.

[[toc]]

## Find a vulnerable version

1. Open <span class="notranslate">**Software Inventory**</span> and select <span class="notranslate">**Vulnerable**</span>. You can also start from the <span class="notranslate">**Vulnerable Software**</span> card on the Dashboard.
2. Enter at least three characters of the software name. If the advisory concerns a plugin, choose <span class="notranslate">**Plugin**</span> under <span class="notranslate">**All Types**</span>. The other options cover content management systems (CMS), themes, scripts and other software.
3. Check <span class="notranslate">**Platform**</span> and <span class="notranslate">**Version**</span> against the advisory. If you cannot find a version, select <span class="notranslate">**All**</span> to include versions with no known vulnerabilities in the current catalog.
4. The list opens with the most installations first. The down arrow on <span class="notranslate">**Installations**</span> shows that order. Select the heading to reverse it. <span class="notranslate">**Table settings → Reset**</span> restores the default order and layout. Choose <span class="notranslate">**Servers**</span> on a row to identify the hosts to update.

In the demo, **Gravity Forms 2.4.16** has 24 installations on 24 servers. The Portal identified 18 hosting accounts. **+6** flags [unattributed installations](#affected-accounts).

[![Software Inventory showing 24 installations of Gravity Forms 2.4.16, 18 accounts and six unattributed installations](/images/imunify-portal/software-inventory.png)](/images/imunify-portal/software-inventory.png)

## Read the risk status

| Status | How to interpret it |
| --- | --- |
| <span class="notranslate">**Vulnerable**</span> | The vulnerability catalog lists at least one issue for this version. This status takes priority over <span class="notranslate">Outdated</span>. |
| <span class="notranslate">**Outdated**</span> | The Portal found a newer release of this WordPress component and no matching advisory for the installed version. |
| <span class="notranslate">**Up to Date**</span> | The Portal found no matching advisory and did not identify a newer release through its version comparison. |

The Portal compares release numbers only for WordPress components with comparable numeric versions. For other platforms, or when release information is missing, a version can appear as <span class="notranslate">**Up to Date**</span> even if the vendor has released an update. Check the vendor's release information before closing an update request.

Under <span class="notranslate">**Vulnerable**</span>, the severity filter uses the highest severity for each version. A version with one critical issue and two high-severity issues appears under <span class="notranslate">**Critical**</span> and has **3** in <span class="notranslate">**Vulns**</span>. The <span class="notranslate">**Other**</span> group covers medium, low and unknown severity. The tab counts include every severity. The table footer gives the total for your active filters.

## Check a vulnerability

Select an inventory row to open the version's details. On the <span class="notranslate">**Vulnerabilities**</span> tab, check the severity, application and vulnerability title from the Imunify Threat Intelligence catalog.

If <span class="notranslate">**Vuln ID**</span> is a link, select it to read the advisory. A linked <span class="notranslate">**CVE**</span> opens the National Vulnerability Database. An advisory can appear without a CVE.

[![Gravity Forms 2.4.16 showing the vulnerability title, linked CVE and Affected Accounts tab with 18 accounts](/images/imunify-portal/software-details.png)](/images/imunify-portal/software-details.png)

A catalog match identifies potential exposure. To investigate a suspected compromise, check [security events and malware detections](/imunify_portal/security/) for the affected server and hosting account.

## Affected accounts

Open <span class="notranslate">**Affected Accounts**</span> on the version page. This tab lists hosting accounts with installations of that version, including accounts with zero reported vulnerabilities. Search by account name, server name or server IP. An account with zero findings for this version will have no matching entry in its vulnerability list. For an account with findings, select its username to open the account's <span class="notranslate">**Vulnerabilities**</span> tab, then search by domain or CVE to identify the relevant sites.

An account can run the same plugin on several sites. Suppose two accounts each have three copies of a plugin version with one advisory. The inventory can show six installations, two accounts and one vulnerability.

The <span class="notranslate">**Affected Accounts**</span> column beside an advisory counts accounts with at least one installation that qualifies for a finding. Installations without a domain and inactive WordPress plugins and themes are excluded from findings. If the plugin is active on three sites under one account and inactive on all sites under the other, the advisory shows one affected account while the tab lists both.

A **+N** marker before the account count flags installations the Portal could not link to a hosting account. On the version page, look for <span class="notranslate">**+N unattributed**</span>. Hover over the marker or read the note above the account list to see how many installations lack a hosting account. The marker counts Unix users when that information is available. Otherwise, it counts installations. If <span class="notranslate">**Accounts**</span> is disabled, use <span class="notranslate">**Servers**</span> when available to identify the hosts to inspect.

## Check one server

Open <span class="notranslate">**Servers**</span>, select a server and choose <span class="notranslate">**Vulnerabilities**</span> on its <span class="notranslate">**Overview**</span> tab. The inventory opens with that server and <span class="notranslate">**Vulnerable**</span> selected.

* <span class="notranslate">**Installations**</span> and <span class="notranslate">**Accounts**</span> count only that server. Use the row's <span class="notranslate">**Accounts**</span> action to keep the server filter.
* The risk and vulnerability count describe the version wherever it is installed. Opening the version details or choosing <span class="notranslate">**Servers**</span> shows the version across your visible servers.

Use [CSV export](/imunify_portal/reports/) to prepare a list for the administrator. After an update, check the installed version again. The Portal checks for vulnerabilities on an hourly schedule, so the findings can take longer to refresh than the inventory.
