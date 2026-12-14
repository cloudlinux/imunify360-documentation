# nftables Firewall Backend <Badge text="Beta" type="note"/>

[[TOC]]

## Overview

By default, Imunify360 uses iptables and ipset to filter traffic. Starting with imunify360-firewall 8.17.2, it can use nftables instead. With the nftables backend, Imunify360 keeps its rules in the <span class="notranslate">`inet imunify360`</span> table and its IP lists in nftables sets.

iptables remains the default. A server switches to nftables only if the administrator or CloudLinux enables it and the server can run it. Otherwise, the server stays on iptables and Imunify360 reports the reason.

## Prerequisites

* imunify360-firewall 8.17.2 or later
* imunify-core 8.17.0 or later
* imunify360-webshield-bundle 1.52.0 or later
* imunify360-ossec-server 3.7.0-15 or later
* the nftables package (the <span class="notranslate">`nft`</span> command)

:::warning Note
Package dependencies do not enforce the WebShield and OSSEC versions above. Update these packages before switching to nftables.
:::

The nftables backend has been tested on the following operating systems:

* <span class="notranslate">CloudLinux</span> OS 9, 10
* <span class="notranslate">AlmaLinux</span> 9, 10
* <span class="notranslate">Ubuntu</span> 22.04, 24.04, 26.04
* <span class="notranslate">Debian</span> 11, 12, 13

