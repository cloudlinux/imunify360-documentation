# Command-line Interface (CLI)

#### Description

Imunify360 command-line interface (CLI) makes working with Imunify360 basics and features from your terminal even simpler. 

#### Usage

For access to Imunify360 agent features from command-line interface (CLI), use the following command:

<div class="notranslate">

```
imunify360-agent
```

</div>

Basic usage:

<div class="notranslate">

```
imunify360-agent [command] [--option1] [--option2]...
```

</div>

#### Options

The following options are available for all commands.

| | |
|-------|-|
|<span class="notranslate">`--console-log-level [ERROR,WARNING,INFO,DEBUG]`</span>|Level of logging input to the console|
|<span class="notranslate">`-h`, `--help`</span>|Returns the help message|
|<span class="notranslate">`--json`</span>|Returns data in JSON format|
|<span class="notranslate">`-v`, `--verbose`</span>|Allows to return data in good-looking view if the<span class="notranslate">`--json`</span> option is used.|

#### Examples

1. This command returns help message for the <span class="notranslate">`3rdparty`</span> command:
   
   <div class="notranslate">

   ```
   imunify360-agent 3rdparty -h
   ```
   </div>

2. This command returns data in JSON format in a good-looking view for the <span class="notranslate">`get`</span> command:

   <div class="notranslate">

   ```
   imunify360-agent get --period 1h --by-country-code UA --by-list black --json --verbose
   ```
   </div>
   

