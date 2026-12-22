---
title: Imunify Portal
description: Sign in with CloudLinux Network, find a website across your servers and investigate security issues with Imunify Portal.
---

# Imunify Portal

When a website owner reports a problem, start with the domain name. [Imunify Portal](https://portal.imunify360.com/login) shows you which account hosts the site, which server to check and what the Imunify agent reported. Hosting administrators can also review the entire fleet to find servers that need attention.

::: tip Public beta
The Portal is read-only. You can investigate and export results here. To change protection settings, start a scan or restore a file, open Imunify on the affected server.
:::

[[toc]]

## Where to start

| I want to… | Open |
| --- | --- |
| Review today's priorities or find a website | [Dashboard](/imunify_portal/dashboard/) |
| Understand a risk rating or compare server settings | [Servers, accounts and domains](/imunify_portal/fleet/) |
| Check a rule, login attempt, malware detection or PHP event | [Security operations](/imunify_portal/security/) |
| Find out why a visitor could not reach a site | [Network protection and IP reputation](/imunify_portal/network/) |
| Find vulnerable versions and the accounts that run them | [Software inventory](/imunify_portal/software/) |
| Choose dates, filter a list or download a CSV file | [Working with reports](/imunify_portal/reports/) |
| Work through a customer report or a server alert | [Troubleshooting and common scenarios](/imunify_portal/troubleshooting/) |

The examples and screenshots in this guide use demo servers and fictional activity. Select a screenshot to see it at full size.

## Access and licensing

Imunify360 and ImunifyAV+ licenses held directly in your [CloudLinux Network (CLN) account](https://cln.cloudlinux.com/) include Portal access at no extra cost. If a control panel vendor or reseller holds a license in its own account, the corresponding server will be missing from yours.

If your licensed server already reports to Imunify, you can sign in without installing software, editing configuration files or running an agent command. For a new server, follow the installation instructions for [Imunify360](/installation/#installation-instructions) or [ImunifyAV+](/imunifyav/#installation-guide).

The [Multi-server Dashboard](/dashboard/#multi-server-dashboard) in your server control panel uses server keys. The hosted Portal finds servers through CLN without a server key.

## Sign in with CLN

1. Open the [Portal sign-in page](https://portal.imunify360.com/login) and select <span class="notranslate">**Sign in with CloudLinux Network**</span>.
2. Complete sign-in on the CLN page. Enter your CLN credentials only there. The username and password fields on the Portal page are for a separate Portal login.
3. On your first visit, the Portal automatically connects the CLN account you signed in with. The <span class="notranslate">**Dashboard**</span> shows the servers reporting to that account. If no server in your organization has reported in the last 15 days, you may see [No Imunify servers yet](/imunify_portal/troubleshooting/#sign-in-and-missing-data) in place of the Dashboard.

[![Portal sign-in page with the language menu open and a CloudLinux Network button above the password form](/images/imunify-portal/sign-in.png)](/images/imunify-portal/sign-in.png)

**Already in CLN?** Select <span class="notranslate">**Imunify360 → Imunify Portal**</span>. The Portal opens in a new tab and may sign you in automatically. If you see the sign-in page, use the CLN button.

To end your Portal session, open <span class="notranslate">**Account Settings → Sign Out**</span>. On the <span class="notranslate">**No Imunify servers yet**</span> page, select <span class="notranslate">**Sign Out**</span> directly. Your CLN session stays active. On a shared computer, sign out of CLN as well.

## Roles and account selection

**Who can see the servers?** The following CLN roles give read-only access to the account's servers.

* <span class="notranslate">Owner</span>
* <span class="notranslate">Account admin</span>
* <span class="notranslate">Servers and licences</span>
* <span class="notranslate">Servers</span>
* <span class="notranslate">Read-only</span>
* <span class="notranslate">Read-only and billing</span>

If you have only the Billing or Centralized Monitoring role, or no role, ask the CLN account owner for one of the roles above. The owner manages roles in CLN. Even the owner cannot restrict a Portal user to a group of servers or change server settings in the Portal.

**Which account am I viewing?** A CLN account holds licenses. A hosting account is a user on a server and may own several domains. The <span class="notranslate">**Accounts**</span> page lists hosting users.

Signing in with one CLN account does not automatically connect the other accounts in your company. If an account is missing, ask [CloudLinux Support](https://cloudlinux.zendesk.com/hc/en-us/requests/new) to check whether it can be connected to the same organization.

If you have access to several CLN accounts, you can choose which servers appear across all reports.

1. Open <span class="notranslate">**Account Settings**</span> at the bottom of the sidebar, next to your login name or CLN role.
2. Under <span class="notranslate">**CLN Account**</span>, choose one account or <span class="notranslate">**All Accounts**</span>.
3. Select <span class="notranslate">**Save**</span>. The Dashboard reopens with the new selection. [Search for a domain](/imunify_portal/dashboard/#find-a-server-account-or-domain) to confirm you can see the site.

## Choose a language

Open the globe menu at the top right of the sign-in page or beside the theme button at the bottom of the sidebar. On <span class="notranslate">**No Imunify servers yet**</span>, use the globe at the top right.

Choose <span class="notranslate">**English**</span>, <span class="notranslate">**Español**</span> (Latin American Spanish) or <span class="notranslate">**Português (Brasil)**</span>. The change takes effect immediately and preserves your filters and CLN account selection. This guide uses the English labels.

The Portal remembers your choice in this browser across logins. Otherwise it uses the first supported language in your browser preferences, with English as the fallback. To use English in one tab, open the [English sign-in page](https://portal.imunify360.com/login?lang=en).

## What you can change

You can switch themes, choose [Dashboard cards](/imunify_portal/dashboard/#decide-what-to-investigate-first) and [customize tables](/imunify_portal/reports/#customize-a-table). CLN users can view server and account status thresholds.

Open [a server's Configuration tab](/imunify_portal/fleet/#review-server-configuration) to compare reported settings with recommendations. The separate <span class="notranslate">**Configuration Management**</span> page and actions marked <span class="notranslate">**soon**</span> or <span class="notranslate">**Coming Soon**</span> are unavailable in the beta. Choosing one of those actions leaves the server unchanged.
