---
title: Troubleshooting and common scenarios
description: Investigate blocked visits, CAPTCHA challenges, failed WordPress logins, missing files, vulnerable software, server risk and disabled protections.
---

# Troubleshooting and common scenarios

Ask for the domain, time and time zone, and what the visitor tried to do. For access problems, get their public IP at the time. Convert the time to UTC and [find the domain](/imunify_portal/dashboard/#find-a-server-account-or-domain) to confirm the hosting account and server.

[[toc]]

## My website is blocked

1. Open [IP Reputation](/imunify_portal/network/#investigate-an-ip-address), enter the IP and select <span class="notranslate">**Investigate**</span>. Choose a period around the visit. Check whether the affected server appears in the results.
2. In <span class="notranslate">**Network Protection → Blocked IPs Log**</span>, search for the address and select the server. Expand a matching row. Check the action, trigger, time and lifetime. A <span class="notranslate">**Drop**</span> can explain a timeout. A challenge calls for a [different investigation](#visitors-see-a-captcha).
3. For an HTTP error, open <span class="notranslate">**Web Protection → WAF (ModSecurity)**</span>. Search by IP, select the server and compare the host, request path and time with the failed request. Check the denial information in [IP Incidents Summary](/imunify_portal/network/#investigate-an-ip-address).

**What you can tell the visitor.** A matching WAF denial explains a failed request. A 403 alone is inconclusive. The [IP status](/imunify_portal/network/#what-does-the-ip-status-mean) covers all visible servers at the last check. <span class="notranslate">**Greylisted**</span> indicates a challenge. <span class="notranslate">**Not Listed**</span> can follow an expired decision. Match the [recorded action](/imunify_portal/network/#blocked-ips-log) to the server and visit, then check the [server firewall](/dashboard/#firewall) for current enforcement.

## I cannot log in to WordPress

1. In <span class="notranslate">**Web Protection → WAF (ModSecurity)**</span>, find the IP and server. Expand events around the login time. Compare the host, HTTP method and login path. A site may use a custom login URL.
2. Open <span class="notranslate">**WordPress WAF → Protected Sites**</span> and find the domain. In <span class="notranslate">**Incidents**</span>, check the same domain and time. Expand any matching incident. <span class="notranslate">**Block**</span> indicates intervention. <span class="notranslate">**Monitor**</span> records the match only.
3. Check the [Blocked IPs Log](/imunify_portal/network/#blocked-ips-log) for a separate firewall action against the visitor's address.

**What to report.** Send the matching rule, action and time to the administrator. If there is no corresponding denial, ask them to check the web server and WordPress login logs. A failed SSH or control panel login in [Brute-Force (PAM)](/imunify_portal/security/#intrusion-detection) concerns that service. It cannot establish why a WordPress password was rejected.

## My website stopped working after malware cleanup

1. On the domain page, select <span class="notranslate">**Malware Detections**</span>. This opens the hosting account's detections for the eight days covered by its counters. For older files, open <span class="notranslate">**Malware → Detections**</span> from the sidebar, choose the [dates around the incident](/imunify_portal/reports/#choose-a-time-range) and filter by server and path. Compare the full file path with the affected site's directory, especially on accounts that host several domains.
2. Filter by <span class="notranslate">**Cleaned**</span>, search for the file and expand the matching row. Open [File History](/imunify_portal/security/#malware) and compare the cleanup time with the first reported failure.
3. If you know which scan ran, open the server's <span class="notranslate">**Malware Scans**</span> tab and select <span class="notranslate">**View Results**</span> for that scan. Check whether other files in the same site were affected.

**What to report.** Record the path, signature, scan and cleanup time. A cleanup before the first error establishes the sequence of events. Ask the administrator to compare the affected file with a known good copy, review the site's error log and evaluate recovery in the [server's Malware Scanner](/dashboard/#malware-scanner). The Portal cannot restore files.

## Visitors see a CAPTCHA

1. Open [Access Attempts](/imunify_portal/network/#access-attempts), enter the full IP and choose the server and period. Check <span class="notranslate">**Reason**</span>, <span class="notranslate">**Block Reasons**</span> and <span class="notranslate">**Times**</span>. In the example, one event records three requests answered with the verification page.
2. In <span class="notranslate">**Blocked IPs Log**</span>, look for <span class="notranslate">**Captcha**</span> or <span class="notranslate">**SplashScreen**</span>. Expand the entry to identify the trigger.
3. In <span class="notranslate">**Web Protection → Bot Protection**</span>, compare the IP, server, time and user agent. Look for <span class="notranslate">**Passed**</span> or <span class="notranslate">**Failed**</span>. A <span class="notranslate">**Grouped**</span> row has no single outcome.

[![An expanded WebShield event for 203.0.113.213 with three requests, Agent Time and First Seen](/images/imunify-portal/access-attempts.png)](/images/imunify-portal/access-attempts.png)

**What to report.** Give the administrator the reason, time and challenge result if available. A visitor who passed a challenge may still appear <span class="notranslate">**Greylisted**</span> until the original decision expires. Check <span class="notranslate">**Unblock History**</span> for a recorded removal. For repeated challenges, ask the administrator to review [Anti-bot protection](/dashboard/#anti-bot-protection) on that server.

## Which servers have vulnerable software?

1. Open [Software Inventory](/imunify_portal/software/#find-a-vulnerable-version). Search for the plugin and compare the platform and installed versions with the advisory.
2. Open each relevant version and confirm the advisory or CVE on <span class="notranslate">**Vulnerabilities**</span>. Return to the inventory and use the row's <span class="notranslate">**Servers**</span> action.
3. Use <span class="notranslate">**Accounts**</span> to identify the hosting users. For one site, open the account's vulnerabilities and search by domain or CVE.

**What to report.** List each server once, with its versions, advisory and affected accounts. A vulnerable version alone does not establish an infection.

## Why is my server marked High Risk?

1. Open <span class="notranslate">**Servers → High Risk**</span> and select the server. Read <span class="notranslate">**Recommendations**</span> and <span class="notranslate">**Protection Status**</span> together.
2. Check the [status conditions](/imunify_portal/fleet/#servers). A high infection rate, critical vulnerabilities affecting many accounts or several disabled protections can each explain the rating.
3. For an infection warning, select <span class="notranslate">**Activity → Last 7 days**</span>. This aligns the period with the server rating. Use <span class="notranslate">**Malware Activity**</span> to identify affected accounts. For a vulnerability warning, follow <span class="notranslate">**View Vulnerable Accounts**</span> when available.

[![High Risk server with five of six protections active and recommendations for a high infection rate, vulnerable software and disabled Proactive Defense](/images/imunify-portal/server-overview.png)](/images/imunify-portal/server-overview.png)

**What to report.** Name the condition and the value behind it. In this example, the server reports a 3.97% infection rate and flags it for review. The separate configuration score of 21/28 counts settings that match recommendations. It does not measure infected accounts.

## Which servers have disabled protection?

1. Choose the relevant overview. <span class="notranslate">**Web Protection**</span> shows WAF and Bot Protection coverage. <span class="notranslate">**Intrusion Detection**</span> shows OSSEC and brute-force protection. <span class="notranslate">**Proactive Defense**</span> groups servers by mode.
2. Check the number of servers that include the protection. Follow the link for unprotected servers where available. For Proactive Defense, choose <span class="notranslate">**View**</span> on the disabled row.
3. Open a server and confirm the module under <span class="notranslate">**Protection Status**</span>. Check [Configuration](/imunify_portal/fleet/#review-server-configuration) and the last sync time before requesting a change.

**What to report.** List servers where the product includes the feature and the agent reports it as disabled. Record missing reports separately. A module marked <span class="notranslate">**Not in ImunifyAV+**</span> is outside the product. A recommendation to change a setting can also apply to an active module.

## Sign-in and missing data

| What you see in English | What to check |
| --- | --- |
| <span class="notranslate">Your CloudLinux Network login has no access to Imunify Portal.</span> | Ask the CLN account owner to check your [role](/imunify_portal/#roles-and-account-selection). |
| <span class="notranslate">This CloudLinux Network account is not connected to Imunify Portal.</span> | Contact [CloudLinux Support](https://cloudlinux.zendesk.com/hc/en-us/requests/new) to check the connection. |
| <span class="notranslate">Your CloudLinux Network sign-in has expired.</span> | Start again from the [sign-in page](https://portal.imunify360.com/login) and finish in the same tab. |
| <span class="notranslate">This CloudLinux Network sign-in was already used.</span> | Start again from the [Portal sign-in page](https://portal.imunify360.com/login). Avoid reusing the return URL from CLN. |
| You return to the sign-in page without a message | Start again and finish in the same browser tab within 15 minutes. Check that the browser allows site data for the Portal. |
| <span class="notranslate">**No Imunify servers yet**</span> | Check that your CLN account holds the license and the agent is installed and reporting. Data usually appears within an hour of the first report. Select <span class="notranslate">**Check Again**</span>. |
| One server is missing | Check the selected CLN account and clear any server filters. Confirm on the server that the agent has reported in the last 15 days. If another CLN account holds the license, ask Support to check the [account connection](/imunify_portal/#roles-and-account-selection). |
| No matching results | Check the [UTC range and filters](/imunify_portal/reports/), including filters set by a link. Allow time for recent events to arrive. |
| A section is unavailable | Retry before ruling out a problem. The missing section may have failed to load. |

If you [submit a support request](https://cloudlinux.zendesk.com/hc/en-us/requests/new), include **Imunify Portal** in the subject. Give the page name, UTC interval, filters and steps that led to the problem. Omit passwords, tokens, license keys and unrelated customer data.
