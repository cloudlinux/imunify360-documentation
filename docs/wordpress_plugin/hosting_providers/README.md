---
title: 'Imunify Security Plugin for WordPress: Hosting Provider Guide'
description: How hosting providers and server administrators install the Imunify Security plugin for WordPress, check a rollout, and control its Web Application Firewall and AI Bot Management.
---

# Hosting Provider Guide

[[toc]]

::: tip Are you a WordPress site owner?
This page is written for **hosting providers and server administrators**. It covers requirements, installation on your servers, and the settings you control.

If you manage a WordPress site and want to know what the plugin does and what you can change in the WordPress dashboard, see the <span class="notranslate">[Site Owner Guide](/wordpress_plugin/)</span>.
:::

## Overview

The **Imunify Security plugin for WordPress** brings the protection your Imunify product already provides into the WordPress dashboard of every site on your servers. It is available to all Imunify customers (<span class="notranslate">ImunifyAV</span>, <span class="notranslate">ImunifyAV+</span>, and <span class="notranslate">Imunify360</span>).

For your customers, the plugin:

* shows the security status of their site, including malware detected and cleaned;
* adds a **Web Application Firewall (virtual patching)** that blocks attempts to exploit known vulnerabilities in plugins, themes, and WordPress core;
* adds **AI Bot Management**, which rate-limits crawlers, scrapers, and AI bots;
* gives <span class="notranslate">ImunifyAV</span> and <span class="notranslate">ImunifyAV+</span> users an upgrade path to <span class="notranslate">Imunify360</span>.

The plugin is not published in the WordPress.org plugin directory. It is delivered and updated by the Imunify agent on the server.

For what your customers see and can change themselves, send them to the <span class="notranslate">[Site Owner Guide](/wordpress_plugin/)</span>.

## Requirements

**On each WordPress site:**

* **WordPress version**: 5.0.0 or higher
* **PHP version**: 5.6 or higher

**On the server:**

* <span class="notranslate">Imunify360</span> <span class="notranslate">`8.4.1`</span> or higher, or
* <span class="notranslate">ImunifyAV</span>/<span class="notranslate">AV+</span> <span class="notranslate">`8.6.0`</span> or higher

Individual features need newer versions of both the plugin and the Imunify agent:

