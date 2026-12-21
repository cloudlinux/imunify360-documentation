# ImunifyAV for custom panels and servers without a panel

Use this page to add ImunifyAV to your own control panel, or to run it on a server without a panel. It goes from an empty server to scan results per account. This is the same ImunifyAV, with the same scanner and signatures, as on cPanel, Plesk or DirectAdmin, and the free edition needs no license key.

**Building your own panel?** ImunifyAV gets accounts and domains from your panel through small scripts that print JSON. Step 1 has working examples; replace them with ones that read your panel's data. Then start scans and read results from your panel with the [CLI](/imunifyav/cli/) and its `--json` option.

The [integration reference](/imunifyav/stand_alone_mode/) describes every `integration.conf` option and script format.

## Requirements

* Root access.
* x86_64 CPU. At least 512 MB RAM and 20 GB of free disk space.
* One of these operating systems: CentOS/RHEL 7, 8, 9; CloudLinux OS 7, 8, 9; AlmaLinux 8, 9, 10; Rocky Linux 8, 9; Ubuntu 16.04, 18.04, 20.04, 22.04, 24.04, 26.04; Debian 10 (with buster-backports), 11, 12, 13. This is the list from the [ImunifyAV requirements](/imunifyav/#requirements).
* Outbound HTTPS to Imunify servers, for packages, signature updates and cloud-assisted scanning, and to your OS package mirrors. The installer downloads from `repo.imunify360.cloudlinux.com`, `rollout.imunify360.com`, `repo.alt.tuxcare.com` (or its download mirror) and `files.imunify360.com`. The running service connects to `api.imunify360.com` and `api.cas.imunify360.com`, and sends error reports to CloudLinux; set [`ERROR_REPORTING.enable`](/imunifyav/config_file_description/) to `False` to turn them off.
* `/etc/sysconfig/imunify360/integration.conf` with `ui_path` set, before you run the installer. The installer does not run without it, also when you do not plan to serve the web UI.
* No web server and no PHP are needed for scanning and the CLI. They are needed only to serve the optional web UI.
* SELinux can stay in enforcing mode. The installer loads its own `imunify-antivirus` policy module.

## Limits of the free edition

* Scans run on demand (from the CLI or the UI) or as background scans of all accounts. Background scans run monthly by default, or never; daily and weekly schedules need ImunifyAV+ or Imunify360. If you set a daily or weekly schedule on the free edition, `config update` accepts the value, but ImunifyAV does not run those scans and later resets the schedule to monthly.
* There is no realtime scanning: files are not checked when they are written. Realtime scanning is part of Imunify360.
* Malware cleanup (manual and automatic) needs ImunifyAV+ or Imunify360. On the free edition, `malware user cleanup` and `malware malicious cleanup-all` return the warning `ImunifyAV+ license required` and exit code 3.
* The free edition reports detections. It does not delete, clean or quarantine files.
* Event notifications go to scripts only. Email notifications are part of Imunify360.

## 1. Write integration.conf and the integration scripts

Run as root. The `ui_path` parent directory must exist; the installer creates `ui_path` itself.

On a server without a panel, the `panel_info` and `users` scripts work as they are; list your own domains in `domains`. For your own panel, change all three: print the panel's name and version, its accounts and its domains.

```
mkdir -p /etc/sysconfig/imunify360 /var/www/imunifyav

cat > /etc/sysconfig/imunify360/integration.conf <<'EOF'
[paths]
ui_path = /var/www/imunifyav/ui

[integration_scripts]
panel_info = /etc/sysconfig/imunify360/get-panel-info.sh
users = /etc/sysconfig/imunify360/get-users.sh
domains = /etc/sysconfig/imunify360/get-domains.sh
EOF

cat > /etc/sysconfig/imunify360/get-panel-info.sh <<'EOF'
#!/bin/sh
echo '{"data": {"name": "none", "version": "0"}, "metadata": {"result": "ok"}}'
EOF

cat > /etc/sysconfig/imunify360/get-users.sh <<'EOF'
#!/bin/sh
# Accounts to scan: Linux users with UID 1000-59999 and a home under /home.
# Custom panel: replace with a query to your account store.
getent passwd | awk -F: '
  BEGIN { printf "{\"data\": [" }
  $3 >= 1000 && $3 < 60000 && $6 ~ /^\/home\// {
    printf "%s{\"username\": \"%s\", \"home\": \"%s\"}", (n++ ? ", " : ""), $1, $6
  }
  END { print "], \"metadata\": {\"result\": \"ok\"}}" }'
EOF

cat > /etc/sysconfig/imunify360/get-domains.sh <<'EOF'
#!/bin/sh
# Domains and their document roots, keyed by domain name.
# Replace with your domains, or a query to your domain store.
cat <<'JSON'
{"data": {"example.com": {"document_root": "/home/site1/public_html", "is_main": true, "owner": "site1"}},
 "metadata": {"result": "ok"}}
JSON
EOF

chmod 755 /etc/sysconfig/imunify360/get-*.sh
```

What the scripts must return:

* `panel_info`: `data.name` and `data.version`. If this script is set and prints invalid JSON, the installer stops. If `panel_info` is missing, the installer prints a warning and goes on.
* `users`: a `data` list. Each item needs `username`. `home` is optional; ImunifyAV uses it to tie a user scan and its events to the account, and falls back to the home directory in `/etc/passwd`. Each user must be a real Linux user. When `users` is set, ImunifyAV works only with the accounts it returns. Without `users`, ImunifyAV uses Linux users with UIDs between `UID_MIN` and `UID_MAX` from `/etc/login.defs`, including accounts that other software created in that range.
* `domains`: a `data` object keyed by domain name. Each value needs `owner` (a username from `users`); `document_root` and `is_main` are optional.
* Every script prints `"metadata": {"result": "ok"}`, or `"result": "error"` with a `message` when it cannot read the data.

Check the scripts before installing:

```
for s in panel-info users domains; do /etc/sysconfig/imunify360/get-$s.sh | python3 -m json.tool > /dev/null && echo "$s ok"; done
```

## 2. Install

```
cd /root
wget https://repo.imunify360.cloudlinux.com/defence360/imav-deploy.sh -O imav-deploy.sh
bash imav-deploy.sh
```

Run it without `--key`: that installs the free ImunifyAV. The installer asks no questions, takes a few minutes and ends with `Success`. It also prints `Not registered`, which is expected without a key, and a warning that `panel_info` will be mandatory soon if you left it out. The full log is in `/var/log/imav-deploy.log`.

If the installer stops at once without changing anything:

* `... has not detected any compatible hosting panel as well as integration.conf file ...`: `/etc/sysconfig/imunify360/integration.conf` is missing. Do step 1.
* `An error occurred during creating ... directory. Possibly parent directory doesn't exist or path point to file`: the parent directory of `ui_path` does not exist. Create it with `mkdir -p`.

What the installation adds:

* About 1 GB on disk, mostly in `/var/imunify360`, `/opt/alt` and `/opt/imunify360`. The services use about 50 to 160 MB of RAM when idle.
* The services `imunify-antivirus`, `aibolit-resident` and `imunify-notifier`, with their sockets.
* One TCP listener, on `127.0.0.1:11234`. Nothing listens on public addresses, and firewall rules are not changed.
* The system user `_imunify`, cron jobs in `/etc/cron.d/imunify-*`, and package repositories for Imunify and for TuxCare ALT packages.
* The packages `imunify-ui` and `imunify-ui-generic`, which put the web UI files into `ui_path`, and `imunify-wp-security`.

Check the result:

```
imunify-antivirus version
imunify-antivirus rstatus --json
```

On the free edition, `rstatus --json` shows `"license_type": "imunifyAV"` and `"id": "IMUNIFYAV"`. ImunifyAV runs as the `imunify-antivirus` service.

## 3. Run a first scan

Scan one path:

```
imunify-antivirus malware on-demand queue put /home/site1/public_html
```

Or queue a scan of every account:

```
imunify-antivirus malware user scan
```

Repeat until `items.status` is `stopped` and `items.queued` is 0:

```
imunify-antivirus malware on-demand status --json
```

Without a scan from you, ImunifyAV scans all accounts once a month in the background.

## 4. Read results per account

Every command accepts `--json`. The JSON output also carries `version`, `license` and `warnings` keys.

Accounts, with the number of infected files and the last account scan. A scan of a single path updates `infected`, but not `scan_date`:

```
imunify-antivirus malware user list --json
```

```
{"max_count": 1, "items": [{"user": "site1", "home": "/home/site1", "infected": 3, "infected_db": 0,
  "scan_id": "f67d2b3d0eae415dac31949b89631f65", "scan_date": 1797449712, "scan_status": "stopped",
  "cleanup_status": null, "analyst_status": null}], "malicious_count": 3, ...}
```

Detected files of one account:

```
imunify-antivirus malware malicious list --user site1 --json
```

```
{"max_count": 3, "items": [{"id": 1, "username": "site1",
  "file": "/home/site1/public_html/wp-content/uploads/cmd.php",
  "type": "SMW-BLKH-SA-CLOUDAV-php.bkdr.wshll-NP460-4", "status": "found",
  "scan_id": "ab4b681354eb4c03b77af1e8f54436de", "scan_type": "on-demand",
  "detected": 1797449660.0, "hash": "4034c704...", "malicious": true, "cleaned_at": null, ...}, ...]}
```

`type` is the signature name. `status` is `found` for a detection that is still present. Times are Unix timestamps.

To have ImunifyAV call your script when a scan finishes, use [notifications-config](/imunifyav/cli/#notifications-config) with the `USER_SCAN_FINISHED`, `USER_SCAN_MALWARE_FOUND`, `CUSTOM_SCAN_FINISHED` or `CUSTOM_SCAN_MALWARE_FOUND` events. The script must be executable and readable by the `_imunify` user, so do not place it under `/root`. Background scans report themselves as user scans.

ImunifyAV runs the script as the `_imunify` user, with no arguments, and passes the event as JSON on standard input. For example, this script appends each event to a file:

```
install -d -o _imunify -g _imunify -m 700 /var/lib/av-events

cat > /usr/local/bin/av-scan-finished.sh <<'EOF'
#!/bin/sh
cat >> /var/lib/av-events/events.jsonl
EOF

chmod 755 /usr/local/bin/av-scan-finished.sh
```

Enable it for account scans:

```
imunify-antivirus notifications-config update '{"rules": {"USER_SCAN_FINISHED": {"SCRIPT": {"scripts": ["/usr/local/bin/av-scan-finished.sh"], "enabled": true}}}}'
```

The JSON has `event_id`, `scan_id`, `path`, `started`, `completed`, `error`, `total_resources`, `total_malicious`, `malicious_files` (a list of paths) and `malicious_hits` (a list with `file`, `username`, `type`, `hash`, `size` and `status`). An update replaces the `scripts` list of the events it names and leaves other events unchanged.

## 5. Web UI (optional)

The installer puts the UI files in `ui_path`. To use them, serve `ui_path` with a web server and PHP with `proc_open` enabled, as described in the [integration reference](/imunifyav/stand_alone_mode/#how-to-configure-imunifyav-ui). Users sign in through PAM, or your panel can sign them in with a token from [`login get`](/imunifyav/cli/#login). Without the UI, the CLI above gives the same results.

## Free and paid editions

* **ImunifyAV** (free, no key): on-demand and monthly background scans, results per account in the CLI and the UI, script notifications.
* **ImunifyAV+** (paid key): adds malware cleanup and restore, daily and weekly background scans, and reputation management.
* **Imunify360** (paid key): adds realtime scanning, Proactive Defense, the firewall and WAF, and email notifications. It has its own installer, `i360deploy.sh`; see [generic panel integration](/control_panel_integration/).

To move from ImunifyAV to ImunifyAV+, register a key; no reinstall is needed:

```
imunify-antivirus register YOUR_KEY
```

## Uninstall

Remove ImunifyAV and keep its settings and scan history:

```
bash imav-deploy.sh --uninstall --yes
```

Remove everything:

```
bash imav-deploy.sh --purge --yes
```

`--yes` answers the confirmation prompts. Pass it when you run the command from a script or another session without a terminal.

What stays on the server, checked on Ubuntu 24.04:

* After `--uninstall`: `/etc/sysconfig/imunify360` with `integration.conf` and your scripts, the database in `/var/imunify360`, the logs in `/var/log/imunify360`, the Imunify and TuxCare package repositories, and the `_imunify` system user. The files in `ui_path` are removed.
* After `--purge`: the logs in `/var/log/imunify360` and `/var/log/imav-deploy.log`, the TuxCare repository with its `alt-common-release` package, and the `_imunify` system user. `--purge` deletes the whole `/etc/sysconfig/imunify360` directory, including your integration scripts, so copy them first if you want to keep them.

On Debian and Ubuntu, if you ran `--uninstall` and later `--purge`, remove one leftover package record before you install ImunifyAV again. Otherwise the installation fails while configuring `imunify-ui-generic`:

```
dpkg --purge imunify-ui-generic
```