<span class="notranslate">CentOS/CloudLinux</span> OS 7, <span class="notranslate">AlmaLinux/CloudLinux</span> OS 8, <span class="notranslate">Virtuozzo</span>, <span class="notranslate">Debian</span> 10, and <span class="notranslate">Ubuntu</span> 18.04 and 20.04 stay on iptables. Their kernels lack features that the nftables backend needs. On other systems, [check whether the server can run nftables](#checking-whether-the-server-can-run-nftables).

## Checking whether the server can run nftables

The following command checks the server without changing the backend, the configuration, or the firewall rules:

<div class="notranslate">

```
imunify360-agent firewall probe
nftables: supported
```

</div>

| Exit code | Output | Meaning |
|-|-|-|
|0|<span class="notranslate">`nftables: supported`</span>|The server can run nftables.|
|1|<span class="notranslate">`nftables: not supported (probe:<cause>)`</span>|The server cannot run nftables. See [Reasons](#reasons).|
|11|An error message|Imunify360 did not respond. Check that it is running and try again.|

:::tip Note
Imunify360 checks the kernel once and caches the result until the next restart. After fixing a kernel cause, run <span class="notranslate">`systemctl restart imunify360`</span> before checking again. Imunify360 checks for the <span class="notranslate">`nft`</span> command every time, so installing the nftables package does not require a restart.
:::

## Enabling nftables

The installer does not provide an option to select the backend. Install Imunify360 as usual, then run the following commands:

<div class="notranslate">

```
imunify360-agent config update '{"FIREWALL":{"backend":"nftables"}}'
systemctl restart imunify360
```

</div>

The change takes effect only after Imunify360 restarts. Imunify360 does not restart automatically to apply it. Until then, <span class="notranslate">`imunify360-agent firewall status`</span> shows <span class="notranslate">`restart pending: yes`</span>. After the restart, it shows <span class="notranslate">`backend: nftables`</span> and <span class="notranslate">`reason: config`</span>.

Imunify360 tries each change only once:

* If the server cannot run nftables, it stays on iptables (<span class="notranslate">`outcome: refused`</span>). Fixing the cause and rebooting does not retry the switch. To retry, run both commands again.
* If adding the rules fails, the server stays on nftables and does not fall back to iptables automatically (<span class="notranslate">`outcome: failed`</span>). [Switch back to iptables](#switching-back-to-iptables) and contact CloudLinux support.

CloudLinux can also enable nftables on a server remotely with a feature flag. If the server can run nftables, Imunify360 restarts automatically once the flag takes effect. Otherwise, the change waits for the next restart of Imunify360, and <span class="notranslate">`imunify360-agent firewall status`</span> shows <span class="notranslate">`restart pending: yes`</span>.

## Switching back to iptables

Run the following commands:

<div class="notranslate">

```
imunify360-agent config update '{"FIREWALL":{"backend":"iptables"}}'
systemctl restart imunify360
```

</div>

These commands also work if CloudLinux enabled nftables remotely. The remote setting does not switch the server to nftables again.

If CloudLinux switches a server back to iptables remotely with a feature flag, Imunify360 restarts automatically once the flag takes effect. To return to nftables after that, contact CloudLinux support.

## Checking which backend is in use

<div class="notranslate">

```
imunify360-agent firewall status
backend: nftables
reason: config
requested: nftables
restart pending: no
outcome: succeeded
```

</div>

| Field | Description |
|-|-|
|<span class="notranslate">`backend`</span>|The backend in use, followed by <span class="notranslate">`(switching to …)`</span> during a switch. Right after a reboot, before Imunify360 starts, it is <span class="notranslate">`iptables`</span>.|
|<span class="notranslate">`reason`</span>|Why this backend is in use. See [Reasons](#reasons).|
|<span class="notranslate">`requested`</span>|The value of <span class="notranslate">`FIREWALL.backend`</span>.|
|<span class="notranslate">`restart pending`</span>|<span class="notranslate">`yes`</span> if a change is waiting for a restart of Imunify360.|
|<span class="notranslate">`outcome`</span>|The result of the last change:<br><span class="notranslate">`pending`</span> - waiting for a restart of Imunify360<br><span class="notranslate">`applying`</span> - the rules are being added to the new backend<br><span class="notranslate">`succeeded`</span> - the change was applied<br><span class="notranslate">`refused`</span> - the server cannot run nftables, or CloudLinux switched it to iptables remotely<br><span class="notranslate">`failed`</span> - adding the rules failed; the server stays on the new backend<br><span class="notranslate">`forced`</span> - CloudLinux is switching the server to iptables remotely; if this persists, restart Imunify360|
|<span class="notranslate">`error`</span>|Why the last change failed. Shown only after a failure.|
|<span class="notranslate">`next step`</span>|What to do next. Shown only when an action is needed.|

### Reasons

| <span class="notranslate">`reason`</span> | Description |
|-|-|
|<span class="notranslate">`config`</span>|nftables is in use, as configured.|
|<span class="notranslate">`not-requested`</span>|<span class="notranslate">`FIREWALL.backend`</span> is not <span class="notranslate">`nftables`</span>.|
|<span class="notranslate">`kill-switch`</span>|CloudLinux switched the server to iptables remotely. To return to nftables, contact CloudLinux support.|
|<span class="notranslate">`probe:no-nft-binary`</span>|The <span class="notranslate">`nft`</span> command is not installed. Install the nftables package, then [enable nftables](#enabling-nftables) again.|
|<span class="notranslate">`probe:no-nftables`</span>|The kernel nf_tables interface is not available or not permitted.|
|<span class="notranslate">`probe:no-inet-nat`</span>|The kernel lacks inet-family NAT or concatenated interval sets.|
|<span class="notranslate">`probe:no-interval-overlap`</span>|The kernel does not detect overlapping set intervals (requires kernel 5.7 or a vendor backport).|
|<span class="notranslate">`probe:netlink-buffers`</span>|Netlink socket buffers cannot be raised, which is common in containers.|
|<span class="notranslate">`unknown`</span>|No reason is recorded: Imunify360 is not running, the firewall is disabled, or Imunify360 has not started since the reboot.|

A server with a <span class="notranslate">`probe:`</span> reason other than <span class="notranslate">`probe:no-nft-binary`</span> cannot run nftables and stays on iptables.

## Troubleshooting

* **The switch was refused.** Fix the cause from [Reasons](#reasons), then [enable nftables](#enabling-nftables) again.
* **<span class="notranslate">`outcome: failed`</span>.** [Switch back to iptables](#switching-back-to-iptables) and contact CloudLinux support.
* **CloudLinux enabled nftables remotely, but the server stays on iptables with <span class="notranslate">`restart pending: yes`</span>.** Run <span class="notranslate">`imunify360-agent firewall probe`</span>. If the server can run nftables, run <span class="notranslate">`systemctl restart imunify360`</span>. Otherwise, fix the cause from [Reasons](#reasons) first.

When contacting support, include:

* the output of <span class="notranslate">`imunify360-agent firewall status`</span> and <span class="notranslate">`imunify360-agent firewall probe`</span>
* the content of <span class="notranslate">`/var/imunify360/firewall-backend`</span>
* the key printed by [<span class="notranslate">`imunify360-agent doctor`</span>](/command_line_interface/#doctor)
