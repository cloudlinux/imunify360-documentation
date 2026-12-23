# ImunifyAV(+)


::: tip Note
This page covers ImunifyAV and ImunifyAV+ on servers with **cPanel**, **Plesk** or **DirectAdmin**. ImunifyAV(+) also runs with other control panels, including your own, and on servers without a panel: see [custom panels and servers without a panel](/imunifyav/stand_alone_mode/).

:::

* You can find documentation for ImunifyAV for **Plesk (will be deprecated soon)** [here](/imunifyav/imunifyav_for_plesk/).
* You can find documentation for ImunifyAV for **ISPmanager** [here](https://docs.ispsystem.com/ispmanager6-lite/integrations/integration-with-imunifyav)
* You can find documentation for ImunifyAV for **Webuzo** [here](/imunifyav/imunifyav_for_webuzo/) and for **OpenPanel** [here](/imunifyav/imunifyav_for_openpanel/)
* You can find documentation for ImunifyAV on **custom panels and servers without a panel** [here](/imunifyav/stand_alone_mode/)

ImunifyAV provides malware scanning for Linux servers with cPanel, Plesk, DirectAdmin or a custom control panel, and for servers without a panel.

* [Installation Guide](/imunifyav/#installation-guide)
  * [Requirements](/imunifyav/#requirements)
  * [Installation Instructions](/imunifyav/#installation-instructions)
  * [Update Instructions](/imunifyav/#update-instructions)
  * [Gradual roll-out](/imunifyav/#gradual-roll-out)
* [Uninstall](/imunifyav/#uninstall)
  * [How to uninstall ImunifyAV](/imunifyav/#how-to-uninstall-imunifyav)
  * [How to stop ImunifyAV](/imunifyav/#how-to-stop-imunifyav)
* [Localization](/imunifyav/#localization)
  * [How to perform a translation to your own language using our language file](/imunifyav/#how-to-perform-a-translation-to-your-own-language-using-our-language-file)
* [Hoster Interface](/imunifyav/#hoster-interface)
  * [Users](/imunifyav/#users)
  * [Files](/imunifyav/#files)
  * [Scan](/imunifyav/#scan)
  * [History](/imunifyav/#history)
  * [Ignore List](/imunifyav/#ignore-list)
  * [Features Management (AV+)](/imunifyav/#features-management)
  * [Reputation Management (AV+)](/imunifyav/#reputation-management)
  * [Settings](/imunifyav/#settings)
  * [Upgrade (AV)](/imunifyav/#upgrade)
* [End User Interface](/imunifyav/#end-user-interface)
  * [Files](/imunifyav/#files-2)
  * [History](/imunifyav/#history-2)
  * [Ignore List](/imunifyav/#ignore-list-2)
* [Hooks](/imunifyav/#hooks)
  * [Overview](/imunifyav/#overview)
  * [How to start using hooks](/imunifyav/#how-to-start-using-hooks)
  * [Available events and their parameters](/imunifyav/#available-events-and-their-parameters)
  * [Hooks CLI](/imunifyav/#hooks-cli)
  * [Structure and examples of a hook script](/imunifyav/#structure-and-examples-of-a-hook-script)
  * [Notifications](/imunifyav/#notifications)

## Installation Guide

### Requirements

**Supported operating system**

* <span class="notranslate">CentOS/RHEL</span> 7, 8, 9
* <span class="notranslate">CloudLinux</span> OS 7, 8, 9
* <span class="notranslate">Ubuntu</span> 16.04 (LTS only), 18.04, 20.04 (LTS), 22.04 (cPanel, Plesk, DirectAdmin, and standalone), 24.04, and 26.04 (standalone only)
* <span class="notranslate">Debian</span> 9 (up to Imunify v6.11 (including)), 10 (requires buster-backports), 11, 12 and 13 (Plesk, DirectAdmin, and Stand-alone)
* <span class="notranslate">AlmaLinux</span> 8, 9, 10
* <span class="notranslate">Rocky Linux</span> 8, 9 (cPanel, Plesk, and standalone)

**Virtualization**

* OpenVZ - Works for Virtuozzo 7

**Hardware**

* RAM: 512 Mb
* HDD: 20 Gb available disk space
* CPU: 64bit version on x86_64 processors only

**Supported hosting panels**

* cPanel
* Plesk
* DirectAdmin
* [Custom panels and servers without a panel](/imunifyav/custom_or_no_panel/)

**Required browsers**

* Safari version 9.1 or later
* Chrome version 39 or later
* Firefox version 28 or later
* Edge version 17 or later
* Internet Explorer version 11 or later

### Installation Instructions

:::tip Note
Building your own panel, or not using one? Follow [ImunifyAV for custom panels and servers without a panel](/imunifyav/custom_or_no_panel/). The installer needs `/etc/sysconfig/imunify360/integration.conf` there before it runs.
:::

:::warning Warning
 - On **DirectAdmin**, Imunify UI requires the `proc_open` PHP function to be enabled. If you are unable to open the Imunify UI, you might see a related message in the `errror.log` of the web-server. If so, please remove it from the `disable_functions` list in `php.ini`.  
 - On **Plesk** panel you can install the **Imunify** extension from the **Plesk Marketplace** as an alternative of steps below.
:::

To install ImunifyAV proceed the following steps:

1. Log in with root privileges to the server where ImunifyAV should be installed.

2. Go to your home directory and run the commands:

```
wget https://repo.imunify360.cloudlinux.com/defence360/imav-deploy.sh -O imav-deploy.sh
bash imav-deploy.sh
```

To install ImunifyAV beta version add argument `--beta`. For example:

```
bash imav-deploy.sh --beta
```

If you already have **ImunifyAV+** license key you can use it during installation:

```
wget https://repo.imunify360.cloudlinux.com/defence360/imav-deploy.sh -O imav-deploy.sh
bash imav-deploy.sh --key YOUR_KEY
```
 
where `YOUR_KEY` is your license key. Replace `YOUR_KEY` with the actual key purchased at [https://www.imunify360.com/](https://www.imunify360.com/).

If you have an IP-based license for **ImunifyAV+**, use IPL as license key:

```
wget https://repo.imunify360.cloudlinux.com/defence360/imav-deploy.sh -O imav-deploy.sh
bash imav-deploy.sh --key IPL
```

To view available options for installation script run:

```
bash imav-deploy.sh -h
```

In a case of registration key is passed later, then you can register an activation key via the `imunify-antivirus` command:

```
imunify-antivirus register YOUR_KEY
```

Where `YOUR_KEY` is your activation key or IPL in case of IP-based license.

### SELinux support

:::tip Note
If you installed ImunifyAV using `imav-deploy.sh` (including via the Plesk extension or the cPanel EasyApache flow), the SELinux policy module is applied automatically — you can skip this section.
:::

If you installed the RPM package directly (e.g. `yum install imunify-antivirus`) on a server with SELinux enabled, you need to install the ImunifyAV SELinux policy module manually. You can check SELinux status by `sestatus` command. Policy is shipped with the ImunifyAV package and is located in the <span class="notranslate">`/var/imunify360/imunify-antivirus.te`</span>

To apply it, run the following commands:

<div class="notranslate">

```
checkmodule -M -m -o /var/imunify360/imunify-antivirus.mod /var/imunify360/imunify-antivirus.te
semodule_package -o /var/imunify360/imunify-antivirus.pp -m /var/imunify360/imunify-antivirus.mod
semodule -i /var/imunify360/imunify-antivirus.pp
```
</div>

After that, restart the `imunify-notifier` service:
<div class="notranslate">

```
systemctl restart imunify-notifier
```

</div> 

If `checkmodule` command is not found, install it with:

* If you’re on CloudLinux/CentOS 7
<div class="notranslate">
	
```
yum install checkpolicy
```
</div> 

* If you’re on CloudLinux/CentOS 8
<div class="notranslate">
	
```
yum install policycoreutils-python-utils
```
</div> 
(will also pull in checkpolicy → checkmodule)

* If you’re on CloudLinux/CentOS 9
<div class="notranslate">
	
```
dnf install checkpolicy
```
(plus `policycoreutils-python-utils` if you need the other SELinux tools). 
</div> 

### Update Instructions

To upgrade ImunifyAV, run the command:

```
yum update imunify-antivirus
```

To update ImunifyAV beta version, run the command:

```
yum update imunify-antivirus --enablerepo=imunify360-testing
```

To update ImunifyAV on Ubuntu/Debian, run the command:

```
apt-get update
apt-get install --only-upgrade imunify-antivirus
```

To update ImunifyAV **beta** on Ubuntu 16.04 LTS, run the command:

```
echo 'deb https://repo.imunify360.cloudlinux.com/imunify360/ubuntu-testing/16.04/ xenial main'  > /etc/apt/sources.list.d/imunify360-testing.list
apt-get update
apt-get install --only-upgrade imunify-antivirus
```

To update ImunifyAV **beta** on Ubuntu 18.04, run the command:

```
echo 'deb https://repo.imunify360.cloudlinux.com/imunify360/ubuntu-testing/18.04/ bionic main'  > /etc/apt/sources.list.d/imunify360-testing.list
apt-get update
apt-get install --only-upgrade imunify-antivirus
```

To upgrade ImunifyAV **beta** on Ubuntu 20.04, run the following command:

```
echo 'deb https://repo.imunify360.cloudlinux.com/imunify360/ubuntu-testing/20.04/ focal main'  > /etc/apt/sources.list.d/imunify360-testing.list
apt-get update
apt-get install --only-upgrade imunify-antivirus
```

To upgrade ImunifyAV **beta** on Ubuntu 22.04, run the following command:

```
echo 'deb https://repo.imunify360.cloudlinux.com/imunify360/ubuntu-testing/22.04/ jammy main' > /etc/apt/sources.list.d/imunify360-testing.list
apt-get update
apt-get install --only-upgrade imunify-antivirus
```

To upgrade ImunifyAV **beta** on Ubuntu 24.04, run the following command:

```
echo 'deb https://repo.imunify360.cloudlinux.com/imunify360/ubuntu-testing/24.04/ noble main' > /etc/apt/sources.list.d/imunify360-testing.list
apt-get update
apt-get install --only-upgrade imunify-antivirus
```

To upgrade ImunifyAV **beta** on Ubuntu 26.04, run the following command:

```
echo 'deb https://repo.imunify360.cloudlinux.com/imunify360/ubuntu-testing/26.04/ resolute main' > /etc/apt/sources.list.d/imunify360-testing.list
apt-get update
apt-get install --only-upgrade imunify-antivirus
```

To upgrade ImunifyAV **beta** on Debian 9, run the following command:

```
echo 'deb https://repo.imunify360.cloudlinux.com/imunify360/debian-testing/9/ stretch main'  > /etc/apt/sources.list.d/imunify360-testing.list
apt-get update
apt-get install --only-upgrade imunify-antivirus
```

To upgrade ImunifyAV **beta** on Debian 10, run the following command:

```
echo 'deb https://repo.imunify360.cloudlinux.com/imunify360/debian-testing/10/ buster main'  > /etc/apt/sources.list.d/imunify360-testing.list
apt-get update
apt-get install --only-upgrade imunify-antivirus
```

To upgrade ImunifyAV **beta** on Debian 11, run the following command:

```
echo 'deb https://repo.imunify360.cloudlinux.com/imunify360/debian-testing/11/bullseye main' > /etc/apt/sources.list.d/imunify360-testing.list
apt-get update
apt-get install --only-upgrade imunify-antivirus
```

To upgrade ImunifyAV **beta** on Debian 12, run the following command:

```
echo 'deb https://repo.imunify360.cloudlinux.com/imunify360/debian-testing/12/bookworm main' > /etc/apt/sources.list.d/imunify360-testing.list
apt-get update
apt-get install --only-upgrade imunify-antivirus
```

To upgrade ImunifyAV **beta** on Debian 13, run the following command:

```
echo 'deb https://repo.imunify360.cloudlinux.com/imunify360/debian-testing/13/trixie main' > /etc/apt/sources.list.d/imunify360-testing.list
apt-get update
apt-get install --only-upgrade imunify-antivirus
```


If you do not want to receive updates from beta, remove beta repository:

```
rm /etc/apt/sources.list.d/imunify360-testing.list
apt-get update
```

### Gradual roll-out 

New stable ImunifyAV versions are scheduled for the gradual roll-out from our production repository and are available for all customers in about two weeks or less from the release.

If you do not want to wait for the gradual roll-out, you can update ImunifyAV to the latest version by running the following commands:

<div class="notranslate">

```
wget -O imunify-force-update.sh https://repo.imunify360.cloudlinux.com/defence360/imunify-force-update.sh
bash imunify-force-update.sh
```
</div>

## Uninstall

### How to uninstall ImunifyAV

To uninstall ImunifyAV, run the command:

```
bash imav-deploy.sh --uninstall
```

This command should not purge state data or configuration files. To uninstall with a full cleanup, or to clean up after uninstalling, run:

```
bash imav-deploy.sh --purge
```

If you have already removed `imav-deploy.sh` then download it by running:

```
wget https://repo.imunify360.cloudlinux.com/defence360/imav-deploy.sh
```

And proceed to the directory with the script.


### How to stop ImunifyAV

For CentOS/CloudLinux OS 6, run the following command:

<div class="notranslate">

```
service imunify-antivirus stop
```
</div>

For all other operating systems, run the following command:

<div class="notranslate">

```
systemctl stop imunify-antivirus
```
</div>

## Localization

ImunifyAV supports the following languages in addition to default (en-US):

* de-DE
* es-ES
* fr-FR
* ja-JP
* it-IT
* tr-TR
* nl-NL
* ru-RU
* pt-BR
* zh-CN

### How to perform a translation to your own language using our language file

* Contact ImunifyAV support to request the latest language file.
* The file is actually in JSON format, which values are the translation.
* We use this syntax to translate plurals and other dynamic content:
[https://messageformat.github.io/messageformat/page-guide](https://messageformat.github.io/messageformat/page-guide)

    Note, that you can use it to provide translation for each plural case in your language:
[http://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html](http://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html)

* You can use this tool to simplify the process: [https://translation-manager-86c3d.firebaseapp.com/](https://translation-manager-86c3d.firebaseapp.com/)

* Send the translated version to us and we will gladly include it in one of the nearest releases of ImunifyAV.


## Hoster Interface

With ImunifyAV+ licenses in your own CloudLinux Network account, you can also [review malware detections across servers in Imunify Portal](/imunify_portal/security/#malware).

Click _ImunifyAV_ in the main menu. There are following tabs in ImunifyAV hoster interface:

* [Users](/imunifyav/#users)
* [Files](/imunifyav/#files)
* [Scan](/imunifyav/#scan)
* [History](/imunifyav/#history)
* [Ignore List](/imunifyav/#ignore-list)
* [Features Management](/imunifyav/#features-management)
* [Settings](/imunifyav/#settings)
* [Upgrade](/imunifyav/#upgrade) 

### Users

Go to ImunifyAV → Users tab. Here, there is a table with a list of users on the server, except users with root privileges.

| ![ImunifyAV → Users tab](/images/AVUsersList.png)| 
|:--:| 

The table has the following columns:

* **User name** — displays a user name.
* **Home directory** — a path to a user home directory starting from the root.
* **Infection status** — a current status depending on the last action made:
  * **On-Demand scanning** — scanning is in progress.
  * **Cleaning up** — user's files are now cleaning up.
  * **Number of threats** — a number of infected files detected after scanning. Click to go to the _Files_ tab where you can see all malicious files.
  * **No malware found** — no malware was found during scanning.
  * **Malware cleaned** – click a link to go to the _History_ tab and see details.
* **Actions**:
  *  **Scan for malware** — click _Scan_ icon to start scanning files for a particular user.
  *  **View report** — click _View Report_ icon to go to the _Files_ tab and display the results of the last scan.
  *  **Cleanup<sup>AV+</sup>** — click _Cleanup_ to start cleaning up infected files for a user.
  *  **Restore original<sup>AV+</sup>** — click _Restore original_ to restore the original file after cleaning up if a backup is available. To perform a bulk action, tick required users and click the corresponding button above the table.

:::tip Note
Cleaning up all files of all users and scanning all files is available in ImunifyAV+. To upgrade to ImunifyAV+, click **Upgrade to ImunifyAV+** , you will be redirected to the [ImunifyAV+ upgrade](/imunifyav/#upgrade) page. Or click _Cleanup all_ button, you will be redirected to the [ImunifyAV+ upgrade](/imunifyav/#upgrade) page.
:::

The badge in the _History_ tab shows the number of missed events in the Malware Scanner’s History.

The following filters are available:

**Items per page displayed** — click the number at the table bottom.

The table can be sorted by _User name_ and _Infection status_ (by the date of the last action).

:::tip Note
Starting from ImunifyAV(+) v. 5.5, all filter and view options are stored in the browser's local storage so you can select filter preference options once and next time you'll open the tab, the options will be preset.
:::



### Files

Go to ImunifyAV → Files tab. Here, there is a table with a list of infected files within all domains and user accounts.

| ![ImunifyAV → Files tab](/images/AVFilesTab.png) |
|:--:|

The table has the following columns:

* **Scan date** — displays the exact time the scanning process has started.
* **Username** — displays a file owner name.
* **File** — a path where a file is located starting with root
* **Reason** — describes the signature which was detected during the scanning process. Names in this column depend on the signature vendor. You can derive some information from the signature ID itself. `SMW-SA-05155-wshll` – in this Signature ID:
	* The first section can be either `SMW` or `CMW`. `SMW` stands for Server Malware and `CMW` stands for Client Malware
	* The second section of ID can be either `INJ` or `SA`. `INJ` stands for Injection (means Malware is Injected to some legitimate file) and `SA` stands for StandAlone (means File is Completely Malicious)
	* The third section is `05155`. This is simply an identification number for the signature.
	* The fourth section `wshll/mlw.wp/etc` explains the category and class of malware identified. Here, `wshll` stands for web shell (`mlw` stands for malware).
	* The fifth section is `0`, which provides the version number of the signature.
* **Status** — displays the file status:
  * **Infected** — threat was detected after scanning. If a file was not cleaned after cleanup, the info icon is displayed. Hover mouse over info icon to display the reason.
  * **Cleaned** —  infected file is cleaned up.
  * **Content removed** — a file content was removed after cleanup.
  * **Cleanup queued<sup>AV+</sup>** — infected file is queued for cleanup.
Actions:
* **Add to Ignore List** — add file to the Ignore List and remove it from the Malicious files list. Note that if a file is added to the Ignore List, ImunifyAV will no longer scan this file.
*  **View file** — click _eye_ icon in the file line and the file content will be displayed in the pop-up. Only the first 100Kb of the file content will be shown in case if a file has bigger size.
* **Restore original** — restore an initial infected file.
* **Cleanup file<sup>AV+</sup>** — click _Clean up_ to clean up all infected files within the account.

To perform a bulk action, tick required users and click the corresponding button above the table.

:::danger Warning
Starting from ImunifyAV(+) v.6.2, the _Quarantine_ and _Delete_ actions were removed permanently from the UI as well as the CLI in ImunifyAV(+). Previously quarantined files are also subject to deletion. After this change is implemented, the restoration of the previously quarantined files will become impossible. For more information see this [this blog post](https://blog.imunify360.com/file-quarantine-is-no-longer-effective).
:::

:::tip Note
Cleaning up all files of all users is available in the ImunifyAV+. To upgrade to the ImunifyAV+, click **Upgrade to ImunifyAV+**, you will be redirected to [ImunifyAV+ upgrade](/imunifyav/#upgrade) page. Or click _Cleanup all_ button, you will be redirected to the [ImunifyAV+ upgrade](/imunifyav/#upgrade) page.
:::

The following filters are available:

* **Scan date** — displays the results filtered by chosen period or date.
* **Result** — displays the results filtered by chosen status.
* **Total files** – displays the results with descending/ascending filtering.
* **Items per page displayed** — click the number at the table bottom.

The table can be sorted by detection date (detected), user name, file path (file), reason, and status.

:::tip Note
Starting from ImunifyAV(+) v. 5.5, all filter and view options are stored in the browser's local storage so you can select filter preference options once and next time you'll open the tab, the options will be preset.
:::

### Scan

Malware scanner allows users to scan a specific directory or file for malware. Go to ImunifyAV → Scan tab. Then proceed the following steps:

1. Type a folder name to scan in the _Folder to scan_ field. Start typing with the slash `/`.
It is possible to use _Advanced_ settings:
* **Filename mask** allows to set file type for scanning (for example, `*.php` - all the files with the extension php). The default setting is `*` which means all files without restriction.
* **Ignore mask** allows to set file type to ignore (for example, `*.html` will ignore all files with the extension html).
* <span class="notranslate">**CPU consumption**</span>. Defines the CPU consumption for scanning without decreasing efficiency: from <span class="notranslate">Low</span> to <span class="notranslate">High</span>.
* <span class="notranslate">**I/O consumption**</span>. Defines the I/O consumption for scanning without decreasing efficiency: from <span class="notranslate">Low</span> to <span class="notranslate">High</span>.
* <span class="notranslate">**Follow symlinks**</span>. Follow all symlinks within the folder to scan. 

:::tip Note
If ImunifyAV is running on CloudLinux OS, LVE is used to manage scan intensity. If it is running on other operating systems, “nice” is used to control CPU and “ionice” is used when the I/O scheduler is CFQ.
:::

  2. Click _Start_.

| ![](/images/AVMalwareScanner.png) |
|:--:|

At the top right corner scanning progress and status are displayed:

* **Scanner is stopped** means that there is no scanning process running.
* **Scanning…%** means that the scanner is working at the moment. A percentage displays the scanning progress. You can also see the scanning status beneath the _Mask_ or _Advanced_ options.

When scanning is completed, the results are shown in the table below with the following information:

* **Date** — scan date;
* **Path** — scanned folder path;
* **Total files** — total number of scanned files;
* **Result** — displays a number of threats and a number of files detected as suspicious during scanning;
* **Action**:
  * **View report** — click _View Report_ icon to go to the _Files_ tab and display the results of the last scan.

| ![](/images/hosterscantable_zoom70.png) |
|:--:|

The following filters are available:

**Timeframe** — displays the results filtered by chosen period or date.
To review and manage suspicious files go to the [Files](/imunifyav/#files) tab.

The table can be sorted by Date, Path, Total files, and Result.

:::tip Note
Starting from ImunifyAV(+) v. 5.5, all filter and view options are stored in the browser's local storage so you can select filter preference options once and next time you'll open the tab, the options will be preset.
:::

| <img src="/images/scan_filter.png" alt="Scan Filter" width="186" height="343"/> |
|:--:|


### History

The _History_ tab contains data of all actions for all files. Go to ImunifyAV → History tab. Here, there is a table with a list of files within all domains.

| ![](/images/avhosterhistory_zoom70.png) |
|:--:|

The table has the following columns:

* **Date** — action timestamp.
* **Path to File** — path to the file starting from the root.
* **Cause** — displays the way malicious file was found:
  * **Manual** — scanning or cleaning was manually processed by a user.
  * **On-demand** — scanning or cleaning was initiated/made by a user.
  * **Real time** — scanning or cleaning was automatically processed by the system.
* **Owner** — displays a user name of a file owner.
* **Initiator** — displays the name of a user who was initiated the action. For system actions the name is System.
* **Event** — displays the action with the file:
  * **Detected as malicious** — after scanning the file was detected as infected;
  * **Cleaned** — the file is cleaned up.
  * **Failed to clean up** — there was a problem during cleanup. Hover mouse over the info icon to read more.
  * **Added to Ignore List** — the file was added to the Ignore List. ImunifyAV will not scan it.
  * **Restored original** — file content was restored as not malicious.
  * **Cleanup removed content** — a file content was removed after cleanup.
  * **Deleted from Ignore List** — the file was removed from the Ignore List. ImunifyAV will scan it.
  * **Deleted** — the file was deleted.
  * **Submitted for analysis** — the file was submitted to the Imunify team for analysis.
  * **Failed to ignore** — there was a problem during adding to the Ignore List. Hover mouse over the info icon to read more.
  * **Failed to delete from ignore** — there was a problem during removal from the Ignore List. Hover mouse over the info icon to read more.

The table can be sorted by Date, Path to File, Cause, and Owner.

:::tip Note
Starting from ImunifyAV(+) v. 5.5, all filter and view options are stored in the browser's local storage so you can select filter preference options once and next time you'll open the tab, the options will be preset.
:::

### Ignore List

The _Ignore List_ tab contains the list of files that are excluded from Malware Scanner scanning. Go to ImunifyAV → Ignore List tab. Here, there is a table with a list of files within all domains.

| ![](/images/AVIgnoreList.png) |
|:--:| 
The table has the following columns:

* **Added** — the date when the file was added to the Ignore list.
* **Path** — path to the file starting from the root.
* **Actions**:
  * **Remove from Ignore List** — click _Bin_ icon to remove the file from the Ignore list and start scanning.
  * **Add new file or directory** — click _Plus_ icon to add a new file or directory to the Ignore list.
To perform a bulk action, tick the required files and click the corresponding button above the table.

::: tip Note
Wildcards are not supported when adding paths to the <span class="notranslate">Ignore List</span>. For example, the following paths are not supported:
* <span class="notranslate">`/home/*/mail/`</span>
* <span class="notranslate">`/home/user/*.html`</span>
* <span class="notranslate">`/home/*`</span>
:::
 

The following filters are available:

**Timeframe** — displays the results filtered by chosen period or date.
**Items per page displayed** — click the number at the table bottom.
**Path** – displays the results filtered by a path in a direct or reverse alphabetical order.

The table can be sorted by Added and Path. By default, it is sorted from newest to oldest.

:::tip Note
Starting from ImunifyAV(+) v. 5.5, all filter and view options are stored in the browser's local storage so you can select filter preference options once and next time you'll open the tab, the options will be preset.
:::


### Features Management <Badge text="AV+"/>

Features Management tab allows to enable or disable ImunifyAV features for each customer. Go to ImunifyAV → Features Management tab.

| ![](/images/AVFeaturesManagement.png) |
|:--:|

To enable Malware Cleanup feature for new users by default, move the _Malware Cleanup_ slider.

The table has the following columns:

* **Name** — user name
* **Domains** — user domain name
* **Malware Cleanup** — allows to enable or disable Malware Cleanup feature for selected user by moving the slider.

To perform a bulk action, tick required users and move the _Malware Cleanup_ slider at the table header. Confirm the action on the confirmation popup.

### Reputation Management <Badge text="AV+"/>

:::tip Note
Reputation Management is available in ImunifyAV+ only.
:::

Reputation Management is an analyzing and notifying tool intended to inform about websites blocking and blacklisting.

Choose _Reputation Management_ in the main menu of the ImunifyAV+ user interface to get to the Reputation Management page.

Reputation Management allows to check if a domain registered on your server is safe or not based on the following reputation engines:

* [Google Safe Browsing](https://safebrowsing.google.com/)
* [Yandex Safe Browsing](https://tech.yandex.com/safebrowsing/)
* [Spamhaus](https://www.spamhaus.org/)
* [PhishTank](https://www.phishtank.com/)
* [OpenPhish](https://openphish.com/).

How does it work:

* We get a list of domains periodically (via crontab)
* Send it to the central Imunify server
* Get results from it
* Add bad domains to the list of Reputation Management

If a domain or an IP is blocked, then this information will be available in the table below. If a user’s website appears in this table, then it would be useful to send [this link](https://developers.google.com/webmasters/hacked/) to the user. This instruction can help to solve problems with the domain.

At the top of the page (also in the main menu near Reputation Management item), ImunifyAV+ shows the number of affected domains. This number is a quantity of affected domains that exist on the server.

The table shows:

* _ID_ – domain owner username
* _Domain_ – the affected domain link
* _Threat type_ – read more about types [on the link](https://developers.google.com/safe-browsing/v4/reference/rest/v4/ThreatType) (we still do not support THREAT_TYPE_UNSPECIFIED and POTENTIALLY_HARMFUL_APPLICATION)
* _Vendor_ – where the threat was detected
* _Detection time_ – exact time when the Reputation Management detected the domain
* _Action_ – a link to the actions guide

| ![](/images/AVReputationManagement1.png) |
|:--:| 


::: tip Note
Reputation Management online and browser look may differ. This is because Google Safe Browsing has an issue described on github.
:::

:::tip Note
Starting from ImunifyAV(+) v. 5.5, all filter and view options are stored in the browser's local storage so you can select filter preference options once and next time you'll open the tab, the options will be preset.
:::


### Settings

Go to ImunifyAV → Settings tab to set up the behaviour of ImunifyAV scanner. Here you can configure the following:

* [Resource consumption](/imunifyav/#resource-consumption)
* [General](/imunifyav/#general)
* [Background Scanning](/imunifyav/#background-scanning)
* [Malware Cleanup](/imunifyav/#malware-cleanup)
* [Error reporting](/imunifyav/#error-reporting)
* [Notifications](/imunifyav/#notifications)


#### Resource consumption

| ![ImunifyAV → Settings → Resource consumption](/images/AVSettingsResourceConsumption.png) |
|:--:| 

* **CPU consumption** – enables to set a level of CPU usage by Malware Scanner.
  
  ::: tip Note
  Low CPU usage means low scanning speed
  :::

* **I/O consumption** – enables to set a level of I/O usage by Malware Scanner.

  :::tip Note
  Low I/O usage means low scanning speed
  :::

  :::tip Note
  If ImunifyAV is running on CloudLinux OS, LVE is used to manage scan intensity. If it is running on other operating systems, “nice” is used to control CPU and “ionice” is used when the I/O scheduler is CFQ.
  :::

#### General

| ![ImunifyAV → Settings → General](/images/AVSettingsGeneral.png) |
|:--:|

* **Automatically send suspicious and malicious files for analysis** – malicious and suspicious files will be sent to the ImunifyAV Team for analysis automatically.
* **RapidScan** – dramatically speeds up repeated scans based on smart re-scan approach, local result caching and cloud-assisted scan. When you first enable the RapidScan feature, the first scan will run as before. But subsequent scans will see a dramatic speed improvement, anywhere between 5 to 20 times faster. You can find the details here: [https://docs.imunify360.com/features/#rapidscan](https://docs.imunify360.com/features/#rapidscan))
* **Binary (ELF) malware detection** – this option allows to search for any binaries (ELF files) in the user home directories and consider them malicious.
* **Enable Hyperscan** – this option allows to use the regex matching Hyperscan library in Malware Scanner to greatly improve the scanning speed. Hyperscan requires its own signatures set that will be downloaded from the files.imunify360.com and compiled locally. There are few platform requirements to use this feature:
  * Hyperscan supports Debian, Ubuntu and CentOS/CloudLinux 7 and later.
  * SSE3 processor instructions support. It is quite common nowadays, but may be lacking in virtual environments or in some rather old servers.

#### Crontab files Scanning

This is the mechanism allowing to address Crontab infections with our powerful Malware scanner. Enabled, it will catch any event of Crontab file modification on the fly in seconds and keep them malware-free in real-time.

<img src="/images/crontabScanning.png" border="1px solid grey"/>

The cleanup results are available on the *Malware* and *History* tabs of the Imunify360 interface as for any other type of malware.


Tick required checkboxes and click the _Save changes_ button.

#### Background Scanning

Allows to set up automatic, scheduled, background scanning of user accounts.

* **Run scanning** — select the desired period:
  * Never
  * Daily*
  * Weekly*
  * Monthly

:::warning Note
The `Daily` and `Weekly` options are available for ImunifyAV+ and Imunify360 only. In ImunifyAV, the setting set to `Daily` and `Weekly` will be reset to `Monthly` - it is expected behavior.
:::

| ![ImunifyAV → Settings → Background Scanning](/images/AVBackgroundScanning.png) |
|:--:| 

Depending on the selected period, precise settings.

* If _Run scanning_ is set to _Daily_, choose the exact time at the _Run at_ dropdown.
* If _Run scanning_ is set to _Weekly_, choose the day of the week at the _Run on_ the dropdown and the exact time at the _Run at_ dropdown.
* If _Run scanning_ is set to _Monthly_, choose the day of the month at the _Day of month to run_ dropdown and the exact time at the _Run at_ dropdown.

#### Malware Cleanup

* **Trim file instead of removal** — do not remove infected file during cleanup but make the file zero-size (for malwares like web-shells);
* **Keep original files for … days** — the original infected file is available for restore within the defined period. Default is 14 days.

| ![](/images/AVSettingsCleanup.png)|
|:--:| 

#### Error reporting

Tick the _Enable Sentry error reporting_ checkbox to send reports to ImunifyAV error reports server.

| ![](/images/AVSettingsErrorReporting.png) |
|:--:| 

:::tip Note
Starting from ImunifyAV(+) v. 5.5, all filter and view options are stored in the browser's local storage so you can select filter preference options once and next time you'll open the tab, the options will be preset.
:::

### Upgrade

To upgrade to ImunifyAV+/Imunify360, click the _Upgrade Imunify_ button. The upgrade page opens.

![](/images/UpgradeAndActivatePage.png)

To upgrade, click _Buy Now_ button, you will be redirected to the purchase page. Or activate the product using an activation key if you already have one.

Resellers can configure their own upgrade URLs:

![](/images/ResellersCustomURLs.png)

These options are controlled by `CUSTOM_BILLING.upgrade_url` and `CUSTOM_BILLING.upgrade_url_360` settings accordingly.

## End User Interface

The user side is hidden by default and can be enabled by executing the following command:

```
/usr/share/av-userside-plugin.sh
```

To disable it back, run:

```
/usr/share/av-userside-plugin.sh -r
```

Click _ImunifyAV_ in the main menu. There are following tabs in ImunifyAV end user interface:

* [Files](/imunifyav/#files-2)
* [History](/imunifyav/#history-2)
* [Ignore List](/imunifyav/#ignore-list-2)

### Files

Go to ImunifyAV → Files tab. Here, there is a table with a list of infected files.

| ![ImunifyAV Hoster UI → Files tab](/images/AVUIFiles.png) |
|:--:| 

The table has the following columns:

* **Scan date** — displays the exact time when a file was detected as malicious
* **File** — the path where the file is located starting with root
* **Reason** — describes the signature which was detected during the scanning process. Names in this column depend on the signature vendor. You can derive some information from the signature ID itself. `SMW-SA-05155-wshll` – in this Signature ID:
	* The first section can be either `SMW` or `CMW`. `SMW` stands for Server Malware and `CMW` stands for Client Malware
	* The second section of ID can be either `INJ` or `SA`. `INJ` stands for Injection (means Malware is Injected to some legitimate file) and `SA` stands for StandAlone (means File is Completely Malicious)
	* The third section is `05155`. This is simply an identification number for the signature.
	* The fourth section `wshll/mlw.wp/etc` explains the category and class of malware identified. Here, `wshll` stands for web shell (`mlw` stands for malware).
	* The fifth section is `0`, which provides the version number of the signature.
* **Status** — displays the file status:
  * **Infected** — threat was detected after scanning. If a file was not cleaned after cleanup, the info icon is displayed. Hover mouse over info icon to display the reason
  * **Cleaned** — infected file is cleaned up
  * **Content removed** — a file content was removed after cleanup
  * **Cleanup queued<sup> AV+</sup>** — infected file is queued for cleanup.
* **Actions**:
  * **Add to Ignore List** — add file to Ignore List and remove it from the Malicious files list. Note that if a file is added to Ignore List, ImunifyAV will no longer scan this file
  * **View file** — click _eye_ icon in the file line and the file content will be displayed in the popup. Only the first 100Kb of the file content will be shown in case if a file has bigger size
  * **Cleanup<sup> AV+</sup>** — click to cleanup the file.
  * **Delete<sup> AV+</sup>** — remove the file from the server and from the list of Malicious files.
  * **Restore original<sup> AV+</sup>** — click _Restore original_ to restore original file after cleaning up if backup is available.

To perform a bulk action, tick required users and click the corresponding button above the table.

If a user is allowed by the administrator to run a scan at any time on his own, he can see the _Start scanning_ button.

The following filters are available:

* **Timeframe** — displays the results filtered by chosen period or date.
* **Status** — displays the results filtered by chosen status.
* **Items per page displayed** — click the number at the table bottom.

The table can be sorted by detection date (Detected), file path (File), Reason, and Status.

:::tip Note
Starting from ImunifyAV(+) v. 5.5, all filter and view options are stored in the browser's local storage so you can select filter preference options once and next time you'll open the tab, the options will be preset.
:::

If a user is allowed by an administrator to scan his files, he can see the *Start scanning* button. See also: [How to enable/disable the "Start scanning" button for ImunifyAV\AV+](/faq_and_known_issues/#how-to-enable-disable-the-start-scanning-button-for-imunifyav-av).

![](/images/StartScanningAV.png)

### History

History tab contains data of all actions for all files. Go to ImunifyAV → History tab. Here, there is a table with a list of files.

![](/images/avhistoryuser_zoom70.png)

The table has the following columns:

* **Date** — action timestamp.
* **Path to File** — path to the file starting from the root.
* **Cause** — displays the way malicious file was found:
  * **Manual** — scanning or cleaning was manually processed by a user.
  * **On-demand** — scanning or cleaning was initiated/made by a user;
  * **Real time** — scanning or cleaning was automatically processed by the system.
* **Owner** — displays a user name of file owner.
* **Initiator** — displays the name of a user who was initiated the action. For system actions the name is System.
* **Event** — displays the action with the file:
  * **Detected as malicious** — after scanning the file was detected as infected;
  * **Cleaned** — the file is cleaned up.
  * **Failed to clean up** — there was a problem during cleanup. Hover mouse over the info icon to read more.
  * **Added to Ignore List** — the file was added to Ignore List. ImunifyAV will not scan it.
  * **Restored original** — file content was restored as not malicious.
  * **Cleanup removed content** — file contend was removed after cleanup.
  * **Deleted from Ignore List** — the file was removed from Ignore List. ImunifyAV will scan it.
  * **Deleted** — the file was deleted.
  * **Submitted for analysis** — the file was submitted to Imunify team for analysis.
  * **Failed to delete** — there was a problem during removal. Hover mouse over the info icon to read more.
  * **Failed to ignore** — there was a problem during adding to Ignore List. Hover mouse over the info icon to read more.
  * **Failed to delete from ignore** — there was a problem during removal from Ignore List. Hover mouse over the info icon to read more.

The table can be sorted by Date, Path to File, Cause, and Owner.

:::tip Note
Starting from ImunifyAV(+) v. 5.5, all filter and view options are stored in the browser's local storage so you can select filter preference options once and next time you'll open the tab, the options will be preset.
:::

### Ignore List

Ignore List tab contains the list of files that are excluded from Malware Scanner scanning. Go to ImunifyAV → Ignore List tab. Here, there is a table with a list of files.

![](/images/avignorelistuser_zoom70.png)

The table has the following columns:

* **Added** — the date when the file was added to Ignore List.
* **Path** — path to the file starting from the root.
* **Actions**:
  * **Remove from Ignore List** — click _Bin_ icon to remove the file from the Ignore List and start scanning.
  * **Add new file or directory** — click _Plus_ icon to add a new file or directory to Ignore List.
To perform a bulk action, tick required files and click the corresponding button above the table.

The following filters are available:

* **Timeframe** — displays the results filtered by chosen period or date.
* **Items per page displayed** — click the number at the table bottom.

The table can be sorted by Added and Path. By default, it is sorted from newest to oldest.

:::tip Note
Starting from ImunifyAV(+) v. 5.5, all filter and view options are stored in the browser's local storage so you can select filter preference options once and next time you'll open the tab, the options will be preset.
:::

## Hooks <Badge text="Deprecated" type="warning"/>

:::danger Warning!
You can use a new notification system via [CLI](/cli/#notifications-config).
:::

### Overview

Hooks are introduced as a script-based interface for various application events. This is a simple and effective way to automate ImunifyAV alerts and event processing.
For example, an administrator can have ImunifyAV calling his own script when malicious files are detected or misconfigurations are detected and perform a custom processing or specific actions, for example, create a ticket.
Hooks are available only via CLI.

**Requirements**

* You can use any programming language to create a hook script
* A hook script should be executable
* For Native hooks, you should use Python 3.5 only

### How to start using hooks

Start using hooks with three simple steps:

1) Create a script to handle an event (a hook handler):
  * you can use our [scripts example](/imunifyav/#structure-and-examples-of-a-hook-script) as a template
  * [the following events are available](/imunifyav/#available-events-and-their-parameters)
2) Register your hook handler in ImunifyAV agent - use registration command:

<div class="notranslate">

```
imunify-antivirus hook add --event <event name> --path </path/to/hook_script>
```
</div>

3) Once the event added - check results and the log file (see below)

### Available events and their parameters

* **agent**
  * subtype ( started | misconfig )
    * started - the event is generated each time the Imunify agent is started/restarted
      * params[]
        * version / string / version of agent
    * misconfig - the event is generated when the agent detects agent misconfiguration / broken settings / etc.
      * params[]
        * error / string / error message where / what type of misconfiguration was detected and some details

* **malware-scanning**
  * subtype ( started | finished )
    * started - the event is generated when the malware scanning process is started (for on-demand and background scans only, yet not the ftp / waf / inotify)
      * params[]
        * scan_id / string / identifier of running scan
        * path / string / path that’s scanning
        * type / string / type of scanning (“on-demand”, “background”, “ftp”)
        * scan_params[]  / initial scanning params
          * file_mask / string / file mask to scan
          * follow_symlinks / boolean / shall scanner follow symlinks
          * ignore_mask / string / file mask to ignore
          * intensity / string / intensity type selected (“low”, “moderate”,  “high”)

<div class="notranslate">

```
{
"scan_id":"dc3c6061c572410a83be19d153809df1",
"home":"/home/a/abdhf/",
"user":"abdhf",
"type":"background",
"scan_params": {"file_mask":"*", "follow_symlinks":"true", "ignore_mask":"", "intensity":"low"}
}
```
</div>		  

*
  *
    * finished - the event is generated when the malware scanning process is finished (for on-demand and background scans only, yet not the ftp / waf / inotify)
      * params[]
	    * scan_id / string / identifier of running scan
		* path / string / path that’s scanned
		* users[] / string array/ user that’s scanned
		* started / int / unixtime when scan started
		* total_files / int / total number of files that were scanned
		* total_malicious / int / number of detected malicious files
		* errors[] / string / error message if any occurred during scanning
		* status / string / status of scan (“ok”, “has_errors”, “failed”)
		* scan_params[] / initial scanning params
		  * file_mask / string / file mask to scan
		  * follow_symlinks / boolean / shall scanner follow symlinks
		  * ignore_mask / string / file mask to ignore
		  * intensity / string / intensity type selected (“low”, “moderate”,  “high”)

<div class="notranslate">

```
{
"scan_id":"dc3c6061c572410a83be19d153809df1",
"home":"/home/a/abdhf/",
"user":"abdhf",
"started":1587365282,
"total_files":873535,
"total_malicious":345,
"errors":[],
"status":"ok",
"type":"background",
"scan_params": {"file_mask":"*", "follow_symlinks":"true", "ignore_mask":"", "intensity":"low"}
}
```
</div>

* **malware-detected**
  * subtype ( critical )
    * critical
	  * params[]
	    * scan_id / string / unique id of the scan
		* errors[] / string / error strings that happened during the last scan
		* started / int / unixtime when the scan was started
		* path / string / path that was scanned
		* users[] / string array / users that have been scanned (if any)
		* total_files / int / number of files checked within the last scanning
		* total_malicious / int / number of detected malicious files
		* tmp_filename / string / path to a temporary file with a list of detected threads. The list of threads is in the format of the following command: <span class="notranslate"> `imunify-antivirus malware malicious list --by-scan-id=... --json` </span>

<div class="notranslate">

```
{

"scan_id":"dc3c6061c572410a83be19d153809df1",
"path":"/home/a/abdhf/",
"username":["imunify"],
"started":1587365282,
"total_files":873535,
"total_malicious":345,
"errors":[],
"files":[
{
  "username":"imunify",
  "hash":"17c1dd3659578126a32701bb5eaccecc2a6d8307d8e392f5381b7273bfb8a89d",
  "size":"182",
  "cleaned_at":1553762878.6882641,
  "extra_data":{


  },
  "malicious":true,
  "id":32,
  "status":"cleanup_removed",
  "file":"/home/imunify/public_html/01102018_2.php",
  "type":"SMW-INJ-04174-bkdr",
  "scan_type":"on-demand",
  "Created":1553002672
},
{
  "username":"imunify",
  "hash":"04425f71ae6c3cd04f8a7f156aee57096dd658ce6321c92619a07e122d33bd32",
  "size":"12523",
  "cleaned_at":1553762878.6882641,
  "extra_data":{


  },
  "malicious":true,
  "id":33,
  "status":"cleanup_done",
  "file":"/home/imunify/public_html/22.js",
  "type":"SMW-INJ-04346-js.inj",
  "scan_type":"on-demand",
  "Created":1553002672
},
...

}
```
</div>

::: tip Note
All results can be saved in a temporary file before handler invocation and then remove the file after the event is being processed
:::

* **malware-cleanup**
  * subtype ( started | finished )
    * started - the event is generated when the malware cleanup process is started (for on-demand and background cleanup only, background auto-cleanup will be implemented later)
	  * params[]
	    * cleanup_id / string / unique id of the cleanup
		* started / int / unixtime when the cleanup was started
		* tmp_filename / string / path to a temporary file with a scanning report. The list is in the format of the following command: <span class="notranslate"> `imunify-antivirus malware malicious list --by-scan-id=... --json` </span> . See malware-detected hook section for details.
        * total_files / int / number of files that were sent for cleanup
	* finished - the event is generated when the malware scanning process is finished (for on-demand and background cleanup only, background auto-cleanup will be implemented later)
	  * params[]
	    * cleanup_id / string / identifier of running cleanup
		* started / int / unixtime when cleanup started
		* total_files / int / number of files that were sent for cleanup
		* total_cleaned / int / number of files that were successfully cleaned
		* total_failed / int / number of files that failed to clean: the cleanup did not clean them or refused to. Each one has `cleanup_details` with its `reason` in the `tmp_filename` file. A file that no longer exists, or that needs MyImunify protection to be cleaned, is not counted as failed
		* failed_by_reason / object / number of failed files by reason, for example `{"write_error": 2}`
		* tmp_filename / string / path to a temporary file with a list of results.
		* error / string / error message for a cleanup-wide error or refusal, for example “Cleanup skipped. The malware is inside an archive”; null when only individual files failed
		* status / string / status of the cleanup: “ok” if no file failed to clean, “failed” if the whole cleanup failed or was refused (`error` is set) or any file failed to clean (`total_failed` is above 0)
		
Before imunify-antivirus 8.12.1, the event has no `total_failed` and `failed_by_reason`, and its `status` is “ok” whenever `error` is null, even if files failed to clean.

A hook script written for versions before 8.12.1 must not assume that “failed” comes with an `error`: it can now come with `error: null` and `total_cleaned` above 0, for example `{"status": "failed", "error": null, "total_files": 2, "total_cleaned": 1, "total_failed": 1, "failed_by_reason": {"write_error": 1}}`, so take the reason from `error` (the whole cleanup) or `failed_by_reason` (individual files), and decide retries from the per-file results in the `tmp_filename` file (an entry with `cleanup_details` failed, for its `reason`) rather than from `status`.

<div class="notranslate">

```
{
"cleanup_id":"dc3c6061c572410a83be19d153809df1",
"started":1587365282,
"total_files":873535,
"total_cleaned":872835,
"total_failed":700,
"failed_by_reason":{"write_error":650,"read_error":50},
"tmp_filename":"/var/imunify/tmp/hooks/tmp_02q648234692834698456728439587245.json",
"error":null,
"status":"failed"
}
```
</div>

::: tip Note
The malware-hit-removed event is available starting from imunify-core 8.14.3 and imunify-antivirus 8.9.4. Both packages must be of these versions or later.
:::

* **malware-hit-removed** - the event is generated when a malware hit (a record about a malicious file or database) is removed from the agent's <span class="notranslate">Malicious List</span>. Together with the malware-detected event, it allows an external system to keep its own copy of the <span class="notranslate">Malicious List</span> up to date.
  * subtype ( removed-from-list | not-detected | not-exist | ignored | restored-from-backup | expired )
    * removed-from-list - hits were removed from the list with the <span class="notranslate">`imunify-antivirus malware malicious remove-from-list`</span> command (or the same action in the UI or API)
    * not-detected - a rescan of the same file or database no longer detects malware. Only the paths that the rescan did not find again are reported
    * not-exist - the file (or, for a database hit, the application directory) no longer exists
    * ignored - hits were removed because their files were moved to the <span class="notranslate">Ignore List</span> (<span class="notranslate">`imunify-antivirus malware malicious move-to-ignore`</span>)
    * restored-from-backup - hits were removed because their files were restored from a backup
    * expired - hits were removed by retention: cleaned hits after the cleanup storage keep period (<span class="notranslate">`MALWARE_CLEANUP.keep_original_files_days`</span>), and all hits of scans older than 30 days. The `status` of a hit shows whether an expired hit was still found (`found`) or already cleaned
  * params[] (the same for all subtypes)
    * total_hits / int / number of removed hits in the temporary file
    * tmp_filename / string / path to a temporary file with a list of the removed hits. The list is in the same format as for the malware-detected event. For database hits, `resource_type` is `db`, `file` is the application directory, and `app_name` and `db_name` identify the database

<div class="notranslate">

```
{
    "total_hits": 2,
    "tmp_filename": "/var/imunify360/tmp/malware_hit_removed_from_list_liwk6svv.json"
}
```

```
[
    {
      "id": 1,
      "username": "user1",
      "file": "/home/user1/public_html/wp-content/uploads/shell.php",
      "created": 1791396179,
      "detected": 1791396179.7216175,
      "scan_id": "0f1e2d3c4b5a69788796a5b4c3d2e1f0",
      "scan_type": "on-demand",
      "resource_type": "file",
      "type": "SMW-INJ-20210-php.bkdr.wshll-1",
      "hash": "4d1f3f8c...",
      "size": "2048",
      "malicious": true,
      "status": "found",
      "cleaned_at": null,
      "extra_data": {},
      "db_name": null,
      "app_name": null,
      "db_host": null,
      "db_port": null,
      "snippet": null,
      "table_fields": []
    },
    {
      "id": 2,
      "username": "user1",
      "file": "/home/user1/public_html",
      "created": 1791396179,
      "detected": 1791396179,
      "scan_id": "0f1e2d3c4b5a69788796a5b4c3d2e1f0",
      "scan_type": "on-demand",
      "resource_type": "db",
      "type": "SMW-INJ-20450-js.inj.redir-0",
      "hash": null,
      "size": null,
      "malicious": true,
      "status": "found",
      "cleaned_at": null,
      "extra_data": {},
      "db_name": "user1_wp",
      "app_name": "wp_core",
      "db_host": "localhost",
      "db_port": "3306",
      "snippet": null,
      "table_fields": []
    }
]
```
</div>

::: tip Note
Key your copy of the <span class="notranslate">Malicious List</span> by path (`file`, plus `app_name` and `db_name` for database hits), not by hit `id`. A rescan that finds a file again replaces its hit with a new one with a new `id` and reports it through the malware-detected event; the old `id` is not reported as removed.
:::

* A large removal is reported in several events of up to 1000 hits each.
* The temporary file is deleted after the hook script finishes, so read it inside the hook.
* A failing or missing hook script does not stop or undo the removal. The result is recorded to the log file <span class="notranslate">_/var/log/imunify360/hook.log_</span> (see below).
* Hits inside the cleanup storage (backup copies of cleaned files) are removed without the event.

### Hooks CLI

The following CLI command is used to manage hooks:

<div class="notranslate">

```
imunify-antivirus hook [command] --event [event_name|all] [--path </path/to/hook_script>]
```
</div>

The following commands are supported:

* <span class="notranslate"> **add** </span> - register a new event handler
* <span class="notranslate"> **delete** </span> - unregister existing event handler
* <span class="notranslate"> **list** </span> - show existing event handlers
* <span class="notranslate"> **add-native** </span> - register a new native event handler

The third parameter <span class="notranslate"> _event_name_ </span> defines a particular event that invokes a registered handler as opposed to <span class="notranslate"> **all** </span> keyword.     
The fourth parameter `/path/to/hook_script` shall contain a valid path to a handler of the event, it shall be any executable or Python Native event handlers that agent will run upon a registered event.

**Native**

Native hook is a script written on Python 3.5 and allows to quickly process events. The Python file should contain only one method that customer would implement:

<div class="notranslate">

```
def im_hook(dict_param):
	….
	pass
```
</div>

where `dict_param` would hold the same data as JSON that non-Native hook will gate. 

**Log File**

You can see all hook data in the log file. It is located at <span class="notranslate"> _/var/log/imunify360/hook.log_ </span> .
When the event comes, the data is recorded to the log file in the following format:

<div class="notranslate">

```
timestamp event : id : started [native:] name :  subtype : script_path
```
</div>

* <span class="notranslate"> **native** </span> is prepended for the Native hook implementation
* <span class="notranslate"> **id** </span> is a unique ID for each event

Once the listener is done, the data is recorded to the log file in the following format:

<div class="notranslate">

```
timestamp event : id : done [native:] script_path [OK|ERROR:code]
```
</div>

In case of an error, you can see the error code you have specified.

### Structure and examples of a hook script

Regular (non-native) hook:

<div class="notranslate">

```
#!/bin/bash

data=$(cat)

event=$(jq -r '.event' <<< ${data})
subtype=$(jq -r '.subtype' <<< ${data})

case ${event} in
    malware-scanning)
        case ${subtype} in
            started)
                # do stuff here
            ;;
            *)
                echo "Unhandled subtype: ${subtype}" 1>&2
                exit 1
        esac
        ;;
    *)
        echo "Unhandled event: ${event}/${subtype}" 1>&2
        exit 2
esac
```
</div>

Native hook:

<div class="notranslate">

```
def im_hook(dict_param):
   event = dict_param['event']
   subtype = dict_param['subtype']

   if event == 'malware-scanning':
       if subtype == 'started':
           # do stuff here
           pass
       elif subtype == 'finished':
           # do other stuff here
           pass
       else:
           raise Exception('Unhandled subtype {}'.format(subtype))
   else:
       raise Exception('Unhandled event {}'.format(event))
```
</div>

## Notifications

<span class="notranslate">ImunifyAV/AV+</span> can notify you in two independent ways, and they are
configured in different places:

* **Event notifications** — script hooks that the server runs when a scan starts, finishes or finds malware. Configured on the <span class="notranslate">_Settings → Notifications_</span> tab or via the [CLI](/imunifyav/cli/#notifications-config). **Off by default**, except the malware hook Imunify enables on Plesk.
* **Panel notifications** — security digests generated in the Imunify cloud and delivered through cPanel iContact or the Plesk Notification Center. Configured in the <span class="notranslate">_Panel notifications_</span> row of the same tab, or via <span class="notranslate">`DASHBOARD.notifications`</span>. **On by default.** See [Panel notifications (iContact)](/features/panel_notifications/).

![](/images/notifications-settings-av-plesk.png)

Event notifications support the following events:

<table>
<thead>
<tr><th align="left">Event</th><th align="left">Occurs when</th></tr>
</thead>
<tbody>
<tr><td><span class="notranslate">USER_SCAN_STARTED</span></td><td>a user or scheduled background scan has started</td></tr>
<tr><td><span class="notranslate">USER_SCAN_FINISHED</span></td><td>a user or scheduled background scan has finished, whether or not malware was found</td></tr>
<tr><td><span class="notranslate">USER_SCAN_MALWARE_FOUND</span></td><td>a user or scheduled background scan has finished and malware was found</td></tr>
<tr><td><span class="notranslate">CUSTOM_SCAN_STARTED</span></td><td>an on-demand (manual) scan has started</td></tr>
<tr><td><span class="notranslate">CUSTOM_SCAN_FINISHED</span></td><td>an on-demand (manual) scan has finished, whether or not malware was found</td></tr>
<tr><td><span class="notranslate">CUSTOM_SCAN_MALWARE_FOUND</span></td><td>an on-demand (manual) scan has finished and malware was found</td></tr>
</tbody>
</table>

A scheduled background scan reports itself as a **user scan**, so it triggers the
<span class="notranslate">`USER_SCAN_*`</span> events, not
<span class="notranslate">`CUSTOM_SCAN_*`</span>.

Each event has an enable/disable toggle and a list of handler scripts.

:::tip Notes
* The hook script field accepts a fully qualified path
* The hook script requires "execution" (+x) permissions to be set to work, and must be readable and executable by the <span class="notranslate">`_imunify`</span> user — a script under <span class="notranslate">_/root_</span> will never run
* There is no email target on <span class="notranslate">ImunifyAV/AV+</span>: email notifications for these events are an Imunify360 feature. Use a script hook, or [panel notifications](/features/panel_notifications/), which do send email on both products
:::