Available commands:
| | |
|-|-|
|[<span class="notranslate">`3rdparty`</span>](/command_line_interface/#_3rdparty)|Make Imunify360 the primary IDS|
|[<span class="notranslate">`backup-systems`</span>](/command_line_interface/#backup-systems)|Allows to manage backup systems integrated to Imunify360|
|[<span class="notranslate">`blocked-port`</span>](/command_line_interface/#blocked-ports)|Manages port entries|
|[<span class="notranslate">`blocked-port-ip`</span>](/command_line_interface/#blocked-port-ip)|Allows to change the list of IPs that are excluded (allowed) for a certain blocked port|
|[<span class="notranslate">`checkdb`</span>](/command_line_interface/#checkdb)|Check database integrity|
|[<span class="notranslate">`check-domains`</span>](/command_line_interface/#check-domains)|Send domain list check|
|[<span class="notranslate">`check modsec directives`</span>](/command_line_interface/#check-modsec-directives)|Allows to check whether the global ModSecurity<br>directives have values recommended by Imunify360|
|[<span class="notranslate">`clean`</span>](/command_line_interface/#clean)|Clean the incidents|
|[<span class="notranslate">`completions`</span>](/command_line_interface/#completions)|Generate shell auto-completion scripts (bash/zsh/fish)|
|[<span class="notranslate">`config`</span>](/command_line_interface/#config)|Allows to update and show configuration file via CLI|
|[<span class="notranslate">`doctor`</span>](/command_line_interface/#doctor)|Collect info about system and send it to the Imunify support team|
|[<span class="notranslate">`eula`</span>](/command_line_interface/#eula)|Allows to show and accept the end-user license agreement to automate installation|
|[<span class="notranslate">`features`</span>](/command_line_interface/#features)|Manage available features for Imunify360|
|[<span class="notranslate">`feature-management`</span>](/command_line_interface/#feature-management)|Manage Imunify360 features available for users|
|[<span class="notranslate">`fix modsec directives`</span>](/command_line_interface/#fix-modsec-directives)|Fixes the non-recommended values (sets them to ones<br>recommended by Imunify360)|
|[<span class="notranslate">`get`</span>](/command_line_interface/#get)|Returns list of incidents|
|[<span class="notranslate">`hooks`</span>](/command_line_interface/#hooks)|Hooks-related commands|
|[<span class="notranslate">`import`</span>](/command_line_interface/#import)|Import data|
|[<span class="notranslate">`infected-domains`</span>](/command_line_interface/#infected-domains)|Returns infected domain list|
|[<span class="notranslate">`ip-list`</span>](/command_line_interface/#ip-list)|To view or manage actual IPs within the local firewall lists (white/gray/blacklist)|
|[<span class="notranslate">`login`</span>](/command_line_interface/#login)|Allows to get a token which can be used for authentication in [stand-alone Imunify UI](/stand_alone/).|
|[<span class="notranslate">`malware`</span>](/command_line_interface/#malware)|Allows to manage malware options|
|[<span class="notranslate">`notifications-config`</span>](/command_line_interface/#notifications-config)|Allows to show and update notifications in the configuration file via CLI|
|[<span class="notranslate">`proactive`</span>](/command_line_interface/#proactive)|Allows to manage Proactive Defense feature|
|[<span class="notranslate">`register`</span>](/command_line_interface/#register)|Agent registration|
|[<span class="notranslate">`reload-lists`</span>](/command_line_interface/#reload-lists)|Allows to use external files with the list of Black/White-listed IPs. [More details](/features/#external-black-whitelist-management).|
|[<span class="notranslate">`remote-proxy`</span>](/command_line_interface/#remote-proxy)|Allows to add an additional proxy subnet|
|[<span class="notranslate">`rstatus`</span>](/command_line_interface/#rstatus)|Query the server to check if the license is valid|
|[<span class="notranslate">`rules`</span>](/command_line_interface/#rules)|Allows user to manage disabled rules|
|[<span class="notranslate">`submit false-positive/false-negative`</span>](/command_line_interface/#submit-false-positive-false-negative)|Allows to submit a file as false positive/false negative|
|[<span class="notranslate">`unregister`</span>](/command_line_interface/#unregister)|Unregister the agent|
|[<span class="notranslate">`vendors`</span>](/command_line_interface/#vendors)|Command for manipulating Imunify360 vendors|
|[<span class="notranslate">`version`</span>](/command_line_interface/#version)|Show version|
|[<span class="notranslate">`whitelisted-crawlers`</span>](/command_line_interface/#whitelisted-crawlers)|Allows do operate with search engine domains|


Optional arguments for the commands:

| | |
|-----------|-|
|<span class="notranslate">`--by-country-code [country_code]`</span>|Filters output by country code.<br>Requires valid country code as argument.<br> Find valid country codes [here](https://www.iso.org/obp/ui/#search/code/) in column ISO ALPHA-2 CODE.|
|<span class="notranslate">`--by-ip [ip_address]`</span>|Filters output by abuser's IP or by subnet in [CIDR notation](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#IPv4_CIDR_blocks).<br>Example: <span class="notranslate">`--by-ip 1.2.3.0/24`</span>.|
|<span class="notranslate">`--by-list`</span>|Can be:<br><ul><li><span class="notranslate">gray (Gray List)</span></li><li><span class="notranslate">white (White List)</span></li><li><span class="notranslate">black (Black List)</span></li></ul>Filters output based on the list type.<br>Example: <span class="notranslate">`--by-list black`</span>.|
|<span class="notranslate">`--by-comment`</span>|Filters output by comment.|
|<span class="notranslate">`--limit`</span>|limits the output with specified number of incidents.<br>Must be a number greater than zero. By default, equals 100.|
|<span class="notranslate">`--offset`</span>|Offset for pagination. By default, equals 0.|
|<span class="notranslate">`--to`</span>|Allows to set the end of the period for filter.<br>Format is a timestamp.|
|<span class="notranslate">`--manual`</span>|Show only items that have been added manually.|
|<span class="notranslate">`--order-by`</span>|List of fields to sort the results by.|

## 3rdparty

The `3rdparty` command allows users to view information about 3rd-party intrusion detection systems (IDS) and their potential conflicts with Imunify360.

**Usage:**

<div class="notranslate">

```
imunify360-agent 3rdparty
```

</div>

<span class="notranslate">`command`</span> is a positional argument and can be:

| | |
|-|-|
|<span class="notranslate">`conflicts`</span>|Show conflicts with other software|
|<span class="notranslate">`list`</span>|List other IDS that might be running concurrently with Imunify360|
 
**Examples:**

1. The following command shows if there are any conflicts with other software:

<div class="notranslate">

```
imunify360-agent 3rdparty conflicts
```

</div>


1. The following command lists other IDS that might be running concurrently with Imunify360. Here is the example of the command and the output on the server with Fail2ban enabled:

<div class="notranslate">

```
imunify360-agent 3rdparty list
fail2ban
```
</div>

## Backup systems

Allows to manage backup systems integrated to Imunify360.

**Usage:**

<div class="notranslate">

```
imunify360-agent backup-systems [command] <value>
```
</div>

<span class="notranslate">`command`</span> is a positional argument and can be:
| | |
|-|-|
|<span class="notranslate">`list`</span>|List of all available backup systems.|
|<span class="notranslate">`status`</span>|Returns backup system status including a current backup system and enabling status.|
|<span class="notranslate">`extended-status`</span>|Returns extended status including log file path, error on executing, current backup system, enabling status, current state, and current backup progress bar.|
|<span class="notranslate">`init`</span>|<span class="notranslate">`<value>`</span> must be in the list of available backup systems. Initializes <span class="notranslate">`<value>`</span> backup system.|
|<span class="notranslate">`disable`</span>|Disables backup system.|

The <span class="notranslate">`status`</span> command returns <span class="notranslate">`{'<key>': <value>}`</span> (<span class="notranslate">JSON</span> formatted):

|Key|Value|
|-|-|
|<span class="notranslate">`backup_system`</span>|<span class="notranslate">Str</span> with the name of the currently enabled backup system.|
|<span class="notranslate">`enabled`</span>|If backups are enabled — <span class="notranslate">`True`</span>, else — <span class="notranslate">`False`</span>.|

The <span class="notranslate">`extended-status`</span> command returns <span class="notranslate">`{'<key>': <value>}`</span> (<span class="notranslate">JSON</span> formatted):

|Key|Value|
|-|-|
|<span class="notranslate">`log_path`</span>|<span class="notranslate">Str</span> with the path to the log file.|
|<span class="notranslate">`error`</span>|<span class="notranslate">Str</span> with a human-friendly error message.|
|<span class="notranslate">`backup_system`</span>|<span class="notranslate">Str</span> with the name of the currently enabled backup system.|
|<span class="notranslate">`enabled`</span>|If backups are enabled — <span class="notranslate">`True`</span>, else — <span class="notranslate">`False`</span>.|
|<span class="notranslate">`state`</span>|<span class="notranslate">Str</span> with the current running condition. Statuses: <span class="notranslate">`not_running`, `init`, `backup`, `done`, `unpaid`</span>.|
|<span class="notranslate">`progress`</span>|This key is optional. It represents the progress of backup if it is running.|

**Examples:**

1. The following command prints a list of all available backup systems:
   
<div class="notranslate">

   ```
   imunify360-agent backup-systems list 
   cpanel
   ```
</div>


2. The following command initializes cPanel backup system:

<div class="notranslate">

   ```
   imunify360-agent backup-systems init cpanel
   Backup initialization process is in progress
   ```
</div>


3. The following command checks if the cPanel backup system is connected:

<div class="notranslate">

   ```
   imunify360-agent backup-systems status
   {'backup_system': 'cpanel', 'enabled': True}
   ```
</div>

## Blocked ports

This command allows to view or edit ports, IPs, and protocols in the list of blocked ports.

:::tip Note
Imunify360 can block particular ports using the <span class="notranslate">`blocked-port`</span> command, yet it doesn't support a paradigm to "block everything but the selected ports". That could be achieved via legacy Linux iptables.
:::

**Usage:**

<div class="notranslate">


```
imunify360-agent blocked-port [command] <value> [--option]
```

</div>

<span class="notranslate">`command`</span> is a first positional argument and can be:

| | |
|-|-|
|<span class="notranslate">`add`</span>|add item(-s) to blocked ports|
|<span class="notranslate">`delete`</span>|remove item(-s) from blocked ports|
|<span class="notranslate">`edit`</span>|edit comment on item in the blocked ports|
|<span class="notranslate">`list`</span>|list items(-s) in blocked ports|

<span class="notranslate">`value`</span> is an item to manipulate with. <span class="notranslate">`value`</span> is `:` separated pair of port number and protocol: `5432:tcp`, `28:udp`

<span class="notranslate">`option`</span> can be one or few of the optional arguments specified above and some more:

| | |
|-----|-|
|<span class="notranslate">`--comment`</span>| allows to add comment to the item|
|<span class="notranslate">`--ips`</span>| block port for all IP addresses except the specified|

**Example:**

The following command blocks port 5555 for tcp connections with a comment <span class="notranslate">"Some comment"</span>:

<div class="notranslate">

```
imunify360-agent blocked-port add 5555:tcp --comment "Some comment"
```

</div>

This one includes the list of example IPs and ports blocked:

<div class="notranslate">

```
# imunify360-agent blocked-port list

COMMENT       ID  IPS                                                                                   PORT  PROTO
              1   []                                                                                    3306  tcp  
Some comment  2   [{'comment': None, 'ip': '111.111.111.111'}, {'comment': None, 'ip': '22.22.22.22'}]  5555  tcp 
```

</div>

## Blocked Port IP

This command manages the IP exceptions on an already-blocked port in the [main section](/command_line_interface/#blocked-ports).

**Usage:**

<div class="notranslate">


```
imunify360-agent blocked-port-ip [command] <value> [--option]
```

</div>

<span class="notranslate">`command`</span> is a first positional argument and can be:

| | |
|-|-|
|<span class="notranslate">`add`</span>|add IPs to blocked port|
|<span class="notranslate">`delete`</span>|remove IPs from blocked port|
|<span class="notranslate">`edit`</span>|edit comment on item in the blocked ports|

<span class="notranslate">`value`</span> is an IP address and blocked port.

<span class="notranslate">`option`</span> can be one or few of the optional arguments for all commands specified above and one more:

| | |
|-----|-|
|<span class="notranslate">`--comment`</span>|allows to add comment to the IP|
|<span class="notranslate">`--ips`</span>|one or more IP addresses to block on the given port (space-separated list supported)|

**Example:**

The following command blocks port tcp 5555 to all IPs except 12.34.56.78 with a comment <span class="notranslate">'Some comment'</span>:

<div class="notranslate">

```
imunify360-agent blocked-port-ip add 5555:tcp --ips 12.34.56.78 --comment 'Some comment'
OK
```

</div>

## Checkdb

Checks database integrity. In case database is corrupt, then this command saves backup copy of the database at the <span class="notranslate">`/var/imunify360`</span> and tries to restore integrity of the original database. Note that if this command cannot restore database integrity, then it will destroy the original broken database.

**Usage:**

<div class="notranslate">

```
imunify360-agent checkdb
```

</div>  

The `checkdb` command includes the following options:

| Option | Description |
|--------|--------------|
| `--recreate-schema` | Recreates schemas for **linked databases**. Use this option if schema corruption or migration issues occur in attached (linked) DBs. It does **not** remove or recreate the main database. |
| `--no-recreate-schema` | Runs a standard consistency check and repair without recreating schemas. |
| `--json` | Returns output in **JSON** format. |
| `--verbose`, `-v` | Enables verbose mode for detailed output. |
| `-h`, `--help` | Shows help message and exits. |

**Example:**

The following command checks the database integrity:

<div class="notranslate">

```
imunify360-agent checkdb
```

</div>

## Check-domains

Allows to send domains list for a check to the Imunify360 central server. After domains checked, the results is available via command <span class="notranslate">`infected-domains`</span>.

::: tip Note
<span class="notranslate">`check-domains`</span> command may take a few minutes to complete.
:::

**Usage:**

<div class="notranslate">

```
imunify360-agent check-domains [--optional arguments]
```

</div>

**Example:**

The following command sends the domains list for a check to the Imunify360 central server:

<div class="notranslate">

```
imunify360-agent check-domains
OK
```

</div>


## Check modsec directives
	
Allows to check whether the global [ModSecurity directives](https://github.com/SpiderLabs/ModSecurity/wiki/Reference-Manual-%28v2.x%29#Configuration_Directives) have values recommended by Imunify360. 
	
**Usage:**
	
<div class="notranslate">

```
imunify360-agent check modsec directives [--optional arguments]
```

</div>

**Example:**

The following command checks whether the global ModSecurity directives have values recommended by Imunify360. 
	
<div class="notranslate">

```
imunify360-agent check modsec directives
WARNING: {'ignored': False, 'id': '1000', 'fix': 'Run `imunify360-agent fix modsec directives` command', 'title': "Wrong value for SecConnEngine ModSecurity directive. Expected: 'Off' Got: None", 'url': 'https://docs.imunify360.com/'}
WARNING: {'ignored': False, 'id': '1000', 'fix': 'Run `imunify360-agent fix modsec directives` command', 'title': "Wrong value for SecAuditEngine ModSecurity directive. Expected: 'RelevantOnly' Got: None", 'url': 'https://docs.imunify360.com/'}
WARNING: {'ignored': False, 'id': '1000', 'fix': 'Run `imunify360-agent fix modsec directives` command', 'title': "Wrong value for SecRuleEngine ModSecurity directive. Expected: 'On' Got: None", 'url': 'https://docs.imunify360.com/'}
```

</div>

## Clean

Clean the incident list.

**Usage:**

<div class="notranslate">

```
imunify360-agent clean [--optional arguments]
```

</div>

**Optional arguments:**

| | |
|-|-|
|<span class="notranslate">`--days`</span>|cleanups incidents from database, if there are more than specified days quantity<br>Example: <span class="notranslate">`--days 5`</span>.<br>this option will cause deletion of all incidents that are older than 5 days from today|
|<span class="notranslate">`--limit`</span>|leaves only limited number of the incidents in the database and deletes the others<br>Example: <span class="notranslate">`--limit 5000`</span>.<br>this option will leave only 5000 new incidents and delete the others|

**Example:**

The following command deletes all incidents that are older than 5 days from today and leave only 5000 new incidents. The output identifies the number of the incidents cleaned.

<div class="notranslate">

```
# imunify360-agent clean --days 5 --limit 5000
2521
```

</div>

## Completions

Prints a shell auto-completion script for <span class="notranslate">`imunify360-agent`</span> to stdout. Once installed, it enables tab-completion for all subcommands and flags.

Supported shells: <span class="notranslate">`bash`</span>, <span class="notranslate">`zsh`</span>, <span class="notranslate">`fish`</span>.

:::tip Note
The command runs locally and does not require the Imunify360 agent service to be running.
:::

**Usage:**

<div class="notranslate">

```
imunify360-agent completions <shell>
```

</div>

<span class="notranslate">`shell`</span> is a positional argument and can be:

| | |
|-|-|
|<span class="notranslate">`bash`</span>|Generate completion script for Bash|
|<span class="notranslate">`zsh`</span>|Generate completion script for Zsh|
|<span class="notranslate">`fish`</span>|Generate completion script for Fish|

**Installation examples:**

1. Install for <span class="notranslate">Bash</span> (system-wide):

<div class="notranslate">

```
imunify360-agent completions bash | sudo tee /etc/bash_completion.d/imunify360-agent > /dev/null
```

</div>

   Start a new shell session afterwards for completions to take effect.

2. Install for <span class="notranslate">Zsh</span> (per-user):

<div class="notranslate">

```
mkdir -p ~/.zsh/completions
imunify360-agent completions zsh > ~/.zsh/completions/_imunify360-agent
```

</div>

   Ensure <span class="notranslate">`~/.zsh/completions`</span> is on your <span class="notranslate">`fpath`</span> and <span class="notranslate">`compinit`</span> is loaded in your <span class="notranslate">`~/.zshrc`</span>.

3. Install for <span class="notranslate">Fish</span> (per-user):

<div class="notranslate">

```
imunify360-agent completions fish > ~/.config/fish/completions/imunify360-agent.fish
```

</div>

## Config

Allows to update and show configuration file via CLI.

**Usage:**

<div class="notranslate">

```
imunify360-agent config [command] [configuration options]
```

</div>

<span class="notranslate">`command`</span> can be:

| | |
|-|-|
|<span class="notranslate">`show`</span>|show configuration file|
|<span class="notranslate">`update`</span>|update configuration file|

You can find all configuration options [here](/config_file_description/) and instructions on how to apply configuration changes from CLI [here](/config_file_description/#how-to-apply-changes-from-cli).

**Example:**

Set <span class="notranslate">`MALWARE_SCAN_INTENSITY.cpu = 5`</span> configuration option from a command line:

<div class="notranslate">

```
imunify360-agent config update '{"MALWARE_SCAN_INTENSITY": {"cpu": 5}}'
```
</div>

The successful output should display the configuration file content.

### Per-user configuration

You can view and update configuration for a specific system user. Only the options allowed to end users are available (e.g., <span class="notranslate">MALWARE_SCAN_SCHEDULE</span>). Missing user options inherit values from the admin/global config.

<div class="notranslate">

```
# Show effective configuration for a user
imunify360-agent config show --user <username> --json

# Set per-user background malware scan schedule: weekly at 03:00 on Monday
imunify360-agent config update '{"MALWARE_SCAN_SCHEDULE": {"interval": "week", "hour": 3, "day_of_week": 1}}' --user <username>

# Disable scheduled background scans for a user
imunify360-agent config update '{"MALWARE_SCAN_SCHEDULE": {"interval": "none"}}' --user <username>
```

</div>

::: tip Note
Daily/Weekly schedules are available on <b>Imunify360</b> and <b>ImunifyAV+</b>. On <b>ImunifyAV</b>, only <span class="notranslate">none</span> and <span class="notranslate">month</span> intervals are available.
:::

## Doctor

Collecting information about Imunify360 state, generating the report and sending it to Imunify360 Support Team. This command can be used in case of any troubles or issues with Imunify360. This command will generate a key to be sent to Imunify360 Support Team. With that key Imunify360 Support Team can help with any problem as fast as possible.

**Usage:**

<div class="notranslate">

```
imunify360-agent doctor
Please, provide this key:
SSXX11xXXXxxxxXX.1a1bcd1e-222f-33g3-hi44-5551k5lmn555
to Imunify360 Support Team
```

</div>

## Eula

Allows to show and accept the end-user license agreement to automate installation.

**Usage:**

<div class="notranslate">

```
imunify360-agent eula [command]
```

</div>

<span class="notranslate">`command`</span> can be one of the following:

| | |
|-|-|
|<span class="notranslate">`accept`</span>|accept end-user license agreement|
|<span class="notranslate">`show`</span>|show end-user license agreement|

**Example:**

Show the end-user license agreement:

<div class="notranslate">

```
imunify360-agent eula show
```
</div>


## Features


Allows to enable or disable additional CloudLinux software included in Imunify360 for free. The following software is available:

* [KernelCare](https://www.kernelcare.com) – use `kernelcare` feature name
* <span class="notranslate">[HardenedPHP](https://www.cloudlinux.com/hardenedphp)</span> – use <span class="notranslate">`hardened-php`</span> feature name

:::tip Note
You cannot install arbitrary 3rd party components or anything besides the features listed above. Please, use legacy linux package installation process for that
:::

**Usage:**

<div class="notranslate">

```
imunify360-agent features [command] <feature name>
```

</div>

<span class="notranslate">`command`</span> is a positional arguments and can be :

| | |
|-|-|
|<span class="notranslate">`install`</span>|allows to enable software|
|<span class="notranslate">`remove`</span>|allows to disable software|
|<span class="notranslate">`status`</span>|allows to check the status of the software|
|<span class="notranslate">`list`</span>|allows to list all available software|

**Examples:**

1. The following command checks if KernelCare is installed:

<div class="notranslate">

   ```
   imunify360-agent features status kernelcare
   {'status': 'not_installed', 'message': 'KernelCare is not installed'}
   ```
</div>

2. The following command installs KernelCare:

<div class="notranslate">

   ```
   imunify360-agent features install kernelcare
   ```

</div>

3. The following command uninstalls KernelCare:

<div class="notranslate">

   ```
   imunify360-agent features remove kernelcare
   ```

</div>


## Feature-management

Allows to manage Imunify360 features available for users.

**Usage:**

<div class="notranslate">

```
imunify360-agent feature-management [command] [--optional argument]...
```

</div>

<span class="notranslate">`Command`</span> can be one of the following:

| | |
|-|-|
|<span class="notranslate">`defaults`</span>| show the default value for each feature that is applied for newly created user|
|<span class="notranslate">`disable`</span>| disable a feature for some or all users|
|<span class="notranslate">`enable`</span>| enable a feature for some or all users|
|<span class="notranslate">`get`</span>| obtains the status of all available features for a <span class="notranslate">`USER`</span>|
|<span class="notranslate">`list`</span>|list all available features|
|<span class="notranslate">`native`</span>|allows to enable/disable the <span class="notranslate">Native Features Management</span> using WHM/cPanel package extensions|
|<span class="notranslate">`show`</span>|allows to show enabled features|

<span class="notranslate">`Optional argument`</span> for the <span class="notranslate">`enable/disable`</span> commands can be one of the following:

| | |
|-|-|
|<span class="notranslate">`[--feature av]`</span>|enable/disable <span class="notranslate">Malware Cleanup</span>|
<span class="notranslate">`[--feature proactive]`</span>|enable/disable <span class="notranslate">Proactive Defense</span>|
|<span class="notranslate">`[--users [USERS [USERS ...]]]`</span>| specifies the list of users which will be affected, otherwise the default value will be changed|

The mandatory argument for the <span class="notranslate">`get`</span> command:

| | |
|-|-|
|<span class="notranslate">`[--user USER]`</span>| specifies a user name to obtain the status of features for|


The mandatory argument for the <span class="notranslate">`native`</span> command:

| | |
|-|-|
|<span class="notranslate">`disable`</span>|disable the <span class="notranslate">Native Features Management</span> using WHM/cPanel package extensions and return the original Imunify360 <span class="notranslate">Features Management</span> back|
|<span class="notranslate">`enable`</span>|enable the <span class="notranslate">Native Features Management</span> using WHM/cPanel package extensions|


**Example:**

1. The following command enables <span class="notranslate">Malware Cleanup</span> feature for the <span class="notranslate">`user1`</span>:

<div class="notranslate">

```
imunify360-agent feature-management enable --feature av --users user1
```

</div>

2. The following command disables the <span class="notranslate">Native Features Management</span>

<div class="notranslate">

```
imunify360-agent feature-management native disable
```

</div>

Once the command executed:

* The <span class="notranslate">Native Features Management</span> will be deactivated
* The Imunify360 <span class="notranslate">Package Extensions</span> will be removed from all packages
* The original Imunify360 <span class="notranslate">Features Management</span> will be activated


::: tip Note
Imunify360 will keep applying users <span class="notranslate">Features Management</span> settings stored in their data bases after switching to the original Imunify360 <span class="notranslate">Features Management</span>.
:::

::: warning Warning
<span class="notranslate">`feature-management enable/disable --feature av`</span> and <span class="notranslate">`feature-management enable/disable --feature proactive`</span> commands will start functioning.
:::

1. The following command enables the <span class="notranslate">Native Features Management</span>

<div class="notranslate">

```
imunify360-agent feature-management native enable
OK
```

</div>

Once the command executed, the following default Imunify360 <span class="notranslate">Package Extension</span> settings will be applied to all Packages:
* <span class="notranslate">Malware Scanner - View Reports Only</span>
* <span class="notranslate">Proactive Defense - Available</span>

Imunify360 <span class="notranslate">Package Extensions</span> will be auto-enabled for all packages disregarding the fact they have Imunify360 plugin enabled or not. 


All existing <span class="notranslate">Features Management</span> settings will be overridden with the Imunify360 <span class="notranslate">Package Extensions</span> ones for all users.

::: tip Note
<span class="notranslate">Features Management</span> tab will be hidden on the User Interface.
:::

::: warning Warning
<span class="notranslate">`feature-management enable/disable --feature av`</span> and <span class="notranslate">`feature-management enable/disable --feature proactive`</span> commands will stop functioning.
:::

## Fix modsec directives
	
Fixes the non-recommended values (sets them to ones recommended by Imunify360)
	
**Usage:**
	
<div class="notranslate">

```
imunify360-agent fix modsec directives [--optional arguments]
```
	
</div>

**Example:**
	
The following command sets the ModSecurity directives values to ones recommended by Imunify360:

<div class="notranslate">

```
imunify360-agent fix modsec directives
OK
```
	
</div>

If the execution was unsuccessful, the actual error message will be displayed if there are any issues with that.

## Get


The command returns the lists of incidents.

**Usage:**

<div class="notranslate">

```
imunify360-agent get [--required argument] [--optional argument]...
```

</div>

Option can be one or few of the optional arguments listed above and one more.

| | |
|-|-|
|<span class="notranslate">`--order-by [ORDER_BY [ORDER_BY ...]]`</span>|Sorting order.|
|<span class="notranslate">`--limit`</span>|Limits the output with specified number of IPs.<br>Must be a number greater than zero. By default, equals 50.|
|<span class="notranslate">`--by-country-code [country_code]`</span>|Filters output by country code.<br>Requires valid country code as argument.<br>Find valid country codes<br>in [CIDR notation](https://www.iso.org/obp/ui/#search/code/) in column ISO ALPHA-2 CODE.|
|<span class="notranslate">`--period [period]`</span>|Timeframe.<br>Allows to specify the amount of time starting from the current day.<br>Should be greater than (or equal to) 1 minute.<br>Can be specified in format:<ul><li><span class="notranslate">`<int>m`</span> – minutes, example <span class="notranslate">` --period 30m`</span></li><li><span class="notranslate">`<int>h`</span> – hours, example <span class="notranslate">`--period 4h`</span></li><li><span class="notranslate">`<int>d`</span> – days, example <span class="notranslate">`--period 7d`</span></li><li><span class="notranslate">`today`</span> – for today, example <span class="notranslate">`--period today`</span></li><li><span class="notranslate">`yesterday`</span> – for yesterday, example <span class="notranslate">`--period yesterday`</span></li></ul>For example, <span class="notranslate">` --period 5d`</span> will return a list of incidents for 5 days. |
|<span class="notranslate">`--since [timestamp]`</span>|allows to set start time to filter the list of incidents by period|
|<span class="notranslate">`--to [timestamp]`</span>|allows to set finish time to filter the list of incidents by period|
|<span class="notranslate">`--severity`</span>|allows to set severity to filter the list of incidents|
|<span class="notranslate">`--offset OFFSET`</span>|offset for pagination. By default, equals 0|
|<span class="notranslate">`--by-abuser-ip [BY_ABUSER_IP]`</span>| selection based on abuser IP address|
|<span class="notranslate">`--json`</span>| return data in JSON format |
|<span class="notranslate">`--search`</span>|string to search incidents by|
|<span class="notranslate">`--by-list`</span>|Can be:<br><ul><li>any</li><li>gray (Gray List)</li><li>white (White List)</li><li>black (Black List)</li></ul>Filters output based on the list type.<br>Example: <span class="notranslate">`--by-list black`</span>.|

_Example:_

The following command shows the incidents (in JSON format) for recent one hour, filtered by country code UA and filtered by Black List IPs:

<div class="notranslate">

```
imunify360-agent get --period 1h --by-country-code UA --by-list black --json
```

</div>

This one will show the incidents with the severity level 5 of triggered rules, e.g.:

<div class="notranslate">

```
# imunify360-agent get --period 20d --severity 5

TIMESTAMP   ABUSER        COUNTRY  TIMES    NAME                         SEVERITY
1600162404  11.22.33.44    CN        1      SSHD authentication failed.  5       
1600154599  11.22.33.44    CN        1      SSHD authentication failed.  5       
1600138163  11.22.33.44    CN        1      Process exiting (killed).    5 
```

</div>

To get more detailed output to check the plugin or the rule ID these incidents belong to, use the ```--json``` argument.


## Hooks <Badge text="Deprecated" type="warning"/>


:::danger Warning
You can use a new notification system via [CLI](/command_line_interface/#notifications-config) and [UI](/features/#notifications).
:::

You can find more about hooks [here](/features/#hooks).

This command allows managing hooks.

**Usage:**

<div class="notranslate">

```
imunify360-agent hook [command] --event [event_name|all] [--path </path/to/hook_script>]
```

</div>

<span class="notranslate">`command`</span> can be one of the following:

| | |
|-|-|
|<span class="notranslate">`add`</span>|register a new event handler|
|<span class="notranslate">`delete`</span>|unregister existing event handler|
|<span class="notranslate">`list`</span>|show existing event handlers|
|<span class="notranslate">`add-native`</span>|register a new native event handler|

| | |
|----------|-|
|<span class="notranslate"><code>--event [event_name\|all]</code></span>|defines a particular event that invokes<br>a registered handler as opposed to all keyword|
|<span class="notranslate">`--path </path/to/hook_script>`</span>|shall contain a valid path to a handler of the event,<br>it shall be any executable or Python Native event handlers<br>that agent will run upon a registered event|

**Example:**

The following command shows existing event handlers. If you have any hooks configured, the output will include something similar to this:

<div class="notranslate">

```
imunify360-agent hook list --event all
Event: malware-detected, Path: /root/directory/im360mwscannereventhooks/get_user.py
```
</div>


## Import

This command allows to import <span class="notranslate">Black List</span> and <span class="notranslate">White List</span> from the other 3rd party IDS (only CSF supported at the moment) to Imunify360 database.
Note. If CSF is enabled, then it is not necessary to run the command because Imunify360 is integrated with CSF.

**Usage:**

<div class="notranslate">

```
imunify360-agent import {blocked-ports, wblist} ...
```

</div>

**Positional arguments:**

| | |
|-|-|
|<span class="notranslate">`blocked-ports`</span>|Import blocked-ports from other IDS|
|<span class="notranslate">`wblist`</span>|Import <span class="notranslate">White/Black List</span> from other IDS|

**Example:**

The following command will import <span class="notranslate">Black List</span> and <span class="notranslate">White List</span> from the 3rd party IDS:

<div class="notranslate">

```
imunify360-agent import wblist
```

</div>

## Infected-domains

Allows to retrieve infected domains list.

**Usage:**

<div class="notranslate">

```
imunify360-agent infected-domains [--optional arguments]
```

</div>

**Optional arguments:**

| | |
|-|-|
|<span class="notranslate">`--limit`</span>|Limits the output with the specified number of domains.<br>Must be a number greater than zero. By default, equals 100.|
|<span class="notranslate">`--offset`</span>|Offset for pagination. By default, equals 0.|

**Example:**

The following command displays the results of the <span class="notranslate">`check-domains`</span> command. In case there are no infected domains located on the server, you will see no output. If there are any, you will get the following output:

<div class="notranslate">

```
imunify360-agent infected-domains
'domain1.com'
'domain2.com'
```

</div>

## IP-List

This CLI tool allows you to view or manage actual IPs within the local firewall lists. 

**Usage:** 

```
imunify360-agent ip-list local [command] <value> [--option] 
```

`command` is a positional argument and can be: 

| | |
|-|-|
|<span class="notranslate">`add`</span>|Add item(-s) from local ip-list|
|<span class="notranslate">`delete`</span>|Remove item(-s) from local ip-list|
|<span class="notranslate">`list`</span>|List item(-s) in local ip-list| 

`option`: 

| | |
|-|-|
|<span class="notranslate">`-h`, `--help`</span>|Show this help message and exit| 

`value` is an item to manipulate with. It must be a valid IP address.

### List 

**Usage:** 

```
imunify360-agent ip-list local list [--options] <value>
```

`options`: 

| | |
|-|-|
|<span class="notranslate">`--by-ip BY_IP`</span>|Filters output by abuser's IP or by subnet in CIDR notation.|
|<span class="notranslate">`--purpose [PURPOSE ...]`</span>|IP List purpose can be:<br> `white` - do not block these IPs. <br>`drop` - deny access on the network level (DROP packets via iptables, and respond with 403 on web ports even when the request comes through a proxy). <br> `captcha` - deny access on the network level for all non-web ports, show a Splash Screen challenge page on web ports. <br> `splashscreen` - check the visitor's browser before allowing access to websites.|
|<span class="notranslate">`-by-country-code BY_COUNTRY_CODE`</span>|Filters output by country code. Requires valid country code as argument. Find [valid country codes here](https://www.iso.org/obp/ui/#search/code/) in column ISO ALPHA-2 CODE.| 
|<span class="notranslate">`--by-comment BY_COMMENT`</span>|Filters output by comment| 
|<span class="notranslate">`--limit LIMIT`</span>|Limits the output with specified number of incidents| 
|<span class="notranslate">`--offset OFFSET`</span>|Offset for pagination| 
|<span class="notranslate">`--order-by [ORDER_BY ...]`</span>|List of fields to sort the results by. Each field must be followed by "+" for descending order or "-" for ascending order (e.g., --order-by ip+ or --order-by purpose-)| 
|<span class="notranslate">`--by-type {ip,country}`</span>|Filters output by item tipe [country\|ip]| 
|<span class="notranslate">`--json`</span>|Returns data in JSON format|  

:::tip
Note that by default `list` command outputs only first 100 items in the list as if it was run as `imunify360-agent ip-list local list --limit 100`.
::: 

### Blacklist 

This command allows you to view or edit actual IPs in the Black List.

**Usage:** 

```
imunify360-agent ip-list local [command] --purpose drop <value> [--options]
```

`command` is a positional argument and can be: 

| | |
|-|-|
|<span class="notranslate">`add`</span>|Add item(-s) from local ip-list|
|<span class="notranslate">`delete`</span>|Remove item(-s) from local ip-list|
|<span class="notranslate">`list`</span>|List item(-s) in local ip-list|  

`options` is a second positional argument and can be: 

| | |
|-|-|
|<span class="notranslate">`--purpose {white,drop,captcha}`</span>|IP List purpose can be `white` - do not block these IPs.<br>`drop` - deny access on the network level (DROP packets via iptables, and respond with 403 on web ports even when the request comes through a proxy).<br>`captcha` - deny access on the network level for all non-web ports, show a Splash Screen challenge page on web ports.<br> `splashscreen` - check the visitor's browser before allowing access to websites.|
|<span class="notranslate">`--expiration EXPIRATION`</span>|Allows specifying expiration time for the listed IP (in seconds since epoch)|
|<span class="notranslate">`-comment COMMENT`</span>|Allows to add comment to the item| 
|<span class="notranslate">`--scope {local,group}`</span>|Allows to set the scope to Global/Local. Accepts two values local (a default value, means "add IP on this server only") and group (means "add IP for the whole group in which this server is").| 
|<span class="notranslate">`--json`</span>|Returns data in JSON format|   

**Examples:**

* The following command lists IP addresses added to the Black List:
```
imunify360-agent ip-list local list --purpose drop 
```

* The following command adds IP 1.2.3.4 to the Black List with a comment “one bad IP”:
```
imunify360-agent ip-list local add --purpose drop 1.2.3.4 --comment "one bad IP"
OK
```

* To check whether specific IP address is in the list, you can run the following command (where 12.34.56.78 is that specific IP address):
```
imunify360-agent ip-list local list --by-ip 12.34.56.78
```

* The following command returns a list of IPs in the Black List which are from Bolivia ([visit here](https://countrycode.org/) for other country codes):
```
imunify360-agent ip-list local list --by-country-code BO
```

* The following command adds an IP 1.2.3.4 to the Black List and sets the scope to group:
```
imunify360-agent ip-list local add --purpose drop 1.2.3.4 --scope group
OK
```

* To blacklist multiple IP addresses, put them into a file and add to the black list as follows:
```
cat list.txt | xargs -n 1 imunify360-agent ip-list local add --purpose drop
```

The alternative would be using the [external white/black list feature](/features/#external-black-whitelist-management).

* For the following example, the old blacklist command syntax is used. This command adds Bolivia to the Black List (available commands `blacklist country add`/`delete`/`edit`/`list`):
```
imunify360-agent blacklist country add BO
OK 
```

:::tip Note 
If an IP address has been added to the blacklist on a group of servers, it is enough to remove it from the blacklist on one of the servers, and it will be removed from the blacklist on all servers in the group.
:::

:::warning Warning
For now, ipset supports only IPv6/64 networks. In most cases, it is enough to specify the mask `/64`. An example of a proper IPv6 address with the subnet mask: `2001:db8:abcd:0012::0/64`. 
:::

### Graylist

This command allows to view or edit IP Gray List.

**Usage:**

```
imunify360-agent ip-list local [command] --purpose captcha <value> [--options]
```

`command` is a positional argument and can be:

| | |
|-|-| 
|<span class="notranslate">`add`</span>|Add item(-s) to local ip-list|
|<span class="notranslate">`delete`</span>|Remove item(-s) from local ip-list|
|<span class="notranslate">`list`</span>|List item(-s) in local ip-list|   

`options` is a second positional argument and can be: 

| | |
|-|-|
|<span class="notranslate">`--purpose {white,drop,captcha}`</span>|IP List purpose can be `white` - do not block these IPs.<br>`drop` - deny access on the network level (DROP packets via iptables, and respond with 403 on web ports even when the request comes through a proxy).<br>`captcha` - deny access on the network level for all non-web ports, show a Splash Screen challenge page on web ports.<br> `splashscreen` - check the visitor's browser before allowing access to websites.|
|<span class="notranslate">`--expiration EXPIRATION`</span>|Allows specifying expiration time for the listed IP (in seconds since epoch)|
|<span class="notranslate">`-comment COMMENT`</span>|Allows to add comment to the item| 
|<span class="notranslate">`--scope {local,group}`</span>|Allows to set the scope to Global/Local. Accepts two values local (a default value, means "add IP on this server only") and group (means "add IP for the whole group in which this server is").| 
|<span class="notranslate">`--json`</span>|Returns data in JSON format|   

Note that by default `list` command outputs only first 100 items in the list as if it was run as 
```
imunify360-agent ip-list local list --purpose captcha --limit 100
```
or
```
imunify360-agent ip-list local list --purpose splashscreen –limit 100
```

**Example**:

* To check whether specific IP address is in the list, you can run the following command:
```
imunify360-agent ip-list local list --purpose captcha --by-ip 12.34.56.78
```

* The following command will remove IP `1.2.3.4` from the Gray List:
```
imunify360-agent ip-list local delete --purpose captcha 12.34.56.78
```

### Whitelist 

This command allows to view or edit actual IPs and domains in the White List.

**Usage:**

```
imunify360-agent ip-list local [command] --purpose white <value> [--options]
```

`command` is a positional argument and can be:

| | |
|-|-|
|<span class="notranslate">`add`</span>|Add item(-s) from local ip-list|
|<span class="notranslate">`delete`</span>|Remove item(-s) from local ip-list|
|<span class="notranslate">`list`</span>|List item(-s) in local ip-list| 

`options` is a second positional argument and can be: 

| | |
|-|-|
|<span class="notranslate">`--purpose {white,drop,captcha}`</span>|IP List purpose can be `white` - do not block these IPs.<br>`drop` - deny access on the network level (DROP packets via iptables, and respond with 403 on web ports even when the request comes through a proxy).<br>`captcha` - deny access on the network level for all non-web ports, show a Splash Screen challenge page on web ports.<br> `splashscreen` - check the visitor's browser before allowing access to websites.|
|<span class="notranslate">`--expiration EXPIRATION`</span>|Allows specifying expiration time for the listed IP (in seconds since epoch)|
|<span class="notranslate">`-comment COMMENT`</span>|Allows to add comment to the item| 
|<span class="notranslate">`--scope {local,group}`</span>|Allows to set the scope to Global/Local. Accepts two values local (a default value, means "add IP on this server only") and group (means "add IP for the whole group in which this server is").| 
|<span class="notranslate">`--full-access`</span>|Only for the `add` command. Allows to grant full access to the IP or subnet ignoring the rules in Blocked ports.| 
|<span class="notranslate">`--no-full-access`</span>|Only for the `add` command. Allows to remove full access of the IP or subnet.| 
|<span class="notranslate">`--json`</span>|Returns data in JSON format|  

**Examples:**

* The following commands adds IP 1.2.3.4 to the White List with a comment “one good ip”:
```
imunify360-agent ip-list local add --purpose white 11.22.33.44 --comment "one good IP"
OK
```

* To check whether specific IP address is in the list, you can run the following command (where 11.22.33.44 is that specific IP address):

```
imunify360-agent ip-list local list --purpose white --by-ip 11.22.33.44
AUTO_WHITELISTED  COMMENT       COUNTRY  CTIME       DEEP  EXPIRATION  FULL_ACCESS  IMPORTED_FROM  IP           MANUAL  NETMASK     NETWORK_ADDRESS  PURPOSE  SCOPE  VERSION
False             one good IP  US       1715940270  None  0           None         None           11.22.33.44  True    4294967295  185999660        white    local  4
```

* The following command returns a list of IPs in the White List which are from United States:
```
imunify360-agent ip-list local list --by-country-code US
```

* The following command adds an IP 1.2.3.4 to the White List and sets the scope to group:
```
imunify360-agent ip-list local add --purpose white 1.2.3.4 --scope group
OK
```

* To whitelist multiple IP addresses, put them into a file and add to the white list as follows:

```
cat list.txt | xargs -n 1 imunify360-agent ip-list local add --purpose white
```

The alternative would be using the [external white/black list feature](https://docs.imunify360.com/features/#external-black-whitelist-management).

* For the following example, the old whitelist command syntax is used:
   * The following command adds Bolivia to the White List (available commands `whitelist country add`/`delete`/`edit`/`list`):
```
imunify360-agent whitelist country add BO
OK
```

   * The following command adds domain with a name example.com to the White List (available commands: `add`/`delete`/`list`/`reset-to`):

```
imunify360-agent whitelist domain add example.com
OK
```

**Wildcard Domain Support:**

Use wildcards to efficiently whitelist all subdomains, with the option to also include the main domain itself.

1. Whitelisting all subdomains (but not the parent domain itself):

   To whitelist all subdomains like `foo.example.com` or `bar.example.com` (e.g., anything before `.example.com`), but not `example.com` itself, use the *. prefix:
```
imunify360-agent whitelist domain add "*.example.com"
OK
```
2. Whitelisting a domain and all its subdomains:
   
   To whitelist both the main domain (e.g., `example.com`) **AND** all its potential subdomains (e.g., `foo.example.com`, `blog.example.com`), use the . prefix:
```
imunify360-agent whitelist domain add .example.com
OK
```
This is a convenient shorthand and is equivalent to adding `example.com` and `*.example.com` separately.

3. Whitelisting all domains on the server (Global Whitelist):

   To whitelist every domain and subdomain hosted on the server, use a single asterisk wildcard (`"*"`).
```
imunify360-agent whitelist domain add "*"
OK
```

## Login

Allows to get a token which can be used for authentication in stand-alone Imunify UI.

**Usage**:

<div class="notranslate">

```
imunify360-agent login [command] [--optional arguments]
```

</div>

<span class="notranslate">`command`</span> can be one of the following:

| | |
|-|-|
|<span class="notranslate">`get`</span>|returns a token for USERNAME (must be executed by root)|
|<span class="notranslate">`pam`</span>|uses PAM to check the provided credential and returns a token for USERNAME if PASSWORD is correct|

Optional arguments for <span class="notranslate">`get`</span>:

| |
|-|
|<span class="notranslate">`--username USERNAME`</span>|

Optional arguments for <span class="notranslate">`pam`</span>:

| |
|-|
|<span class="notranslate">`--username USERNAME`</span>|
|<span class="notranslate">`--password PASSWORD`</span>|

**Example**:

1. You can use the <span class="notranslate">`login get`</span> command to implement your own authorization mechanism for stand-alone Imunify.
For example, you can generate tokens for users which are already authorized in your system/panel, and redirect to stand-alone Imunify UI with <span class="notranslate">`https://example.com/#/login?token=<TOKEN>` or `https://example.com/#?token=<TOKEN>`</span> in URL. (You can also set it in localStorage: <span class="notranslate">`localStorage.setItem('I360_AUTH_TOKEN', '<TOKEN>');`</span>). The output will display similar to the following:

<div class="notranslate">

```
imunify360-agent login get --username my-user1
eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJleHAiOjE2MDAyNDQwMTAuMDk5MzE5LCJ1c2VyX3R5cGUiOiJjbGllbnQiLCJ1c2VybmFtZSI6ImNsdGVzdCJ9.V_Q03hYw4dNLX5cewEb_h46hOw96KWBWP0E0ChbP3dA
```

</div>

2. This command is used internally by stand-alone Imunify UI as the default authorization method.

<div class="notranslate">

```
imunify360-agent login pam --username my-user1 --password ********
```

</div>

## Malware

Allows to manage malware options.

**Usage**:

<div class="notranslate">

```
imunify360-agent malware [command] [--optional arguments]
```

</div>

Available commands:

| | |
|-|-|
|<span class="notranslate">`ignore`</span>|malware Ignore List operations|
|<span class="notranslate">`malicious`</span>|malware Malicious List operations|
|<span class="notranslate">`on-demand`</span>|on-demand Scanner operations|
|<span class="notranslate">`suspicious`</span>|malware Suspicious List operations|
|<span class="notranslate">`cleanup status`</span>|show the status of the cleanup process|
|<span class="notranslate">`history list`</span>|lists the complete history of all malware-related incidents/actions (optional arguments available)|
|<span class="notranslate">`rebuild patterns`</span>|allows to save changes after editing watched and excluded patterns for Malware Scanner. See details [here](/faq_and_known_issues/#_21-how-to-edit-watched-and-excluded-patterns-for-malware-scanner).|
|<span class="notranslate">`user`</span>|allows to perform Malware Scanner operations for a user|
 
Optional arguments:

| | |
|-|-|
|<span class="notranslate">`--limit LIMIT`</span>|Limits the output with the specified number of domains.<br>Must be a number greater than zero. By default, equals 100.|
|<span class="notranslate">`--offset OFFSET`</span>|Offset for pagination. By default, equals 0.|
|<span class="notranslate">`--since SINCE`</span>|Start date.|
|<span class="notranslate">`--to TO`</span>|End date.|
|<span class="notranslate">`--user USER`</span>|Returns results for a chosen user.|
|<span class="notranslate">`--order-by [ORDER_BY [ORDER_BY ...]]`</span>|Sorting order.|
|<span class="notranslate">`--by-status [BY_STATUS [BY_STATUS ...]]`</span>|Return items with selected status.|
|<span class="notranslate">`--by-scan-id BY_SCAN_ID`</span>|Return items with selected ID.|
|<span class="notranslate">`--items ITEMS`</span>|Return selected items.|
|<span class="notranslate">`--search SEARCH`</span>|Search query.| 


<span class="notranslate">`action`</span> is the second positional argument for <span class="notranslate">`ignore`</span> and can be one of the following:

| | |
|-|-|
|<span class="notranslate">`add`</span>|add file PATHS to the <span class="notranslate">Ignore List</span>|
|<span class="notranslate">`delete`</span>|delete file PATHS from the <span class="notranslate">Ignore List</span>|
|<span class="notranslate">`list`</span>|shows <span class="notranslate">Ignore List</span> entries (optional arguments apply)|

where PATHS are the absolute paths to files or folders divided by a whitespace.

<span class="notranslate">`command2`</span> is the second positional argument for the <span class="notranslate">`malicious`</span> command and can be one of the following:

| | |
|-|-|
|<span class="notranslate">`cleanup`</span>|clean up infected ITEMS for a USER|
|<span class="notranslate">`cleanup-all`</span>|clean up all files that have been detected as infected for all users|
|<span class="notranslate">`restore-original`</span>|restore the original (malicious/infected) file to its original location|
|<span class="notranslate">`diff`</span>|get difference between infected and cleaned file|
|<span class="notranslate">`list`</span>|list malicious/infected files|
|<span class="notranslate">`move-to-ignore`</span>|move a <span class="notranslate">Malicious List</span> entry to the (malware) <span class="notranslate">Ignore List</span>|
|<span class="notranslate">`remove-from-list`</span>|remove malicious/infected files from the <span class="notranslate">Malicious List</span>|
|<span class="notranslate">`restore-from-backup`</span>|restore a clean version of infected file from backup|
|<span class="notranslate">`restore-from-quarantine`</span>|<b>deprecated in ver. 5.9.</b> Restore a quarantined file. The file will be automatically re-scanned|


The optional arguments for <span class="notranslate">`malicious diff`</span> are:

| | |
|-|-|
|<span class="notranslate">`--id ID`</span>|specific file by ID. IDs be obtained via `malware malicious list`|
|<span class="notranslate">`--user USER`</span>|admins can filter results by user. Users can only see their own files|
|<span class="notranslate">`--json`</span>|return data in JSON format. |
|<span class="notranslate">`--verbose, -v`</span>||


<span class="notranslate">`action`</span> is the second positional argument for <span class="notranslate">`on-demand`</span> and can be one of the following:

| | |
|-|-|
|<span class="notranslate">`list`</span>|list all on-demand scans performed|
|<span class="notranslate">`start --path PATH`</span>|deprecated, use <span class="notranslate">`queue put`</span> instead; starts an on-demand scan for a specified PATH|
|<span class="notranslate">`status`</span>|show the on-demand malware scanner status|
|<span class="notranslate">`stop`</span>|stop on-demand malware scanner process|
|<span class="notranslate">`queue put`</span>|put file PATHS to the queue for on-demand scan|
|<span class="notranslate">`queue remove`</span>|remove scans from the queue for on-demand scan|

The optional arguments for <span class="notranslate">`on-demand queue put`</span> (and the deprecated <span class="notranslate">`on-demand start`</span>, which has no <span class="notranslate">`--prioritize`</span>) are:

| |
|-|
|<span class="notranslate">`--ignore-mask IGNORE_MASK`</span>|
|<span class="notranslate">`--follow-symlinks`</span>|
|<span class="notranslate">`--no-follow-symlinks`</span>|
|<span class="notranslate">`--file-mask FILE_MASK`</span>|
|<span class="notranslate">`--intensity-cpu {1 to 7}`</span> 1 means the lowest intensity, 7 means the highest intensity|
|<span class="notranslate">`--intensity-io {1 to 7}`</span> 1 means the lowest intensity, 7 means the highest intensity| 
|<span class="notranslate">`--prioritize`</span>|Initiate a new on-demand scan immediately, despite other scans queued.|

<span class="notranslate">`action`</span> is the second positional argument for <span class="notranslate">`suspicious`</span> and can be one of:

| | |
|-|-|
|<span class="notranslate">`list`</span>|obtain the list of <span class="notranslate">Suspicious List</span> entries|
|<span class="notranslate">`move-to-ignore`</span>|move a <span class="notranslate">Suspicious List</span> entry to the (malware) <span class="notranslate">Ignore List</span>|


<span class="notranslate">`action`</span> is the second positional argument for <span class="notranslate">`user`</span> and can be one of the following:

| | |
|-|-|
|<span class="notranslate">`cleanup USER`</span>|clean all infected files for a user|
|<span class="notranslate">`restore-original USER`</span>|restore all original files for a user|
|<span class="notranslate">`list`</span>|list all users and their current infection status|
|<span class="notranslate">`scan`</span>|scan all users|


**Examples**

1. The following command queues an on-demand scan of the path specified after <span class="notranslate">`queue put`</span>:

<div class="notranslate">

```
imunify360-agent malware on-demand queue put /home/<username>/public_html/
```
</div>

2. The following command shows the example of the <span class="notranslate">`ignore-mask`</span> usage when you have to scan all `d*` folders except for the <span class="notranslate">`dixon77w.com`</span> and <span class="notranslate">`dunnrrr.com`</span>:

<div class="notranslate">

```
imunify360-agent malware on-demand queue put '/var/www/vhosts/d*' --ignore-mask='/var/www/vhosts/dixon77w.com/*,/var/www/vhosts/dunnrrr.com/*'
```
</div>

3. The following command adds on-demand scans for the selected path(s) to the scan queue

<div class="notranslate">

```
imunify360-agent malware on-demand queue put "/home/user1/some folder" "/home/user2" --file-mask="*.php"
```
</div>

4. The following command removes the selected scans from the scan queue

<div class="notranslate">

```
imunify360-agent malware on-demand list	# get scan_ids for the selected scans from the malicious list
imunify360-agent malware on-demand queue remove 84f043211dc045ae8e6d641f3b9fdb0a 8c4ee39d4d8f43e296e893940c8e791a
```
</div>

5. The following command stops the on-demand Malware Scanner process

<div class="notranslate">

```
imunify360-agent malware on-demand stop
```
</div>

6. The following command stops the on-demand Malware Scanner process and clears the scan queue

<div class="notranslate">

```
imunify360-agent malware on-demand stop --all
```
</div>

7. The following command shows how to get an extended list of malicious files for a particular user. By default, a limit value equals to 50

<div class="notranslate">

```
imunify360-agent malware malicious list --user cltest --limit 500
```
</div>

The list of the infected files found will be looking in the following way:

<div class="notranslate">

```

CLEANED_AT  CREATED     EXTRA_DATA  FILE  HASH  ID  MALICIOUS  SCAN_ID  SCAN_TYPE  SIZE  STATUS  TYPE  USERNAME
None        1599955297  {}          /home/cltest/public_html/test/TsMeJD.php        275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f  1627  True       1996cd86e6b14b12a1c165e79e3540d9  background  68    found   SMW-SA-05057-eicar.tst-4  cltest   
None        1599955297  {}          /home/cltest/public_html/test/TZlfnU.php        275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f  1628  True       1996cd86e6b14b12a1c165e79e3540d9  background  68    found   SMW-SA-05057-eicar.tst-4  cltest   
None        1599955297  {}          /home/cltest/public_html/test/Ke7V8n.php        275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f  1629  True       1996cd86e6b14b12a1c165e79e3540d9  background  68    found   SMW-SA-05057-eicar.tst-4  cltest   
None        1599955297  {}          /home/cltest/public_html/yoUq0L.php             275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f  1630  True       1996cd86e6b14b12a1c165e79e3540d9  background  68    found   SMW-SA-05057-eicar.tst-4  cltest   
None        1599955297  {}          /home/cltest/public_html/test/PKiuhY.php        275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f  1631  True       1996cd86e6b14b12a1c165e79e3540d9  background  68    found   SMW-SA-05057-eicar.tst-4  cltest   
None        1599955297  {}          /home/cltest/public_html/public_html/Zqrsvh.php  275a021bbfb6489e54d471899f7db9d1663fc695

```
</div>

8. The following command adds the specified path to the Ignore List

<div class="notranslate">

```
imunify360-agent malware ignore add /home/user1/public_html/ "/home/some user/public_html/index.php"
```
</div>

9. The following command saves changes after editing watched and excluded patterns for Malware Scanner.

<div class="notranslate">

```
imunify360-agent malware rebuild patterns
```
</div>

10. The following command lists all users and their current infection status

<div class="notranslate">

```
imunify360-agent malware user list
```
</div>

The successful initiation/stopping of a scanning process or adding of ignore directories/files should give you ```OK``` in the output.

## Notifications config

Allows administrators to do the following:

* configure email addresses to submit reports on events execution
* execute custom scripts on events execution

The settings are stored in <span class="notranslate">_/etc/sysconfig/imunify360/hooks.yaml_</span>.
**Every event is disabled by default**, and on every panel except Plesk the file does not exist
until something is configured, so an absent file is the normal state of a fresh installation. On
Plesk the agent creates the file and enables a <span class="notranslate">SCRIPT</span> target on
<span class="notranslate">CUSTOM_SCAN_MALWARE_FOUND</span>,
<span class="notranslate">USER_SCAN_MALWARE_FOUND</span> and
<span class="notranslate">REALTIME_MALWARE_FOUND</span> for the Imunify extension's
<span class="notranslate">_send-notifications_</span> script — see
[Plesk: managing delivery with Plesk Notifications](/features/panel_notifications/#plesk-managing-delivery-with-plesk-notifications).
The same settings are available in
the UI — see [Notifications](/features/#notifications) for what each event means, when it fires
and how the messages are delivered.

::::tip Note
These are *event* notifications, sent by the server itself. They are not the same thing as the
security digests that the hosting panel delivers — those are configured separately, see
[Panel notifications (iContact)](/features/panel_notifications/).
::::

**Usage:**

<div class="notranslate">

```
imunify360-agent notifications-config [command] [configuration options]
```

</div>

<span class="notranslate">`command`</span> can be:

| | |
|-|-|
|<span class="notranslate">`show`</span>|returns the full config as a JSON|
|<span class="notranslate">`update`</span>|updates the config (partial update is supported) and returns the full updated config as a JSON|

We advise administrators to use the <span class="notranslate">`notifications-config show`</span> to get the full config, pick what they want to edit, and feed it to the <span class="notranslate">`notifications-config update`</span>.

The general structure of the <span class="notranslate">`imunify360-agent notifications-config show`</span> command output:

<div class="notranslate">

```
{
   "rules": {
      "SCRIPT_BLOCKED": {
         "SCRIPT": {
            "scripts": [], 
            "period": 1,
            "enabled": False
         }, 
         "ADMIN": {
            "period": 1,
            "admin_emails": [],
            "enabled": False
         }
      },
      "USER_SCAN_FINISHED": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         }
      },
      "USER_SCAN_MALWARE_FOUND": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         },
         "ADMIN": {
         "admin_emails": [],
         "enabled": False
         }
      },
      "USER_SCAN_STARTED": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         }
      },
      "CUSTOM_SCAN_STARTED": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         }
      },
      "REALTIME_MALWARE_FOUND": {
         "SCRIPT": {
            "scripts": [], 
            "period": 1,
            "enabled": False
         },
         "ADMIN": {
            "period": 1,
            "admin_emails": [],
            "enabled": False
         }
      },
      "CUSTOM_SCAN_FINISHED": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         }
      },
      "CUSTOM_SCAN_MALWARE_FOUND": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         },
         "ADMIN": {
            "admin_emails": [],
            "enabled": False
         }
      }
   },
   "admin": {
      "notify_from_email": None,
      "default_emails": []
   }
}
```

</div>

Let's review all the options.

Rules:

* <span class="notranslate">SCRIPT_BLOCKED</span> – occurs when the Proactive Defense has blocked malicious script.
* <span class="notranslate">USER_SCAN_FINISHED</span> – occurs immediately after the user scanning has finished, regardless the malware has found or not.
* <span class="notranslate">USER_SCAN_MALWARE_FOUND</span> – occurs when the malware scanning process of a user account has finished and malware found.
* <span class="notranslate">USER_SCAN_STARTED</span> – occurs immediately after the user scanning has started.
* <span class="notranslate">CUSTOM_SCAN_STARTED</span> – occurs immediately after on-demand (manual) scanning has started.
* <span class="notranslate">REALTIME_MALWARE_FOUND</span> – occurs when malware is detected during the real-time scanning.
* <span class="notranslate">CUSTOM_SCAN_FINISHED</span> – occurs immediately after on-demand (manual) scanning has finished, regardless the malware has found or not.
* <span class="notranslate">CUSTOM_SCAN_MALWARE_FOUND</span> – occurs when the on-demand scanning process has finished and malware found.


::::tip Note
The event name says which *scan type* produced the event, not who started the scan. A scheduled
background scan (<span class="notranslate">`MALWARE_SCAN_SCHEDULE`</span>) reports itself as a
**user scan**, so it triggers <span class="notranslate">`USER_SCAN_*`</span>, while
<span class="notranslate">`CUSTOM_SCAN_*`</span> covers on-demand scans started from the admin UI or
with <span class="notranslate">`malware scan`</span>. See
[Which scan produces which event](/features/#which-scan-produces-which-event).
::::

Admin:

* <span class="notranslate">default_emails</span> – specify the default list of emails used for all enabled admin email notifications. Only plain addresses are accepted here; the keyword <span class="notranslate">`default`</span> is not.
* <span class="notranslate">notify_from_email</span> – specify a sender of all emails sent by the Hooks.
* <span class="notranslate">locale</span> – the language of the admin emails, for example <span class="notranslate">`en`</span> or <span class="notranslate">`ru`</span>. When it is not set, the template default is used. A locale is available only if the corresponding file exists in the template directory of the event (see [Adding custom email template](/command_line_interface/#adding-custom-email-template)).

Let's review all options for a specific event on the <span class="notranslate">REALTIME_MALWARE_FOUND</span> example:

<div class="notranslate">

```
   "REALTIME_MALWARE_FOUND": {
      "SCRIPT": {
         "scripts": [], 
         "period": 1,
         "enabled": False
      },
      "ADMIN": {
         "period": 1,
         "admin_emails": [],
         "enabled": False
      }
```
</div>

<span class="notranslate">**SCRIPT**</span>

* <span class="notranslate">scripts</span> – specify the full path to the script(s) or any other Linux executable to be launched on event occurrence. Make sure that the script has an executable bit (+x) on. A line-separated list of scripts is supported.
* <span class="notranslate">period</span> – set a notification interval in seconds. The data for all events that happened within the interval will be accumulated and sent altogether.
* <span class="notranslate">enabled</span> – run (`True`) a script (event handler) upon event occurrence.


<span class="notranslate">**ADMIN**</span>:

* <span class="notranslate">period</span> – set a notification interval in seconds. The data for all events that happened within the interval will be accumulated and sent altogether.
* <span class="notranslate">admin_emails</span> – set `default` to use the default administrator emails and/or specify your emails for notifications. An **empty** list also falls back to <span class="notranslate">`admin.default_emails`</span>: the keyword matters only when the list already holds addresses of its own. To send an event to a custom list *instead of* the defaults, list the addresses without the keyword; there is no value that suppresses the defaults on an otherwise empty list.
* <span class="notranslate">enabled</span> – notify (`True`) the administrator and a custom user list via email upon event occurrence.

:::warning Note
* <span class="notranslate">`period`</span> is in **seconds** for both targets. The UI labels the admin interval <span class="notranslate">_Notify every (mins)_</span> and converts the value for display, but the config and the CLI always use seconds. Aggregated events are dispatched by a cron job whose interval is the smallest configured period rounded to whole minutes, so a period below 60 seconds behaves like one minute.
* Only <span class="notranslate">REALTIME_MALWARE_FOUND</span> and <span class="notranslate">SCRIPT_BLOCKED</span> accept <span class="notranslate">`period`</span>. The other events are sent as they occur and have no interval.
* Email addresses are validated against <span class="notranslate">`^.+@(.+\.)+.+`</span>, so the domain part must contain a dot: <span class="notranslate">`root@localhost`</span> is rejected, <span class="notranslate">`root@localhost.localdomain`</span> is accepted.
* Script paths must be absolute, and the script must be executable by the <span class="notranslate">`_imunify`</span> user — which also has to be able to traverse every directory on the way to it. A script under <span class="notranslate">_/root_</span> will never run.
* <span class="notranslate">`update`</span> merges the JSON you pass into the current configuration, so you only need to send the keys you want to change.
:::

**Examples**:

1. Update admin default emails:

<div class="notranslate">

```
imunify360-agent notifications-config update '{"admin": {"default_emails": ["email1@email.com", "email2@email.com"]}}'
```
</div>

2. Enable and configure email notifications for <span class="notranslate">ADMIN</span> for the <span class="notranslate">REALTIME_MALWARE_FOUND</span> event:

<div class="notranslate">

```
imunify360-agent notifications-config update '{"rules": {"REALTIME_MALWARE_FOUND": {"ADMIN": {"enabled": true, "period": 3600, "admin_emails": ["email3@email.com", "email4@email.com", "default"]}}}}'
```
</div>

After the successful execution, the <span class="notranslate">`imunify360-agent notifications-config update`</span> command returns the full config with changes. 

The <span class="notranslate">`imunify360-agent notifications-config show`</span> command output after applying the examples 1 and 2:

<div class="notranslate">

```
{
   "rules": {
      "SCRIPT_BLOCKED": {
         "ADMIN": {
            "admin_emails": [],
            "period": 1,
            "enabled": False
         },
         "SCRIPT": {
            "scripts": [],
            "period": 1,
            "enabled": False
         }
      },
      "USER_SCAN_FINISHED": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         }
      }, 
      "USER_SCAN_MALWARE_FOUND": {
         "ADMIN": {
            "admin_emails": [],
            "enabled": False
         },
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         }
      },
      "CUSTOM_SCAN_STARTED": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         }
      },
      "REALTIME_MALWARE_FOUND": {
         "ADMIN": {
            "admin_emails": ['email3@email.com', 'email4@email.com', 'default'],
            "period": 3600,
            "enabled": True
         },
         "SCRIPT": {
            "scripts": [],
            "period": 1,
            "enabled": False
         }
      },
      "USER_SCAN_STARTED": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         }
      },
      "CUSTOM_SCAN_FINISHED": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         }
      },
      "CUSTOM_SCAN_MALWARE_FOUND": {
         "ADMIN": {
            "admin_emails": [],
            "enabled": False
         },
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         }
      }
   },
   "admin": {
      "notify_from_email": None,
      "default_emails": ["email1@email.com", "email2@email.com"]
   }
}
```

</div>

**More examples**:

3. Run the custom script on the <span class="notranslate">USER_SCAN_FINISHED</span> event occurrence:

<div class="notranslate">

```
imunify360-agent notifications-config update '{"rules": {"USER_SCAN_FINISHED": {"SCRIPT": {"scripts": ["/script/my-handler.py"], "enabled": true}}}}'
```
</div>

4. Change the period for the <span class="notranslate">SCRIPT</span> hook for the <span class="notranslate">REALTIME_MALWARE_FOUND</span> event to 1 minute:

<div class="notranslate">

```
imunify360-agent notifications-config update '{"rules": {"REALTIME_MALWARE_FOUND": {"SCRIPT": {"period": 60}}}}'
```
</div>


After the successful execution, the <span class="notranslate">`imunify360-agent notifications-config update`</span> command returns the full config with changes. 

The <span class="notranslate">`imunify360-agent notifications-config show`</span> command output after applying the examples 3 and 4:

<div class="notranslate">

```
{
   "rules": {
      "CUSTOM_SCAN_MALWARE_FOUND": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         },
         "ADMIN": {
            "enabled": False,
            "admin_emails": []
         }
      },
      "USER_SCAN_STARTED": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         }
      },
      "CUSTOM_SCAN_FINISHED": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         }
      },
      "SCRIPT_BLOCKED": {
         "SCRIPT": {
            "period": 1,
            "scripts": [],
            "enabled": False
         },
         "ADMIN": {
            "period": 1,
            "enabled": False,
            "admin_emails": []
         }
      },
      "CUSTOM_SCAN_STARTED": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         }
      },
      "USER_SCAN_MALWARE_FOUND": {
         "SCRIPT": {
            "scripts": [],
            "enabled": False
         },
         "ADMIN": {
            "enabled": False,
            "admin_emails": []
         }
      },
      "REALTIME_MALWARE_FOUND": {
         "SCRIPT": {
            "period": 60,
            "scripts": [],
            "enabled": False
         },
         "ADMIN": {
            "period": 3600,
            "enabled": True,
            "admin_emails": ['email3@email.com', 'email4@email.com', 'default']
         }
      },
      "USER_SCAN_FINISHED": {
         "SCRIPT": {
            "scripts": ['/script/my-handler.py'],
            "enabled": True
         }
      }
   },
   "admin": {
      "notify_from_email": None,
      "default_emails": ["email1@email.com", "email2@email.com"]
   }
}
```

</div>

#### Example of scripts to create custom notifications

Simple and generic scripts aiming to be a reference/template to create custom scripts to use with imunify-notifier.

**For notifications subsystem:**

* [Shell script](/notification_script.sh)

**For hooks subsystem:**

* [Shell script](/hook_script.sh)
* [Python script](/hook_script.py)

You can use these scripts as a reference and customize them.

:::warning Note
Set the `+x` bits to your script file to make it executable. Your script also has to be readable by the special <span class="notranslate">`_imunify`</span> user, so make sure of setting group's permission accordingly:

<div class="notranslate">

```
chown root:_imunify hook_script.sh
```
</div>
:::

#### Python script description

The agent generates messages of different types on hook events. The ‘if chain’ in the script calls the particular method corresponding to type of the event that came from the agent.

For example, if you'd like to block sites for all users, that were detected as infected by realtime scan you can use the `handle_realtime_malware_found` method.

To unblock user sites which were scanned as clean, you can use the `handle_user_scan_finished` method.

Add your path to the related hook (or multiple hooks) and implement the custom logic of blocking and unblocking sites.

Also in this script you could find the way to parse JSON that come from Imunify360 and description of this JSON schema in every possible case. Such descriptions are provided by docstring of the <span class="notranslate">`handle`</span> methods.

#### Adding custom email template

Imunify Notifications Engine supports adding custom email messages either the header or body. It may be useful for adding warnings or any message.
	
To add a custom email template, follow these steps:

1. Enable notification for the <span class="notranslate">`CUSTOM_SCAN_MALWARE_FOUND`</span> event. It is triggered by a malware caught by on-demand scan:

<div class="notranslate">

```
imunify360-agent notifications-config update '{"rules": {"CUSTOM_SCAN_MALWARE_FOUND": {"ADMIN": {"enabled": true, "admin_emails": ["your-email@example.domain"]}}}}'
```
</div>

2. Create template directory:

<div class="notranslate">

```
mkdir -p /etc/imunify360/emails/custom_scan_malware_found
```
</div>

3. Add a "Hello World" template:

<div class="notranslate">

```
cat <<EOF > /etc/imunify360/emails/custom_scan_malware_found/en.json
[
    {
        "id": "subject",
        "other": "TESTING templates on {{serverName}}"
    },
    {
        "id": "scan_description_section",
        "other": "Hello World, from custom template test"
    }
]
EOF

cat <<EOF > /etc/imunify360/emails/custom_scan_malware_found/t.tmpl
From: {{.mail_from}}
To: {{.mail_to}}
Subject: {{.messages.subject}}

{{.messages.scan_description_section}}
EOF
```

</div>

More examples are available at: **/usr/share/imunify-notifier/templates/**

## Proactive

These commands allow to manage <span class="notranslate">Proactive Defense</span> feature.

**Usage:**

<div class="notranslate">

```
imunify360-agent proactive [command] [--option] <value>
```

</div>

Available commands:

| | |
|-|-|
|<span class="notranslate">`ignore delete path`</span>|allows to remove a file from <span class="notranslate">Proactive Defense Ignore List</span>.|
|<span class="notranslate">`ignore delete rule`</span>|allows to remove a rule for a file from <span class="notranslate">Proactive Defense Ignore List</span>.|
|<span class="notranslate">`list`</span>|allows to list <span class="notranslate">Proactive Defense</span> events.|
|<span class="notranslate">`details`</span>|allows to show details for the event.|
|<span class="notranslate">`ignore list`</span>|allows to list files included to <span class="notranslate">Proactive Defense Ignore List</span>.|
|<span class="notranslate">`ignore add`</span>|allows to add a file to <span class="notranslate">Proactive Defense Ignore List</span>.|

<span class="notranslate">`option`</span> can be one or few of the optional arguments listed above and one more.

| | |
|-|-|
|<span class="notranslate">`--path`</span>|for <span class="notranslate">`ignore add`</span>, <span class="notranslate">`ignore delete path`</span>, <span class="notranslate">`ignore delete rule`</span> commands.<br>Allows to specify a path to the file.|
|<span class="notranslate">`--id`</span>|for <span class="notranslate">`details`</span>, <span class="notranslate">`ignore delete rule`</span> commands.<br>Allows to specify rule id.|
|<span class="notranslate">`--rule-id`</span>|only for <span class="notranslate">`ignore add`</span> command.<br>Allows to specify rule id.|
|<span class="notranslate">`--rule-name`</span>|only for <span class="notranslate">`ignore add`</span> command.<br>Allows to specify rule name.|
|<span class="notranslate">`--since [timestamp]`</span>|allows to set start time to filter the list of incidents by period.|
|<span class="notranslate">`--to [timestamp]`</span>|allows to set finish time to filter the list of incidents by period.|
|<span class="notranslate">`--user`</span>|show events for a specific user.|
|<span class="notranslate">`--search`</span>|string to search Proactive events by.|

**Examples:**

1. This command adds a file located at <span class="notranslate">`/home/user/index.php`</span> to <span class="notranslate">Proactive Defense Ignore List</span> for the rule id 12 and name <span class="notranslate">`Suspicious detection rule`</span>.
It means that <span class="notranslate">Proactive Defense</span> will not analyze this file according to this rule:

<div class="notranslate">

   ```
   imunify360-agent proactive ignore add --path /home/user/index.php --rule-id 12 --rule-name 'Suspicious detection rule'
   OK
   ```
</div>

2. This command removes files located at <span class="notranslate">`<path to file 1>`</span> and <span class="notranslate">`<path to file 2>`</span> from <span class="notranslate">Proactive Defense Ignore List</span>:

<div class="notranslate">

   ```
   imunify360-agent proactive ignore delete path <path to file 1> <path to file 2>
   OK
   ```

   </div>
   

## Register

Allows to register and activate Imunify360. You can use it in case if Imunify360 was not activated during installation process or in case if activation key of the Imunify360 was changed for any reason. If you do not know what is an activation key or have any problem with it then, please, read [Installation guide](/installation/) or contact our [support team](https://cloudlinux.zendesk.com/hc/requests/new).

**Usage:**

<div class="notranslate">

```
imunify360-agent register [--optional arguments] [KEY]
```

</div>

<span class="notranslate">`KEY`</span> is a positional argument:

| | |
|-|-|
|<span class="notranslate">`KEY`</span>|Register with activation key (use <span class="notranslate">`IPL`</span> to register by IP).|

If you will use this command without the <span class="notranslate">`KEY`</span> argument, then it will try to register and activate current activation key.

In case when the number of users on the server changes and one license is replaced by another, it is necessary to run the following command to update the license:
	
<div class="notranslate">

```
imunify360-agent update-license
OK
```

</div>

**Example 1:**

The following command will register and activate Imunify360 with the provided activation key:

<div class="notranslate">

```
imunify360-agent register IM250sdfkKK245kJHIL
OK
```

</div>

**Example 2:**

If you have an IP-based license, you can use <span class="notranslate">`IPL`</span> argument to register and activate Imunify360:

<div class="notranslate">

```
imunify360-agent register IPL
OK
```

</div>

## Reload lists

Allows to use external files with the list of Black/White-listed IPs.

**Usage**:

<div class="notranslate">

```
imunify360-agent reload-lists
```

</div>

**Example**:

To use external files with the list of Black/White-listed IPs, you should place this list into one of the following directories:
<span class="notranslate">`/etc/imunify360/whitelist/*.txt`</span> for the White list and <span class="notranslate">`/etc/imunify360/blacklist/*.txt`</span> for the Black list. Then in order to apply the IP lists, you should run the following command:

<div class="notranslate">

```
imunify360-agent reload-lists
OK
```

</div>

	
## Remote-proxy	

Allows to add an additional proxy subnet.

**Usage:**

<div class="notranslate">

```
imunify360-agent remote-proxy [commands] [--optional arguments]
```

</div>

Positional arguments:

| | |
|-|-|
|<span class="notranslate">`add`</span>|Add proxy subnet in CIDR notation|
|<span class="notranslate">`delete`</span>|Delete proxy subnet in CIDR notation|
|<span class="notranslate">`list`</span>|List of manually added proxies|
|<span class="notranslate">`group`</span>|Manage proxies by name|

Positional arguments for <span class="notranslate">`add`</span>:

| | |
|-|-|
|<span class="notranslate">`NETWORKS`</span>|Subnet in CIDR notation|

Optional arguments for <span class="notranslate">`add`</span>:

| | |
|-|-|
|<span class="notranslate">`--name NAME`</span>|Name of an added proxy|

Positional arguments for <span class="notranslate">`delete`</span>:

| | |
|-|-|
|<span class="notranslate">`NETWORKS`</span>|Subnet in CIDR notation|

Optional arguments for <span class="notranslate">`list`</span>:

| | |
|-|-|
|<span class="notranslate">`--by-group BY_GROUP`</span>|Sort by <span class="notranslate">`GROUP`</span>|
|<span class="notranslate">`--by-source BY_SOURCE`</span>|Sort by <span class="notranslate">`SOURCE`</span>|

Positional arguments for <span class="notranslate">`group`</span>:

| | |
|-|-|
|<span class="notranslate">`enable`</span>|Enable group|
|<span class="notranslate">`disable`</span>|Disable group|

Positional arguments for <span class="notranslate">`enable`/`disable`</span>:

| | |
|-|-|
|<span class="notranslate">`name`</span>|Name of your proxy subnet|


Optional arguments for <span class="notranslate">`enable`/`disable`</span>:

| | |
|-|-|
|<span class="notranslate">`--source SOURCE`</span>|Enable/disable a group by <span class="notranslate">`SOURCE`</span>|


**Examples**

The following command adds proxy subnet 1.1.2.0/24 with name <span class="notranslate">`my_own_proxy`</span>

<div class="notranslate">

```
imunify360-agent remote-proxy add 1.1.2.0/24 --name "my_own_proxy"
OK
```

</div>

## Rstatus

Allows to check if Imunify360 server license is valid.

**Usage:**

<div class="notranslate">

```
imunify360-agent rstatus [--optional arguments]
```

</div>

An extended variation (otherwise, you receive ```OK``` if everything is fine with the license registered):

<div class="notranslate">

```
imunify360-agent rstatus --json -v

{
  "expiration": null,
  "id": "SSXX11xXXXxxxxXX",
  "license": {
    "expiration": null,
    "id": "SSXX11xXXXxxxxXX",
    "license_type": "imunify360",
    "message": "",
    "redirect_url": " ",
    "status": true,
    "user_count": 100,
    "user_limit": 2147483647
  },
  "license_type": "imunify360",
  "message": "",
  "redirect_url": " ",
  "status": true,
  "strategy": "PRIMARY_IDS",
  "user_count": 100,
  "user_limit": 2147483647,
  "version": "5.1.2-1"
}
```

</div>


## Rules

This command allows user to manage rules disabled for firewall plugins Imunify360 uses.

**Usage:**

<div class="notranslate">

```
imunify360-agent rules [command] [--option] <value> [--option] <value>
```

</div>

<span class="notranslate">`command`</span> is a positional argument and can be:

| | |
|-|-|
|<span class="notranslate">`disable`</span>|add a new rule to the disabled rules list|
|<span class="notranslate">`enable`</span>|remove a rule from the disabled rules list|
|<span class="notranslate">`list-disabled`</span>|display the list of the disabled rules|
|<span class="notranslate">`update-app-specific-rules`</span>|allows to update WAF ruleset configurator immediately (generally, executed by cron)|

Option can be:

| | |
|-|-|
|<span class="notranslate">`--id`</span>|ID number of the rule provided by the firewall plugin.|
|<span class="notranslate">`--plugin`</span>|Firewall plugin name. Can be one of the following:<ul><li><span class="notranslate">`modsec`</span> for ModSecurity</li><li><span class="notranslate">`ossec`</span> for OSSEC</li><li><span class="notranslate">`lfd`</span> Login Failure Daemon (can be used in CSF integration mode)</li></ul>|
|<span class="notranslate">`--name`</span>|Name of the added rule or details of the rule from <span class="notranslate">ModSecurity</span> or OSSEC.|
|<span class="notranslate">`--domains`</span>|List of domains to disable a rule for. Can only be used with `modsec` type. For a rule that is already disabled, its domain list is replaced with the given domains; use `--merge` to add them instead.|
|<span class="notranslate">`--merge`</span>|Add the domains from `--domains` to the rule's domain list instead of replacing it. A rule disabled for all domains stays disabled for all domains.|

**Examples**
1. The following command adds a rule with id 42 and name <span class="notranslate">‘Rule name’</span> for the <span class="notranslate">ModSecurity</span> rules to the disabled rules list:

<div class="notranslate">

   ```
   imunify360-agent rules disable --id 42 --plugin modsec --name 'Rule name'
   OK
   ```

   </div>

2. The following command removes a rule with id 42 for the ModSecurity rules from the disabled rules list:

<div class="notranslate">

   ```
   imunify360-agent rules enable --id 42 --plugin modsec
   OK
   ```

   </div>

3. The following command displays the list of disabled rules:

<div class="notranslate">

   ```
   imunify360-agent rules list-disabled
   ```

   </div>

   The list is displayed as follows:

   <div class="notranslate">

   ``` json
   {'plugin': 'modsec', 'id': '214920', 'domains': ['captchatest.com'], 'name': 'Imported from config'}

   {'plugin': 'modsec', 'id': '42', 'domains': None, 'name': 'Rule name'}

   {'plugin': 'ossec', 'id': '1003', 'domains': None, 'name': 'Imported from config'}

   {'plugin': 'ossec', 'id': '2502', 'domains': None, 'name': 'User missed the password more than one time'}
   ```

</div>

   Where
   * <span class="notranslate">plugin</span> — is a firewall plugin name (modsec for <span class="notranslate">ModSecurity</span> and ossec for OSSEC)
   * id — is id number of the rule provided by the firewall plugin
   * <span class="notranslate">domains</span> — the list of the domains for which the rule is disabled (None means all domains)*
   * <span class="notranslate">name</span> — rule description or details of the rule from ModSecurity or OSSEC

   ::: tip Note
   Domains are specified only for <span class="notranslate">ModSecurity</span> rules. For OSSEC rules it is always applies to all domains.
   :::

 
4. The following command updates the WAF ruleset configurator immediately:

<div class="notranslate">

   ```
   imunify360-agent rules update-app-specific-rules
   OK
   ```

</div>

5. The following command adds `example.org` to the domains the <span class="notranslate">ModSecurity</span> rule with id 42 is disabled for, keeping the domains it is already disabled for:

<div class="notranslate">

   ```
   imunify360-agent rules disable --id 42 --plugin modsec --name 'Rule name' --domains example.org --merge
   OK
   ```

</div>

## Submit false-positive/false-negative

To submit file as false positive (if Imunify360 considers file as a malicious but it actually isn't) you can use the following command. Make sure to specify the file name. Relative paths are also supported as well as full paths.

<div class="notranslate">

```
imunify360-agent submit false-positive --reason your-reason-text /full/path/to/file
```

</div>

:::tip Note
<span class="notranslate">`--scanner`</span> argument is deprecated and will be ignored, because there is only one vendor now: <span class="notranslate">`ai-bolit`</span>
:::

To submit file as false negative (if Imunify360 considers file as a non-malicious but it actually does) you can use the following command (please make sure to specify the file name along with full path):

<div class="notranslate">

```
imunify360-agent submit false-negative /full/path/to/file
OK
```

</div>
 
 Optional arguments:

| | |
|-|-|
|<span class="notranslate">`--to`</span>|Email to send.|
|<span class="notranslate">`--sender`</span>|User email.|

### False-positive/False-negative File Submission Tool

This section describes how to use Imunify false positive/false negative submission tool. This tool allows you to submit files for analysis, review the list of your submissions, and monitor their statuses 

#### Preparation

The configuration phase consists of two steps:

 1. **Get an API token**. For the first run, a new API key should be created. Navigate to  cm.imunify.com/#/tokens. Use Imunify/CLN account credentials to log in. Get a new key by clicking on the button "Create API key"  

<img src="/images/create-api-key-button.png" width="200">

The API key can be used as many times as needed across all servers for the individual Imunify customer. 

2. **Get the script and set permissions**. Run the script shown below. Please note that the script has to be executed with root privileges since it requires access to Imunify license file. 

```
# curl -o fpfn-submission.sh https://files.imunify360.com/static/cm/fpfn-submission.sh 
# chmod 700 fpfn-submission.sh 
``` 

#### Requirements 

For this process to work properly you need the following prerequisites: 

*  **JSON Processor**. Jq is required to run the tool. If it is not installed please run the script below.
```
# yum install jq -y 
``` 
* **Imunify360 v6.7.3+** is required. Follow the [update instructions](https://blog.imunify360.com/release-notes-imunify360-v.6.8-beta) if the version you use is the earlier one. 
* **Submission script**. The submission tool that can be downloaded from [https://files.imunify360.com/static/cm/fpfn-submission.sh](https://files.imunify360.com/static/cm/fpfn-submission.sh).  

#### Usage 

We designed the submission script to accept arguments through the use of the environment variables. Here is the output of the `--help` page. 

<img src="/images/submission-tool-help.png" width="600"> 

#### File submission 

The following code snippets can be used to submit the false_negative file for analysis:  
```
# FILE_PATH=./eicar.suspicious REASON=false_negative NOTE='support ticket 400' API_TOKEN=<YOUR_API_KEY> ./fpfn submission.sh -p
``` 

The response is made to be transparent. The `_id` field represents a unique submission ID.  

<img src="/images/file-submission-output.png" width="600"> 

#### Fetching results 

The results of submission processing can be viewed in 1-3 business days using a set of various filters (see `--help`). The following code uses NOTE to fetch results:  

```
# NOTE="400" API_TOKEN=<YOUR_API_KEY> ./fpfn-submission.sh -g 
``` 

Here is the response: 

<img src="/images/fetching-results-submission-tool.png" width="600">  

The response contains the section `verdicts` that describes the processing results. For recent verdicts, it may contain a signature base build id, e.g.  
```
   { 
      "date": "2022-11-11 20:14:40", 
      "verdict": "malicious", 
      "comment": "Added after scan with build 9231" 
   }
```
If the verdicts section is empty, it means that the file is in process.  

#### Feedback  

Please reach out to us should you have any concerns, questions, and/or feedback. We appreciate all the communication from you.

## Unregister

Allows to unregister and disable Imunify360 on the server. 

::: tip Note
To remove Imunify360 from the server it needs to be [uninstalled](/uninstall/).
:::

**Usage:**

<div class="notranslate">

```
imunify360-agent unregister [--optional arguments]
OK
```

</div>


## Vendors

Command for manipulating Imunify360 vendors.

**Usage:**

<div class="notranslate">

```
imunify360-agent [command]
```

</div>

<span class="notranslate">`command`</span> is a positional argument and can be:

| | |
|-|-|
|<span class="notranslate">`install-vendors`</span>|Install ModSecurity vendors.<br>This command will install the Imunify360 vendor<br>if there are no conflicts with other installed vendors.|
|<span class="notranslate">`uninstall-vendors`</span>|uninstall <span class="notranslate">ModSecurity</span> vendors.|

**Example:**

The following command uninstalls the <span class="notranslate">ModSecurity</span> vendors:

<div class="notranslate">

```
imunify360-agent uninstall-vendors
OK
```

</div>

## Version

Allows to view the actual Imunify360 version installed on the server.

**Usage:**

<div class="notranslate">

```
imunify360-agent version [--json]
4.9.5-3
```

</div>

## WebShield feature availability

The WebShield protection features available on a server depend on its environment. Use the <span class="notranslate">`imunify360-wsctl filters`</span> command to find out which features (filters / checks) are available on the current installation.

Three features are covered:

* **GreyList / Anti-bot Challenge (Verdict)** — IP-based access control (blacklist / graylist / splash screen) served from kernel ipsets via an <span class="notranslate">`IPSET lookup`</span>. Available on **all** WebShield installations.
* **Under Attack Mode (UAM)** — a server-admin tool that challenges every visitor to a protected domain with a JavaScript splash screen. In [module mode](#webshield-module-loading), with the WebShield module loaded into the web server, it covers all visitors. In proxy mode it works only for part of the traffic, see below.
* **L7 Rate Limiter** (<span class="notranslate">`l7prot`</span>, WebShield >= 1.46.0) — a server-admin tool that limits how many requests a single client may send within a time window (see [L7 Rate Limiter](/features/l7_rate_limiter/)). It works in the same environments as Under Attack Mode: for all visitors in module mode, and for part of the traffic in proxy mode.

Module mode is the default on cPanel, Plesk and DirectAdmin with Apache. On other control panels, module mode is used if the [integration](/control_panel_integration/) declares Apache as the web server. In module mode, both features check the requests that the web server with the module receives.

In WebShield proxy mode, WebShield works as a separate proxy next to the web server (always with LiteSpeed and OpenLiteSpeed, and with Apache after [module loading is disabled](#webshield-module-loading)). Both features work there only for the requests that the firewall redirects to WebShield:

1. A visitor, or the CDN in front of the website, connects to port 80 or 443. The firewall checks the connecting IP address.
2. If the address belongs to a CDN or proxy that WebShield knows (the first two rows of the table below), or is on the GreyList or the Anti-Bot Challenge list (SplashScreen in the interface, see [Firewall lists](/dashboard/#firewall)), the firewall redirects the connection to WebShield. All other connections go straight to the web server.
3. WebShield finds the real IP address of the visitor and applies the L7 Rate Limiter, Under Attack Mode and the IP lists. If the request is allowed, WebShield passes it to the web server.

| Who connects to the server in proxy mode | UAM and L7 Rate Limiter |
|-|-|
|A [supported CDN](/features/#cdn-support), for example Cloudflare|Work, while <span class="notranslate">`known_proxies_support`</span> is on (the default)|
|A proxy or CDN added with <span class="notranslate">`imunify360-agent remote-proxy add`</span>|Work|
|Any other proxy or CDN|**Do not work**: the request goes straight to the web server|
|A visitor directly, from an address on the GreyList or the Anti-Bot Challenge list|Work|
|Any other visitor directly|**Do not work**: the request goes straight to the web server|

If your CDN or proxy is not in the list of [supported CDN providers](/features/#supported-cdn-providers), add its subnets with the [<span class="notranslate">`remote-proxy`</span>](/command_line_interface/#remote-proxy) command.

In proxy mode, <span class="notranslate">`imunify360-wsctl filters`</span> shows <span class="notranslate">`uam`</span> and <span class="notranslate">`l7prot`</span> as available with the note <span class="notranslate">`CDN and GreyList traffic only`</span> (WebShield 1.52.2 and newer). In module mode there is no note.

To see the current mode, run <span class="notranslate">`imunify360-wsctl status`</span> and look at <span class="notranslate">`platform.mode`</span> (WebShield 1.52.1-1 and newer).

In proxy mode, and on servers that use the ModSecurity WAF engine, both features also need <span class="notranslate">_Enable WebShield_</span> to be on (see <span class="notranslate">[WebShield settings](/dashboard/#webshield-settings)</span>). The <span class="notranslate">`filters`</span> command shows what can be used on the server: its output does not change when WebShield is turned off. To see the active engine, look at <span class="notranslate">`platform.active_engine`</span> in the output of <span class="notranslate">`imunify360-wsctl status`</span>: <span class="notranslate">`modsec`</span> means ModSecurity.

**Usage:**

<div class="notranslate">

```
imunify360-wsctl filters [--json]
```

</div>

By default the command prints a table listing each filter and whether it is available on this installation. In module mode:

<div class="notranslate">

```
imunify360-wsctl filters
FILTER   AVAILABLE  DESCRIPTION
verdict  yes        IPSET lookup
uam      yes        Under Attack Mode
l7prot   yes        L7 rate limiter
```

</div>

<span class="notranslate">`verdict`</span> stands for the IP lists: the Black List, the GreyList and the Anti-Bot Challenge list.

**Examples:**

1. List the available checks on a server in proxy mode, for example with LiteSpeed:

<div class="notranslate">

   ```
   imunify360-wsctl filters
   FILTER   AVAILABLE  DESCRIPTION
   verdict  yes        IPSET lookup
   uam      yes        Under Attack Mode (CDN and GreyList traffic only)
   l7prot   yes        L7 rate limiter (CDN and GreyList traffic only)
   ```

</div>

   In this example all three features are available. The note means that Under Attack Mode (<span class="notranslate">`uam`</span>) and the L7 Rate Limiter (<span class="notranslate">`l7prot`</span>) work only for visitors who come through a CDN or proxy that WebShield knows (a [supported CDN](/features/#cdn-support) or one added with <span class="notranslate">`imunify360-agent remote-proxy add`</span>), and for visitors on the GreyList or the Anti-Bot Challenge list.

2. Get the feature map of the same server as JSON:

<div class="notranslate">

   ```
   imunify360-wsctl filters --json
   {
     "filters": [
       {
         "name": "verdict",
         "available": true,
         "description": "IPSET lookup"
       },
       {
         "name": "uam",
         "available": true,
         "description": "Under Attack Mode (CDN and GreyList traffic only)"
       },
       {
         "name": "l7prot",
         "available": true,
         "description": "L7 rate limiter (CDN and GreyList traffic only)"
       }
     ]
   }
   ```

</div>

## WebShield module loading

On servers with Apache, WebShield can work in one of two modes:

* **Module mode** — the WebShield module is loaded into Apache and checks the requests that Apache receives. Since WebShield 1.51.0 this is the default on cPanel, Plesk and DirectAdmin servers with Apache, and on servers with another control panel whose [integration](/control_panel_integration/) declares Apache as the web server. It is not used where LiteSpeed or OpenLiteSpeed is installed: WebShield always runs in proxy mode there.
* **Proxy mode** — no module is loaded into Apache. The firewall redirects visitors on the GreyList or the Anti-Bot Challenge list, and requests from [supported CDNs](/features/#cdn-support) and from proxies added with <span class="notranslate">`imunify360-agent remote-proxy add`</span>, from ports 80 and 443 to the WebShield proxy. All other visitors connect to the web server directly.

:::tip Note
WebShield proxy mode is not the same as the Plesk _Proxy mode_ option. The Plesk option belongs to a domain and makes nginx pass its requests to Apache.
:::

<span class="notranslate">`WEBSHIELD.mode`</span> in the Imunify360 configuration has had no effect since WebShield 1.51.0. Use the <span class="notranslate">`imunify360-wsctl module-loading`</span> command instead.

**When to use WebShield proxy mode**

Use it on a server with Apache where nginx serves some domains without passing the requests to Apache, for example Plesk domains where the Plesk _Proxy mode_ option is turned off. The Apache module does not receive the requests to such domains, so WebShield can protect them only in WebShield proxy mode.

**Usage:**

Run as root:

<div class="notranslate">

```
imunify360-wsctl module-loading disable
```

</div>

The command applies to the whole server, not to a single domain. To return to module mode, run:

<div class="notranslate">

```
imunify360-wsctl module-loading enable
```

</div>

To check the result, run:

<div class="notranslate">

```
imunify360-wsctl status
```

</div>

and look at these fields:

* <span class="notranslate">`platform.mode`</span> (WebShield 1.52.1-1 and newer) — the current mode: <span class="notranslate">`proxy`</span> or <span class="notranslate">`module`</span>;
* <span class="notranslate">`platform.module_load_enabled`</span> — <span class="notranslate">`false`</span> after <span class="notranslate">`module-loading disable`</span>, otherwise <span class="notranslate">`true`</span>.

:::warning Limits of WebShield proxy mode
[Under Attack Mode](/features/under_attack_mode/) and the [L7 Rate Limiter](/features/l7_rate_limiter/) work only for the traffic that the firewall redirects to WebShield: visitors who come through a known CDN or proxy, and visitors on the GreyList or the Anti-Bot Challenge list. See [WebShield feature availability](#webshield-feature-availability).

The GreyList / Anti-bot Challenge keeps working.
:::

:::warning Do not use this command on Cloudways
On Cloudways servers there is no WebShield proxy mode for websites: the command turns WebShield protection off.
:::

:::warning Check your web server rules first
The mode changes the address from which CDN requests reach the web server. If you have rules that filter by the connecting address, see [CDN Support](/features/#cdn-support) before you switch.
:::

:::tip Package updates
On RPM-based systems, updating or reinstalling the <span class="notranslate">`imunify360-webshield-bundle`</span> package to a version older than 1.52.1-1 enables module loading again, so run the command again afterwards. Starting from 1.52.1-1 the setting is kept. On Ubuntu and Debian it is kept in all versions.
:::

## Whitelisted crawlers


Allows do operate with search engine domains.

**Usage**:

<div class="notranslate">

```
imunify360-agent whitelisted-crawlers [command] 
```

</div>

<span class="notranslate">`command`</span> can be one of the following:

| | |
|-|-|
|<span class="notranslate">`add NAME`</span>|add a search engine to the list of whitelisted crawlers|
|<span class="notranslate">`delete NAME`</span>|delete a search engine to the list of whitelisted crawlers|
|<span class="notranslate">`list`</span>|list all added whitelisted crawlers|

**Examples**:

1. This command adds two search engines to the list of whitelisted crawlers:

   <div class="notranslate">

   ```
   imunify360-agent whitelisted-crawlers add yandex.com google.com
   OK
   ```

   </div>

2. This command deletes a search engine to the list of whitelisted crawlers

   <div class="notranslate">

   ```
   imunify360-agent whitelisted-crawlers delete yandex.com
   OK
   ```

   </div>

3. This command lists all added whitelisted crawlers
   
   <div class="notranslate">

   ```
   imunify360-agent whitelisted-crawlers list
   DESCRIPTION  DOMAINS                                       ID
   Google       ['.google.com', '.googlebot.com']             1 
   Yandex       ['.yandex.ru', '.yandex.com', '.yandex.net']  2 
   ```

   </div>

## WordPress plugin

This command manages the <span class="notranslate">Imunify Security</span> WordPress plugin and its Web Application Firewall (WAF). It is available in both <span class="notranslate">Imunify360</span> (using <span class="notranslate">`imunify360-agent`</span>) and <span class="notranslate">ImunifyAV/AV+</span> (using <span class="notranslate">`imunify-antivirus`</span>).

For requirements, installation, and what site owners can change, see the <span class="notranslate">[Hosting Provider Guide](/wordpress_plugin/hosting_providers/)</span>.

**Usage:**

<div class="notranslate">

```
imunify360-agent wordpress-plugin [command] [subcommand] [--option] <value>
```

</div>

### Enable or disable the WAF for accounts

Use <span class="notranslate">`waf set`</span> to enable or disable the WordPress WAF for hosting accounts in bulk. The plugin must be installed first (see <span class="notranslate">`security_plugin_enabled`</span> below); otherwise the command reports <span class="notranslate">_WordPress Security Plugin is disabled. Enable it before changing WAF settings._</span>

| | |
|-|-|
|<span class="notranslate">`--status`</span>|<span class="notranslate">`enabled`</span> or <span class="notranslate">`disabled`</span>.|
|<span class="notranslate">`--all-users`</span>|apply to all hosting accounts.|
|<span class="notranslate">`--users`</span>|apply to a space-separated list of accounts. Use either <span class="notranslate">`--all-users`</span> or <span class="notranslate">`--users`</span>, not both.|

**Examples**

1. Enable the WAF for all hosting accounts:

<div class="notranslate">

```
imunify360-agent wordpress-plugin waf set --status enabled --all-users
```

</div>

2. Disable the WAF for specific accounts:

<div class="notranslate">

```
imunify360-agent wordpress-plugin waf set --status disabled --users user1 user2
```

</div>

The command reports how many accounts succeeded, were skipped (for example, when a name is not a hosting user), or failed.

To change the WAF for a single account, you can also update its configuration directly:

<div class="notranslate">

```
imunify360-agent config update --user user1 '{"WORDPRESS":{"waf_enabled": false}}'
```

</div>

Server-wide options — installing the plugin, the server-wide WAF switch, and the default for new accounts — are set without a user:

<div class="notranslate">

```
imunify360-agent config update '{"WORDPRESS":{"security_plugin_enabled": true}}'
imunify360-agent config update '{"WORDPRESS":{"waf_enabled": true}}'
imunify360-agent config update '{"WORDPRESS":{"waf_default": true}}'
```

</div>

### Check the WAF status of accounts

Use <span class="notranslate">`waf status`</span> to report the effective WAF status of every hosting account, and where that status comes from — the server-wide default, or a per-account override.

| | |
|-|-|
|<span class="notranslate">`--user`</span>|show only this hosting account.|
|<span class="notranslate">`--status`</span>|show only accounts whose effective status is <span class="notranslate">`enabled`</span> or <span class="notranslate">`disabled`</span>.|
|<span class="notranslate">`--source`</span>|show only accounts whose status comes from the <span class="notranslate">`default`</span> or from a per-account <span class="notranslate">`override`</span>.|
|<span class="notranslate">`--limit`</span>|maximum number of accounts to return. The server caps this at 500.|
|<span class="notranslate">`--offset`</span>|number of accounts to skip. Default is <span class="notranslate">`0`</span>.|

**Examples**

1. Report the status of all accounts:

<div class="notranslate">

```
imunify360-agent wordpress-plugin waf status
```

</div>

2. List the accounts where the WAF is currently off, as JSON:

<div class="notranslate">

```
imunify360-agent wordpress-plugin waf status --status disabled --json
```

</div>

3. Report the status of one account:

<div class="notranslate">

```
imunify360-agent wordpress-plugin waf status --user alice
```

</div>

### Manage individual WAF rules

Use the <span class="notranslate">`rules`</span> subcommand to disable or re-enable a specific WAF rule — for example, one that interferes with legitimate traffic. The rule identifier is the one shown for the incident (typically a CVE ID).

| | |
|-|-|
|<span class="notranslate">`disable`</span>|disable a rule, for all domains or for specific ones.|
|<span class="notranslate">`enable`</span>|re-enable a previously disabled rule.|
|<span class="notranslate">`list-disabled`</span>|list the currently disabled rules.|

| | |
|-|-|
|<span class="notranslate">`--rule`</span>|the rule identifier (for example, <span class="notranslate">`CVE-2025-001`</span>).|
|<span class="notranslate">`--domains`</span>|optional space-separated list of domains. If omitted, the rule is disabled or enabled for all domains.|

**Examples**

1. Disable a rule for all domains:

<div class="notranslate">

```
imunify360-agent wordpress-plugin rules disable --rule CVE-2025-001
```

</div>

2. Disable a rule for specific domains only:

<div class="notranslate">

```
imunify360-agent wordpress-plugin rules disable --rule CVE-2025-001 --domains example.com blog.example.com
```

</div>

3. Re-enable a rule:

<div class="notranslate">

```
imunify360-agent wordpress-plugin rules enable --rule CVE-2025-001
```

</div>

4. List disabled rules:

<div class="notranslate">

```
imunify360-agent wordpress-plugin rules list-disabled
```

</div>

### List WordPress sites

Use <span class="notranslate">`list-sites`</span> to list the WordPress sites where the <span class="notranslate">Imunify Security</span> plugin is installed. This is the quickest way to check the result of a rollout across a server.

| | |
|-|-|
|<span class="notranslate">`--user`</span>|show only the sites of this hosting account.|
|<span class="notranslate">`--limit`</span>|maximum number of sites to return. Default is <span class="notranslate">`50`</span>.|
|<span class="notranslate">`--offset`</span>|number of sites to skip. Default is <span class="notranslate">`0`</span>.|

**Examples**

1. List the first 50 sites with the plugin installed:

<div class="notranslate">

```
imunify360-agent wordpress-plugin list-sites
```

</div>

2. List the sites of one hosting account:

<div class="notranslate">

```
imunify360-agent wordpress-plugin list-sites --user alice
```

</div>

3. Page through a longer list:

<div class="notranslate">

```
imunify360-agent wordpress-plugin list-sites --limit 100 --offset 100
```

</div>

### List sites where the plugin was removed

Use <span class="notranslate">`list-removed-sites`</span> to list the WordPress sites where the site owner deleted the <span class="notranslate">Imunify Security</span> plugin. The server does not install the plugin on these sites again. To bring it back, use <span class="notranslate">[`restore-site`](#restore-the-plugin-on-a-site)</span>.

Only root can run this command. It needs <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.14.1`</span> or later.

| | |
|-|-|
|<span class="notranslate">`--user`</span>|show only the sites of this hosting account.|
|<span class="notranslate">`--limit`</span>|maximum number of sites to return. Default is <span class="notranslate">`50`</span>.|
|<span class="notranslate">`--offset`</span>|number of sites to skip. Default is <span class="notranslate">`0`</span>.|

For each site, the command shows its <span class="notranslate">`DOCROOT`</span>, <span class="notranslate">`DOMAIN`</span>, <span class="notranslate">`UID`</span>, and <span class="notranslate">`MANUALLY_DELETED_AT`</span> (when the removal was recorded, as a Unix timestamp). The most recently removed sites come first.

**Examples**

1. List all sites where the plugin was removed:

<div class="notranslate">

```
imunify360-agent wordpress-plugin list-removed-sites
```

</div>

2. List the removed sites of one hosting account, as JSON:

<div class="notranslate">

```
imunify360-agent wordpress-plugin list-removed-sites --user alice --json
```

</div>

### Restore the plugin on a site

Use <span class="notranslate">`restore-site`</span> to undo the removal record of a site, so that the server installs the <span class="notranslate">Imunify Security</span> plugin on it again. Find the document root with <span class="notranslate">[`list-removed-sites`](#list-sites-where-the-plugin-was-removed)</span>.

Only root can run this command. It needs <span class="notranslate">`imunify-core`</span> <span class="notranslate">`8.14.1`</span> or later.

| | |
|-|-|
|<span class="notranslate">`--docroot`</span>|required. The document root of the WordPress site, as shown by <span class="notranslate">`list-removed-sites`</span>.|
|<span class="notranslate">`--install`</span>|install the plugin on this site right away. Without it, the plugin is installed on the next regular installation run.|

The command prints the restored site, followed by one of these messages:

* <span class="notranslate">_Restored; plugin installation scheduled for this site._</span> — with <span class="notranslate">`--install`</span>.
* <span class="notranslate">_Restored; the plugin will be installed on the next install-and-update run._</span> — without <span class="notranslate">`--install`</span>.

The command fails with a warning when:

* the document root is not a known WordPress site (<span class="notranslate">_Site '…' not found_</span>);
* the plugin was not removed from that site (<span class="notranslate">_Site '…' is not marked as manually removed_</span>);
* you use <span class="notranslate">`--install`</span> while the plugin is turned off server-wide (<span class="notranslate">_WordPress Security Plugin is disabled. Enable it before installing on a restored site._</span>).

**Examples**

1. Restore a site and install the plugin right away:

<div class="notranslate">

```
imunify360-agent wordpress-plugin restore-site --docroot /home/alice/public_html --install
```

</div>

2. Restore a site and let the next regular run install the plugin:

<div class="notranslate">

```
imunify360-agent wordpress-plugin restore-site --docroot /home/alice/public_html
```

</div>

### List WAF incidents

Use <span class="notranslate">`list-incidents`</span> to list the requests the WordPress WAF acted on. The same incidents are shown to site owners in the WordPress admin area — see <span class="notranslate">[Managing WAF incidents](/wordpress_plugin/#managing-waf-incidents)</span>.

| | |
|-|-|
|<span class="notranslate">`--user`</span>|show only incidents of this hosting account.|
|<span class="notranslate">`--by-domain`</span>|show only incidents for this domain.|
|<span class="notranslate">`--site-search`</span>|show only incidents for sites whose path matches this value.|
|<span class="notranslate">`--by-abuser-ip`</span>|show only incidents from this source IP address.|
|<span class="notranslate">`--by-country-code`</span>|show only incidents from this country.|
|<span class="notranslate">`--search`</span>|search by IP address, name, or description.|
|<span class="notranslate">`--since`</span>|show incidents at or after this Unix timestamp.|
|<span class="notranslate">`--to`</span>|show incidents at or before this Unix timestamp.|
|<span class="notranslate">`--order-by`</span>|fields to sort by, each followed by <span class="notranslate">`+`</span> (ascending) or <span class="notranslate">`-`</span> (descending). Supported fields: <span class="notranslate">`timestamp`</span>, <span class="notranslate">`severity`</span>, <span class="notranslate">`domain`</span>, <span class="notranslate">`abuser`</span>.|
|<span class="notranslate">`--limit`</span>|maximum number of incidents to return. Default is <span class="notranslate">`50`</span>.|
|<span class="notranslate">`--offset`</span>|number of incidents to skip. Default is <span class="notranslate">`0`</span>.|

**Examples**

1. List the most recent incidents:

<div class="notranslate">

```
imunify360-agent wordpress-plugin list-incidents
```

</div>

2. List the incidents of one domain, most severe first:

<div class="notranslate">

```
imunify360-agent wordpress-plugin list-incidents --by-domain example.com --order-by severity-
```

</div>

3. List the incidents caused by one IP address:

<div class="notranslate">

```
imunify360-agent wordpress-plugin list-incidents --by-abuser-ip 203.0.113.10
```

</div>

### AI Bot Management

<span class="notranslate">AI Bot Management</span> (bot classification and per-category rate limiting) is controlled through configuration keys rather than a dedicated subcommand. The plugin must be installed first (see <span class="notranslate">`security_plugin_enabled`</span>). Site owners can also manage it from the WordPress dashboard — see <span class="notranslate">[AI Bot Management](/wordpress_plugin/#ai-bot-management)</span>.

Enable or disable it server-wide:

<div class="notranslate">

```
imunify360-agent config update '{"WORDPRESS":{"ai_bot_protection": true}}'
imunify360-agent config update '{"WORDPRESS":{"ai_bot_protection": false}}'
```

</div>

This is a server-wide setting. Unlike <span class="notranslate">`waf_enabled`</span>, it cannot be set for a single hosting account — once it is on for the server, a site owner controls it for their own site from the WordPress dashboard.

Set the default preset applied to sites that have not chosen their own — one of <span class="notranslate">`balanced`</span>, <span class="notranslate">`strict`</span>, or <span class="notranslate">`monitor`</span>:

<div class="notranslate">

```
imunify360-agent config update '{"WORDPRESS":{"ai_bot_protection_preset": "strict"}}'
```

</div>

A site owner can override the server default from the WordPress dashboard, and a <span class="notranslate">`define()`</span> in <span class="notranslate">`wp-config.php`</span> overrides both. On <span class="notranslate">ImunifyAV</span> and <span class="notranslate">ImunifyAV+</span>, the preset is always <span class="notranslate">`monitor`</span>, whatever is set here.

On <span class="notranslate">Imunify360</span>, IP addresses on the <span class="notranslate">[Whitelist](#whitelist)</span> are never rate-limited or blocked by AI Bot Management. See <span class="notranslate">[Exempting IP addresses with the whitelist](/wordpress_plugin/hosting_providers/#exempting-ip-addresses-with-the-whitelist)</span>.