| Feature | Plugin (<span class="notranslate">`imunify-wp-security`</span>) | <span class="notranslate">Imunify360</span> (<span class="notranslate">`imunify360-firewall`</span>) | <span class="notranslate">ImunifyAV</span>/<span class="notranslate">AV+</span> (<span class="notranslate">`imunify-antivirus`</span>) |
|---|---|---|---|
| Base plugin (dashboard widget, plugin page) | — | <span class="notranslate">`8.4.1`</span> | <span class="notranslate">`8.6.0`</span> |
| <span class="notranslate">[Web Application Firewall](#web-application-firewall)</span> | <span class="notranslate">`wp-3.0.1-2`</span> | <span class="notranslate">`8.12.5-3`</span> | <span class="notranslate">`av-8.7.1-2`</span> |
| <span class="notranslate">[AI Bot Management](#ai-bot-management)</span> | <span class="notranslate">`wp-4.0.2-2`</span> | <span class="notranslate">`8.13.6-6`</span> | <span class="notranslate">`av-8.8.3-6`</span> |
| <span class="notranslate">[Bot Traffic](/wordpress_plugin/#bot-traffic-report)</span> report page | <span class="notranslate">`wp-4.1.0-1`</span> | <span class="notranslate">`8.13.6-6`</span> | <span class="notranslate">`av-8.8.3-6`</span> |
| <span class="notranslate">[Whitelisted IPs skip AI Bot Management](#exempting-ip-addresses-with-the-whitelist)</span> | <span class="notranslate">`wp-4.1.1-1`</span> | <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.14.1`</span> | Not available |
| <span class="notranslate">[Partner REST APIs skip AI Bot Management](/wordpress_plugin/#traffic-that-is-never-limited)</span> | <span class="notranslate">`wp-4.1.3-1`</span> | <span class="notranslate">`8.13.6-6`</span> | <span class="notranslate">`av-8.8.3-6`</span> |
| <span class="notranslate">[Site-owner allowlist](/wordpress_plugin/#allowlist)</span> | <span class="notranslate">`wp-4.1.4-2`</span> | <span class="notranslate">`8.13.6-6`</span> | <span class="notranslate">`av-8.8.3-6`</span> |
| <span class="notranslate">[Whitelist no longer shown in the plugin](#exempting-ip-addresses-with-the-whitelist)</span> | <span class="notranslate">`wp-4.2.0-1`</span> | <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.14.1`</span> | Not available |
| <span class="notranslate">[Restoring a removed plugin](#when-a-site-owner-removes-the-plugin)</span> | — | <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.14.1`</span> | <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.14.1`</span> |
| <span class="notranslate">[Copies installed by site owners stay when the plugin is turned off](#turning-the-plugin-off)</span> | — | <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.17.0`</span> | <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.17.0`</span> |
| <span class="notranslate">[Per-account WAF setting while the plugin is turned off](#per-account-settings)</span> | — | <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.17.0`</span>, <span class="notranslate">`imunify-antivirus`</span> <span class="notranslate">`8.13.0`</span> | <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.17.0`</span>, <span class="notranslate">`imunify-antivirus`</span> <span class="notranslate">`8.13.0`</span> |
| <span class="notranslate">[Agent data files removed when Imunify is removed](#removing-imunify-from-the-server)</span> | — | <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.17.0`</span>, <span class="notranslate">`imunify-antivirus`</span> <span class="notranslate">`8.13.0`</span> | <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.17.0`</span>, <span class="notranslate">`imunify-antivirus`</span> <span class="notranslate">`8.13.0`</span> |

The plugin is updated by the Imunify agent, so keeping the agent current is enough. <span class="notranslate">`imunify-core`</span> is a shared package that both <span class="notranslate">Imunify360</span> and <span class="notranslate">ImunifyAV</span> install, and it is updated on its own schedule.

To get a new plugin version sooner, run this command as <span class="notranslate">`root`</span>. It starts the component updates, including the plugin, right away:

<div class="notranslate">

```
/opt/imunify360/venv/share/imunify360/scripts/update_components_versions.py
```

</div>

::: warning
WordPress multisite networks are only partly supported and have not been fully tested. Some features may not behave as documented on multisite.
:::

## Installing the plugin

Installation is a single server-wide switch. Once it is on, the plugin is installed in the background on every active WordPress installation on the server, and new WordPress sites are picked up by the daily job that scans for them.

### From the control panel

1. Navigate to Imunify settings in your hosting control panel (e.g., cPanel).
2. Open the `General` tab.
3. Scroll to the `WordPress Plugin` section.
4. Tick the `Install WordPress plugin` checkbox and click `Save changes`.

![](/images/wordpress-plugin/panel-settings.png)

*Plugin installation settings in the control panel*

### From the command line

<div class="notranslate">

```
imunify360-agent config update '{"WORDPRESS":{"security_plugin_enabled": true}}'
```

</div>

On <span class="notranslate">ImunifyAV</span> and <span class="notranslate">ImunifyAV+</span>, use <span class="notranslate">`imunify-antivirus`</span> instead of <span class="notranslate">`imunify360-agent`</span>.

<span class="notranslate">`security_plugin_enabled`</span> is the master switch for the plugin that the agent installs, its Web Application Firewall, and AI Bot Management. For what happens to the sites when you set it to <span class="notranslate">`false`</span>, see <span class="notranslate">[Turning the plugin off](#turning-the-plugin-off)</span>.

See also <span class="notranslate">[WordPress plugin settings in the admin interface](/dashboard/#wordpress-plugin)</span>.

### Checking the result

After a rollout, list the WordPress sites where the plugin is installed:

<div class="notranslate">

```
imunify360-agent wordpress-plugin list-sites
```

</div>

To check whether the WAF is on for each hosting account, and whether that comes from the server default or a per-account override:

<div class="notranslate">

```
imunify360-agent wordpress-plugin waf status
```

</div>

Both commands accept filters and paging — see the <span class="notranslate">[command-line reference](/command_line_interface/#wordpress-plugin)</span>.

### When a site owner removes the plugin

A site owner can delete the plugin from their WordPress site like any other plugin. A daily job then records the site as removed by the user, cleans up the data kept for it, and stops managing it. The server does **not** install the plugin on that site again, and turning <span class="notranslate">`security_plugin_enabled`</span> off and on again does not bring it back.

To put the plugin back on such a site, first list the sites where the owner removed it:

<div class="notranslate">

```
imunify360-agent wordpress-plugin list-removed-sites
```

</div>

Then restore the site by its document root, as shown in the list. Add <span class="notranslate">`--install`</span> to install the plugin on that site right away:

<div class="notranslate">

```
imunify360-agent wordpress-plugin restore-site --docroot /home/user/public_html --install
```

</div>

Without <span class="notranslate">`--install`</span>, the site becomes eligible again and the plugin is installed on the next regular installation run.

Both commands need root and <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.14.1`</span> or later. On <span class="notranslate">ImunifyAV</span> and <span class="notranslate">ImunifyAV+</span>, use <span class="notranslate">`imunify-antivirus`</span> instead of <span class="notranslate">`imunify360-agent`</span>. See the <span class="notranslate">[command-line reference](/command_line_interface/#list-sites-where-the-plugin-was-removed)</span> for all options.

::: tip Note
Talk to the site owner before you restore the plugin. They removed it on purpose.
:::

### Turning the plugin off

Unticking `Install WordPress plugin`, or setting <span class="notranslate">`security_plugin_enabled`</span> to <span class="notranslate">`false`</span>:

* uninstalls the plugin from the sites where the agent installed it and removes the agent's data folder there. The agent then writes the settings file described below again;
* leaves copies that site owners installed themselves installed and active. The agent removes its data files there, except the settings file described below, and stops managing those sites.

Copies that the agent started managing before <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.17.0`</span> count as installed by the agent: the first switch-off after the update still uninstalls them.

Turning it back on installs the plugin again, and the daily job starts managing the copies that site owners installed and that are still there. The server-wide and per-account WAF settings stay as they are. AI Bot Management is turned off for the server, unless the same command sets <span class="notranslate">`ai_bot_protection`</span>.

On every WordPress site the agent detects, also where the plugin is not installed and while it is turned off, the agent keeps a small settings file, <span class="notranslate">`wp-content/imunify-security/plugin_config.php`</span>. It carries the server's Imunify product and the account's WAF setting, for copies of the plugin that site owners install themselves.

The agent writes the settings file, and removes it when Imunify is removed, only in the <span class="notranslate">`wp-content`</span> folder directly in the site's folder. On a site that has no such folder and uses another content folder (set with <span class="notranslate">`WP_CONTENT_DIR`</span>), a copy that the agent installed gets no settings file after the plugin is turned off, and a copy that the site owner installed loses its settings file. The removal of Imunify skips the site and leaves its files.

## Web Application Firewall

The WordPress WAF provides virtual patching against known vulnerabilities (CVEs) in WordPress plugins, themes, and core, without modifying site files. In <span class="notranslate">Imunify360</span> matching requests are blocked with <span class="notranslate">HTTP 403</span>; in <span class="notranslate">ImunifyAV</span> and <span class="notranslate">ImunifyAV+</span> they are logged only.

For how the WAF works and how site owners review incidents and disable individual rules, see <span class="notranslate">[Web Application Firewall (Virtual Patching)](/wordpress_plugin/#web-application-firewall-virtual-patching)</span>.

::: tip Note
This WordPress WAF is a separate layer from the server-side <span class="notranslate">[WAF (ModSecurity)](/dashboard/#waf-settings)</span> and from <span class="notranslate">[WordPress Account Brute-force Protection](/dashboard/#wordpress-account-brute-force-protection)</span>.
:::

### Server-wide settings

In the control panel, the WAF is controlled from <span class="notranslate">_Settings_ | _General_ | _WordPress plugin_</span>:

* <span class="notranslate">_Enable WordPress WAF_</span> — turns the WAF on for WordPress sites on this server. When it is disabled, WAF rules are removed from all sites, and site owners no longer see the WAF views in WordPress.
* <span class="notranslate">_Enable WAF for new accounts by default_</span> — automatically enables the WAF for newly created hosting accounts.

<img src="/images/wordpress-plugin/waf-panel-settings.png" alt="WordPress plugin settings in the control panel: Install WordPress plugin, Enable WordPress WAF, and Enable WAF for new accounts by default" width="520">

The same settings from the command line:

<div class="notranslate">

```
imunify360-agent config update '{"WORDPRESS":{"waf_enabled": true}}'
imunify360-agent config update '{"WORDPRESS":{"waf_default": true}}'
```

</div>

::: tip Note
The WAF is enabled by default for hosting accounts that already existed when it was first rolled out. Newly created accounts follow the <span class="notranslate">_Enable WAF for new accounts by default_</span> setting.
:::

### Per-account settings

Change the WAF for hosting accounts in bulk:

<div class="notranslate">

```
imunify360-agent wordpress-plugin waf set --status enabled --all-users
imunify360-agent wordpress-plugin waf set --status disabled --users user1 user2
```

</div>

Or for a single account:

<div class="notranslate">

```
imunify360-agent config update --user user1 '{"WORDPRESS":{"waf_enabled": false}}'
```

</div>

Both commands also work while the plugin is [turned off](#turning-the-plugin-off). The agent passes the setting on to copies that site owners installed themselves, and it stays in place when you turn the plugin on again. Both need <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.17.0`</span> and <span class="notranslate">`imunify-antivirus`</span> <span class="notranslate">`8.13.0`</span> or later.

This applies to the WAF only. <span class="notranslate">`wordpress-plugin ai-bot set`</span> still refuses while the plugin is turned off.

For all options, and for enabling or disabling individual WAF rules server-side, see the <span class="notranslate">[WordPress plugin CLI commands](/command_line_interface/#wordpress-plugin)</span>.

## AI Bot Management

AI Bot Management classifies incoming traffic (verified search engines, verified AI crawlers, verified SEO crawlers, unknown automated clients, unverified bots, malicious bots, and humans) before WordPress finishes loading, and applies a per-minute request limit to each non-human category. Human visitors are never rate-limited, and the check is fail-open.

For the categories, the preset limits, and what site owners see, see <span class="notranslate">[AI Bot Management](/wordpress_plugin/#ai-bot-management)</span>.

### Server-wide settings

AI Bot Management is controlled through configuration keys rather than the control panel. Enable or disable it server-wide:

<div class="notranslate">

```
imunify360-agent config update '{"WORDPRESS":{"ai_bot_protection": true}}'
imunify360-agent config update '{"WORDPRESS":{"ai_bot_protection": false}}'
```

</div>

Set the default preset applied to sites that have not chosen their own — one of <span class="notranslate">`balanced`</span>, <span class="notranslate">`strict`</span>, or <span class="notranslate">`monitor`</span>:

<div class="notranslate">

```
imunify360-agent config update '{"WORDPRESS":{"ai_bot_protection_preset": "strict"}}'
```

</div>

While the feature is off server-wide, the <span class="notranslate">_Bot Protection_</span> row does not appear in the WordPress dashboard widget.

On <span class="notranslate">ImunifyAV</span> and <span class="notranslate">ImunifyAV+</span>, AI Bot Management always runs in <span class="notranslate">`monitor`</span> mode: it classifies and reports traffic, but does not limit or block it. The <span class="notranslate">`ai_bot_protection_preset`</span> setting, the site owner's choice in the widget, and <span class="notranslate">`IMUNIFY_AI_BOT_PROTECTION_PRESET`</span> have no effect there. This applies from plugin <span class="notranslate">`wp-4.1.0-1`</span>.

### Per-site control

AI Bot Management is a server-wide setting. Unlike the WAF, it cannot be enabled or disabled for a single hosting account. Once it is on for the server, control belongs to the site:

* the WordPress administrator turns it on or off for their own site, and picks a preset, from the <span class="notranslate">_Bot Protection_</span> row of the dashboard widget;
* setting <span class="notranslate">`IMUNIFY_AI_BOT_PROTECTION`</span> or <span class="notranslate">`IMUNIFY_AI_BOT_PROTECTION_PRESET`</span> in the <span class="notranslate">`wp-config.php`</span> file overrides the widget.

See <span class="notranslate">[Turning it on or off](/wordpress_plugin/#turning-it-on-or-off)</span>.

### Exempting IP addresses with the whitelist

On <span class="notranslate">Imunify360</span>, IP addresses on the server's whitelist are never rate-limited or blocked by AI Bot Management. This includes requests that hit the honeypot. Use it for a service that a site owner needs, for example an uptime monitor or a backup service:

<div class="notranslate">

```
imunify360-agent ip-list local add --purpose white 203.0.113.10 --comment "Uptime monitor"
```

</div>

How it works:

* Only entries that someone added on purpose count — from the command line, the admin interface, or a group sync. IP addresses whitelisted automatically, for example after a successful panel login or CAPTCHA, are not used.
* Single IP addresses and subnets work, for both IPv4 and IPv6. Country whitelists are not used.
* Entries with an expiration time stop counting when they expire.
* The agent checks the whitelist every minute and copies changes to the WordPress sites.
* Whitelisted traffic is still counted in the <span class="notranslate">[Bot Traffic](/wordpress_plugin/#bot-traffic-report)</span> report, under <span class="notranslate">_Allowlisted_</span>.
* The plugin no longer shows these entries to site owners. Since plugin <span class="notranslate">`wp-4.2.0-1`</span>, their <span class="notranslate">[allowlist](/wordpress_plugin/#allowlist)</span> shows only one line that says that the hosting provider also trusts some IP addresses, with no addresses, count, or expiry dates. <span class="notranslate">_Check a request_</span> says when an IP address is trusted by the hosting provider, but does not show the matching entry. Site owners cannot change or remove these entries. The entries are still saved in a file in the site's folder (<span class="notranslate">`wp-content/imunify-security/ip_whitelist.php`</span>), which the site owner's account can read.

This needs plugin <span class="notranslate">`wp-4.1.1-1`</span> and <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.14.1`</span> or later, and AI Bot Management must be on. It is not available on <span class="notranslate">ImunifyAV</span> and <span class="notranslate">ImunifyAV+</span>, which have no IP whitelist. See also the <span class="notranslate">[Whitelist](/command_line_interface/#whitelist)</span> command reference.

### Traffic that is never limited

Besides whitelisted IP addresses, AI Bot Management never limits:

* human visitors;
* requests that the site sends to itself from the same server, such as WordPress scheduled tasks;
* requests to the REST APIs of known partner plugins, such as WooCommerce. An entry can cover a whole plugin REST API, or only one route inside it;
* requests that match a rule in the site's <span class="notranslate">[allowlist](/wordpress_plugin/#allowlist)</span>, including the rules the site owner adds.

See <span class="notranslate">[Traffic that is never limited](/wordpress_plugin/#traffic-that-is-never-limited)</span> in the Site Owner Guide for details.

Site owners manage their own allowlist on the <span class="notranslate">Bot Traffic</span> page in WordPress. They can add IP addresses, REST API routes, paths, and user agents. Their entries apply only to their own site (or to the whole network on multisite). They are never written to the server whitelist, and they never remove an entry from it. There is no server setting to turn the site-owner allowlist off.

### Sites behind a CDN or proxy

When a site is behind a CDN, AI Bot Management uses the real visitor IP address from the CDN's header. It trusts the header only when the request comes from that CDN's published IP ranges. See <span class="notranslate">[Sites behind a CDN or proxy](/wordpress_plugin/#sites-behind-a-cdn-or-proxy)</span> for the list of supported CDNs.

## What site owners can change

| Setting | Controlled by you | Site owner can override |
|---|---|---|
| Plugin installed (<span class="notranslate">`security_plugin_enabled`</span>) | Server-wide | A site owner can delete the plugin from their site manually. It does not come back by itself, but you can restore it — see <span class="notranslate">[When a site owner removes the plugin](#when-a-site-owner-removes-the-plugin)</span>. |
| Web Application Firewall | Server-wide and per hosting account | The hosting account owner can turn it off for their own account, unless you have locked it server-wide. The setting then shows *This value is set by server administrator*. From <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.17.0`</span>, while the plugin is [turned off](#turning-the-plugin-off), the hosting account owner cannot change it. |
| AI Bot Management | Server-wide only | Yes — the WordPress administrator turns it on or off for their own site from the widget. Setting <span class="notranslate">`IMUNIFY_AI_BOT_PROTECTION`</span> in the <span class="notranslate">`wp-config.php`</span> file overrides both. From <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.17.0`</span>, while the plugin is [turned off](#turning-the-plugin-off), the hosting account owner cannot change the account-level setting (<span class="notranslate">`ai_bot_protection`</span>). |
| AI Bot Management preset | You set the server default | Yes — from the widget, or by setting <span class="notranslate">`IMUNIFY_AI_BOT_PROTECTION_PRESET`</span> in the <span class="notranslate">`wp-config.php`</span> file. On <span class="notranslate">ImunifyAV</span> and <span class="notranslate">ImunifyAV+</span>, the preset is always <span class="notranslate">_Monitor only_</span>. From <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.17.0`</span>, while the plugin is [turned off](#turning-the-plugin-off), the hosting account owner cannot change the account-level setting (<span class="notranslate">`ai_bot_protection_preset`</span>). |
| Individual WAF rules | You can disable rules server-side | A site owner can disable a rule for their own site from the <span class="notranslate">Imunify Security</span> page in WordPress. |
| AI Bot Management allowlist | You set the server whitelist | Yes — the WordPress administrator adds their own IP addresses, REST API routes, paths, and user agents on the <span class="notranslate">Bot Traffic</span> page. These entries apply only to their site and are added to your whitelist. On multisite, only a network administrator can change them. |

Site owners can solve most common problems themselves. The Site Owner Guide covers them in <span class="notranslate">[Something is not working. What can I do?](/wordpress_plugin/#something-is-not-working-what-can-i-do)</span> — blocked traffic, a WAF false positive, and Bot Protection refusing a tool they use. You can link to it from your own help pages.

If Bot Protection refuses a tool that a site owner needs, the site owner can add it to their own <span class="notranslate">[allowlist](/wordpress_plugin/#allowlist)</span>. You can also add the tool's IP addresses to the server whitelist, so that it is allowed on every site. See <span class="notranslate">[Exempting IP addresses with the whitelist](#exempting-ip-addresses-with-the-whitelist)</span>.

## Removing Imunify from the server

When the <span class="notranslate">`imunify-antivirus`</span> package is removed (<span class="notranslate">ImunifyAV</span>, <span class="notranslate">ImunifyAV+</span> and <span class="notranslate">Imunify360</span> all include it), the agent removes its data files from the <span class="notranslate">`wp-content/imunify-security/`</span> folder of every WordPress site it detects, <span class="notranslate">`plugin_config.php`</span> included. It removes the folder itself only when nothing but its own protection files is left there: files that the site owner keeps in the folder stay. Sites without a <span class="notranslate">`wp-content`</span> folder directly in the site's folder are skipped, and their files stay. The plugin copies stay installed.

This does not happen when only <span class="notranslate">`imunify360-firewall`</span> is removed (the server then keeps running <span class="notranslate">ImunifyAV</span>) or when the package is upgraded. If the cleanup fails or takes longer than 10 minutes, the removal prints a warning and goes on.

## Reference

* <span class="notranslate">[WordPress plugin settings in the admin interface](/dashboard/#wordpress-plugin)</span>
* <span class="notranslate">[WordPress plugin CLI commands](/command_line_interface/#wordpress-plugin)</span>
* <span class="notranslate">[Configuration file: WORDPRESS section](/config_file_description/)</span>
* <span class="notranslate">[Site Owner Guide](/wordpress_plugin/)</span>
