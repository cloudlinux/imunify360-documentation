---
title: Working with reports
description: Choose UTC dates, compare totals, filter and sort records, customize table columns and export matching rows as CSV files.
---

# Working with reports

Check the CLN account, server, dates and unit before comparing report totals.

[[toc]]

## Choose a time range

Use the calendar button near the top of a report. A quick range starts the report immediately. Choose <span class="notranslate">**Last 24 hours**</span>, <span class="notranslate">**Last 3 days**</span>, <span class="notranslate">**Last 7 days**</span> or <span class="notranslate">**Last 14 days**</span>. Select the same quick range again to bring the end of the report up to date.

For a customer report, a fixed interval is easier to share. Suppose a visitor saw a challenge at 10:15 UTC on December 20.

1. Open the calendar. Select December 20 twice to set both dates to the same day.
2. Set <span class="notranslate">**From**</span> to **09:00** and <span class="notranslate">**To**</span> to **11:00**. The report covers the two hours up to 10:59:59 UTC.
3. Select <span class="notranslate">**Apply**</span>. Check the dates above the results. Use the same interval on the other pages you investigate.

<a href="/images/imunify-portal/time-range.png"><img src="/images/imunify-portal/time-range.png" alt="Time range calendar with December 20 selected from 09:00 to 11:00 UTC and the Apply button" width="620"></a>

Some reports count whole UTC dates. For example, the fleet-wide [Blocked IPs Log](/imunify_portal/network/#blocked-ips-log) shows a whole-day range. Select a server to choose hours. If a link set a fixed period, such as <span class="notranslate">**Overview window**</span>, use the **×** beside that period to return to the calendar.

## Check how current the data is

Most history covers today and the previous 14 calendar days in UTC. A single report can span **up to 14 days**. For example, at noon UTC on May 15, the last 14 days reach back to noon on May 1. That interval touches 15 calendar dates.

The agent reports activity to Imunify. Events often appear within 4 to 15 minutes. Delays can be longer. On <span class="notranslate">**Security Events → Overview**</span>, the **as of** label shows the age of the data. The UTC range beside it ends at the last instant counted, which can be hours before the time you open the report. A daily chart can include partial days at either end.

Inventory and protection status reflect the latest available reports. Changing the activity period does not reconstruct the inventory on a past date. A new configuration report typically reaches the data store within a minute or two of receipt. The server list can take up to five more minutes to refresh. Check <span class="notranslate">**Last synced**</span> on the [server's Configuration tab](/imunify_portal/fleet/#review-server-configuration) and confirm recent changes on the server.

## Filter and compare results

Start with the server and period, then narrow the results by the fields available on that page. For example, in <span class="notranslate">**Security Events → All events**</span>, select a server and severity, then search for a rule name or IP. Wait for the list and its footer to update. Some searches require at least three characters.

* **Sort** by selecting a sortable column heading. Use the arrow to check the direction. Select the heading again to change the order. Some tables return to their default order after you cycle through both directions.
* **Clear a filter** using the **×** beside it or choosing the corresponding **All** option. Check for additional filters inherited from the link you followed, such as a plugin or rule name.
* **Check the unit** beside the total. The [events list](/imunify_portal/security/#investigate-security-events) paginates events and also reports hits. [Access Attempts](/imunify_portal/network/#access-attempts) shows event rows and the number of times the activity occurred.
* **Check the scope** when switching tabs. A domain can lead to detections for its whole hosting account or events for its whole server. Check the active filters on the page you opened.

If a section fails to load, use <span class="notranslate">**Retry**</span> where available. If <span class="notranslate">**IP Reputation**</span> shows incidents but the <span class="notranslate">**Block Log**</span> is unavailable, reload the page and check the filters again. A missing log cannot rule out a firewall block.

When you open a result in the same tab, use the list link in the breadcrumb or the browser’s Back button to return to the same filters, sort order and page.

## Customize a table

Open <span class="notranslate">**Table settings**</span> at the right of the filter bar on tables that offer it.

| Option | Use it to |
| --- | --- |
| <span class="notranslate">**Layout**</span> | Select <span class="notranslate">Compact</span>, <span class="notranslate">Comfortable</span> or <span class="notranslate">Spacious</span> row spacing. |
| <span class="notranslate">**Columns**</span> | Show or hide optional fields. For example, add the script path before exporting Proactive Defense events. |
| <span class="notranslate">**Reset**</span> | Restore the table's default layout, sort order and page size. |

Drag a heading to reorder columns or drag its right edge to resize it where available. The browser remembers the layout for that table. <span class="notranslate">**Rows per page**</span> controls how many rows you see at once. You choose the number to download separately.

## Export a CSV file

1. Check the filters and sort order. Show the data columns you need in the file. The export follows the displayed column order and omits action buttons.
2. Select <span class="notranslate">**Table settings → Export CSV**</span>. Check how many rows match.
3. Enter <span class="notranslate">**Rows to export**</span> and select <span class="notranslate">**Export CSV**</span>. The file starts with the first matching row in the selected order, even if you are viewing a later page.

<a href="/images/imunify-portal/export-csv.png"><img src="/images/imunify-portal/export-csv.png" alt="Export CSV dialog set to download the first 25 of 169 matching servers" width="441"></a>

The per-file limit depends on the table. <span class="notranslate">**Servers**</span> allows 10,000 rows and <span class="notranslate">**Accounts**</span> allows 250,000. If the total exceeds the limit, use separate filters or non-overlapping date ranges and export each group. Moving to the next page and exporting again would repeat the first rows.

CSV files use English headings and status labels in every interface language. Times are in UTC.

[Access Attempts](/imunify_portal/network/#access-attempts) exports up to 10,000 rows. The file adds 16 columns after the visible ones, regardless of the window width. They include the agent time, first seen time, destination ports, packet counts by protocol and TCP flag counts. Packet fields are empty for WebShield requests.

Remove unrelated customer information before sharing a report.
