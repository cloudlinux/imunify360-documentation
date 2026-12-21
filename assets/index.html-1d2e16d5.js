import{_ as a,S as u,n as l,p as r,q as n,J as i,C as o,A as s,a2 as d}from"./framework-c4fdf794.js";const m={};function c(v,e){const t=u("RouterLink");return l(),r("div",null,[e[36]||(e[36]=n("h1",{id:"imunifyav-custom-integration-reference",tabindex:"-1"},[n("a",{class:"header-anchor",href:"#imunifyav-custom-integration-reference","aria-hidden":"true"},"#"),i(" ImunifyAV custom integration reference")],-1)),n("p",null,[e[1]||(e[1]=i("To install ImunifyAV(+), start with ",-1)),o(t,{to:"/imunifyav/custom_or_no_panel/"},{default:s(()=>[...e[0]||(e[0]=[i("ImunifyAV for custom panels and servers without a panel",-1)])]),_:1}),e[2]||(e[2]=i(". This page describes every option you can set in ",-1)),e[3]||(e[3]=n("code",null,"/etc/sysconfig/imunify360/integration.conf",-1)),e[4]||(e[4]=i(", and the format of each integration script, whether you connect your own control panel or run a server without one.",-1))]),n("p",null,[e[6]||(e[6]=n("code",null,"ui_path",-1)),e[7]||(e[7]=i(" is the only option the installer requires. The web-based UI also needs a web server and PHP with the ",-1)),e[8]||(e[8]=n("code",null,"proc_open",-1)),e[9]||(e[9]=i(" function enabled (remove it from the ",-1)),e[10]||(e[10]=n("code",null,"disable_functions",-1)),e[11]||(e[11]=i(" list in ",-1)),e[12]||(e[12]=n("code",null,"php.ini",-1)),e[13]||(e[13]=i("). Scanning and the ",-1)),o(t,{to:"/imunifyav/cli/"},{default:s(()=>[...e[5]||(e[5]=[i("CLI",-1)])]),_:1}),e[14]||(e[14]=i(" need neither.",-1))]),e[37]||(e[37]=d(`<h4 id="how-to-configure-imunifyav-ui" tabindex="-1"><a class="header-anchor" href="#how-to-configure-imunifyav-ui" aria-hidden="true">#</a> How to configure ImunifyAV UI</h4><p>ImunifyAV UI is implemented as a single-page application (SPA) and requires a web server to serve it. It’s required to specify a path to the web server directory, where the ImunifyAV UI SPA application will be installed and served.</p><p>Example:</p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>[paths]
ui_path = /var/www/vhosts/imav/imav.example-hosting.com/html/imav
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div><p>Ensure that the domain you are going to use for the ImunifyAV web-based UI refers to this path and that there are no other scripts or files under <code>ui_path</code>, as they might be overridden by ImunifyAV installation.</p>`,5)),n("p",null,[e[16]||(e[16]=i("The installer requires ",-1)),e[17]||(e[17]=n("code",null,"ui_path",-1)),e[18]||(e[18]=i(", also when you do not plan to serve the UI. It stops when ",-1)),e[19]||(e[19]=n("code",null,"ui_path",-1)),e[20]||(e[20]=i(" is missing from ",-1)),e[21]||(e[21]=n("code",null,"integration.conf",-1)),e[22]||(e[22]=i(", when it is a symlink, or when it is a non-empty directory that does not hold an earlier Imunify UI installation. When the directory does not exist, the installer creates it with mode 0700; its parent directory must already exist. Without a web server, use the ",-1)),o(t,{to:"/imunifyav/cli/"},{default:s(()=>[...e[15]||(e[15]=[i("CLI",-1)])]),_:1}),e[23]||(e[23]=i(" with the ",-1)),e[24]||(e[24]=n("code",null,"--json",-1)),e[25]||(e[25]=i(" option to start scans and read results.",-1))]),e[38]||(e[38]=d(`<div class="warning custom-block"><p class="custom-block-title">Warning</p><p>Imunify Web-UI PHP code has to be executed under a non-root user which has access to <code>/var/run/defence360agent/non_root_simple_rpc.sock</code>. If it runs in CageFS, you&#39;ll need to configure it accordingly.</p></div><p>To allow non-root user in CageFS access to the socket, this workaround should be applied:</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code># create directory for mount point
mkdir /imunify-ui-shared
# add symlink for user which belong to UI backend \`imunify-web\` in this example)
ln -s /var/run/defence360agent /imunify-ui-shared/imunify-web
# add symlink to cagefs skeleton
rm -f /usr/share/cagefs-skeleton/var/run/defence360agent
ln -s /imunify-ui-shared/imunify-web /usr/share/cagefs-skeleton/var/run/defence360agent
# add mount point to cagefs
echo &quot;%/imunify-ui-shared&quot; &gt;&gt; /etc/cagefs/cagefs.mp
# remount all
cagefsctl --remount-all
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h4 id="how-to-specify-panel-information-recommended" tabindex="-1"><a class="header-anchor" href="#how-to-specify-panel-information-recommended" aria-hidden="true">#</a> How to specify panel information (recommended)</h4><p>Use the <code>panel_info</code> option to tell ImunifyAV which control panel the server runs:</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>[integration_scripts]
panel_info = /etc/sysconfig/imunify360/get-panel-info.sh
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div><p>The script must print JSON with <code>data.name</code> and <code>data.version</code>. On a server without a control panel, print a fixed name:</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>#!/bin/sh
echo &#39;{&quot;data&quot;: {&quot;name&quot;: &quot;none&quot;, &quot;version&quot;: &quot;0&quot;}, &quot;metadata&quot;: {&quot;result&quot;: &quot;ok&quot;}}&#39;
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div>`,8)),n("p",null,[e[27]||(e[27]=i("Today the installer only prints a warning when ",-1)),e[28]||(e[28]=n("code",null,"panel_info",-1)),e[29]||(e[29]=i(" is missing; a future version will require it. When ",-1)),e[30]||(e[30]=n("code",null,"panel_info",-1)),e[31]||(e[31]=i(" is set, an invalid script stops the installation. See ",-1)),o(t,{to:"/control_panel_integration/#_2-1-specifying-panel-information"},{default:s(()=>[...e[26]||(e[26]=[i("Specifying panel information",-1)])]),_:1}),e[32]||(e[32]=i(" for the format.",-1))]),e[39]||(e[39]=d(`<h4 id="how-to-provide-imunifyav-with-an-actual-list-of-users-optional" tabindex="-1"><a class="header-anchor" href="#how-to-provide-imunifyav-with-an-actual-list-of-users-optional" aria-hidden="true">#</a> How to provide ImunifyAV with an actual list of users (optional)</h4><p>By default, ImunifyAV will use Linux system users, limited by <code>uid_min</code> and <code>uid_max</code> from <code>/etc/login.defs</code>.</p><p>If you want to see a specific list of users (note, that all of them must be real linux users accessible via PAM), you can specify the <code>users</code> option in <code>/etc/sysconfig/imunify360/integration.conf</code>:</p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>[integration_scripts]
users = /path/to/get-users-script.sh
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div>`,4)),n("p",null,[e[34]||(e[34]=i("It should point to an executable file that generates a JSON file similar to the following (see details ",-1)),o(t,{to:"/imunifyav/stand_alone_mode/#integration-config-file"},{default:s(()=>[...e[33]||(e[33]=[i("here",-1)])]),_:1}),e[35]||(e[35]=i("):",-1))]),e[40]||(e[40]=d(`<div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>{
  &quot;data&quot;: [
    {
      &quot;id&quot;: 1000,
      &quot;username&quot;: &quot;ins5yo3&quot;,
      &quot;owner&quot;: &quot;root&quot;,
      &quot;domain&quot;: &quot;ins5yo3.com&quot;,
      &quot;package&quot;: {
        &quot;name&quot;: &quot;package&quot;,
        &quot;owner&quot;: &quot;root&quot;
      },
      &quot;email&quot;: &quot;ins5yo3@ins5yo3.com&quot;,
      &quot;locale_code&quot;: &quot;EN_us&quot;
    },
    {
      &quot;id&quot;: 1001,
      &quot;username&quot;: &quot;ins5yo4&quot;,
      &quot;owner&quot;: &quot;root&quot;,
      &quot;domain&quot;: &quot;ins5yo4.com&quot;,
      &quot;package&quot;: {
        &quot;name&quot;: &quot;package&quot;,
        &quot;owner&quot;: &quot;root&quot;
      },
      &quot;email&quot;: &quot;ins5yo4@ins5yo4.com&quot;,
      &quot;locale_code&quot;: &quot;EN_us&quot;
    }
  ],
  &quot;metadata&quot;: {
    &quot;result&quot;: &quot;ok&quot;
  }
}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h4 id="how-to-configure-authentication-for-imunifyav-optional" tabindex="-1"><a class="header-anchor" href="#how-to-configure-authentication-for-imunifyav-optional" aria-hidden="true">#</a> How to configure authentication for ImunifyAV (optional)</h4><p>ImunifyAV can use PAM to authenticate users.</p><p>Once the UI is opened, the user sees a sign-in form. The credentials are checked via PAM.</p><p>You can specify which PAM service ImunifyAV should use with the <code>service_name</code> option:</p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>[PAM]
service_name = system-auth
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div><p>If it is not specified, the “<code>system-auth</code>” service is used. The section name is case-sensitive. ImunifyAV ignores a <code>[pam]</code> section.</p><p>By default, <code>root</code> is considered to be the only &quot;admin&quot; user.</p><h4 id="how-to-define-administrators-for-imunifyav" tabindex="-1"><a class="header-anchor" href="#how-to-define-administrators-for-imunifyav" aria-hidden="true">#</a> How to define administrators for ImunifyAV</h4><div class="tip custom-block"><p class="custom-block-title">Note</p><p>This list applies only to the custom integration described on this page. On cPanel, Plesk and DirectAdmin, ImunifyAV takes its administrators from the control panel, and the <code>auth.admin</code> file and the <code>admins</code> integration script have no effect.</p></div><p>The administrators have full access to ImunifyAV UI and its settings.</p><p>By default, root is considered to be the only admin user.</p><p>To add more administrators, list them in the <code>/etc/sysconfig/imunify360/auth.admin</code> file or specify the admins option in the <code>/etc/sysconfig/imunify360/integration.conf</code>.</p><p>Admin users will be merged from three sources: <code>/etc/sysconfig/imunify360/auth.admin</code> list and scripts defined in the <code>/etc/sysconfig/imunify360/integration.conf</code> or <code>/opt/cpvendor/etc/integration.ini</code> that return user lists.</p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>[integration_scripts]
admins = /path/to/get-admins-script.sh
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div><p>It should point to an executable file that generates a JSON file similar to the following:</p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>{
  &quot;data&quot;: [
    {
      &quot;name&quot;: &quot;admin1&quot;,
      &quot;unix_user&quot;: &quot;admin&quot;,
      &quot;locale_code&quot;: &quot;EN_us&quot;,
      &quot;email&quot;: &quot;admin1@domain.zone&quot;,
      &quot;is_main&quot;: true
    },
	{
      &quot;name&quot;: &quot;admin2&quot;,
      &quot;unix_user&quot;: &quot;admin&quot;,
      &quot;locale_code&quot;: &quot;Ru_ru&quot;,
      &quot;email&quot;: &quot;admin2@domain.zone&quot;,
      &quot;is_main&quot;: false
    }
  ],
  &quot;metadata&quot;: {
    &quot;result&quot;: &quot;ok&quot;
  }
}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h4 id="how-to-provide-a-list-of-domains-for-imunifyav-optional" tabindex="-1"><a class="header-anchor" href="#how-to-provide-a-list-of-domains-for-imunifyav-optional" aria-hidden="true">#</a> How to provide a list of domains for ImunifyAV (optional)</h4><p>To provide a list of domains for ImunifyAV, specify the script that generates a JSON file in the <code>/etc/sysconfig/imunify360/integration.conf</code>:</p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>[integration_scripts]
domains = /path/to/get-domains-script.sh
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div><p>A JSON file should be similar to the following:</p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>{
  &quot;data&quot;: {
    &quot;example.com&quot;: {
      &quot;document_root&quot;: &quot;/home/username/public_html/&quot;,
      &quot;is_main&quot;: true,
      &quot;owner&quot;: &quot;username&quot;
    },
    &quot;subdomain.example.com&quot;: {
      &quot;document_root&quot;: &quot;/home/username/public_html/subdomain/&quot;,
      &quot;is_main&quot;: false,
      &quot;owner&quot;: &quot;username&quot;
    }
  },
  &quot;metadata&quot;: {
    &quot;result&quot;: &quot;ok&quot;
  }
}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h4 id="how-to-open-imunifyav-ui" tabindex="-1"><a class="header-anchor" href="#how-to-open-imunifyav-ui" aria-hidden="true">#</a> How to open ImunifyAV UI</h4><p>Once ImunifyAV is installed, the web-based UI is available via the domain configured in <code>ui_path</code>.</p><p>For example, if <code>/var/www/vhosts/imav/imav.example-hosting.com/html/imav</code> is the document root folder for the imav.example-hosting.com domain, then you could open ImunifyAV with the following URL:</p><ul><li><code>https://imav.example-hosting.com/</code> (when you have TLS certificate configured for the domain) or</li><li><code>http://imav.example-hosting.com/</code></li></ul><h2 id="integration-config-file" tabindex="-1"><a class="header-anchor" href="#integration-config-file" aria-hidden="true">#</a> Integration config file</h2><p>The format of the integration configuration file.</p><p><strong>Location</strong> <code>/etc/sysconfig/imunify360/integration.conf</code></p><p><strong>Parameters</strong></p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>[paths]
ui_path = /var/www/vhosts/imunifyAV/imunifyAV.hosting.example.com/html/imav
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div><p>The path to the web server directory, where ImunifyAV will be installed and served by web server. Need to be defined before ImunifyAV installation.</p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>[paths]
ui_path_owner = panel_user:web_server_group
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div><p>Allows executing <code>chown</code> to that owner for files after installation. The parameter is optional, if it is absent, <code>chown</code> doesn&#39;t execute.</p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>[PAM]
service_name = system-auth
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div><p>The PAM service is used for user authentication in the ImunifyAV UI application. By default, the <code>system-auth</code> service is used.</p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>[integration_scripts]
admins = /path/to/get-admins-script.sh
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div><p>The path to the executable script that generates a JSON file with the list of admin accounts.</p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>{
  &quot;data&quot;: [
    {
      &quot;name&quot;: &quot;admin1&quot;,
      &quot;unix_user&quot;: &quot;admin&quot;,
      &quot;locale_code&quot;: &quot;EN_us&quot;,
      &quot;email&quot;: &quot;admin1@domain.zone&quot;,
      &quot;is_main&quot;: true
    },
	{
      &quot;name&quot;: &quot;admin2&quot;,
      &quot;unix_user&quot;: &quot;admin&quot;,
      &quot;locale_code&quot;: &quot;Ru_ru&quot;,
      &quot;email&quot;: &quot;admin2@domain.zone&quot;,
      &quot;is_main&quot;: false
    }
  ],
  &quot;metadata&quot;: {
    &quot;result&quot;: &quot;ok&quot;
  }
}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>[integration_scripts]
users = /path/to/get-users-script.sh
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div><p>The script to provide the specific list of users used by ImunifyAV.</p><p>It should point to an executable file that generates a JSON file similar to the following (domains are optional):</p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>{
  &quot;data&quot;: [
    {
      &quot;id&quot;: 1000,
      &quot;username&quot;: &quot;ins5yo3&quot;,
      &quot;owner&quot;: &quot;root&quot;,
      &quot;domain&quot;: &quot;ins5yo3.com&quot;,
      &quot;package&quot;: {
        &quot;name&quot;: &quot;package&quot;,
        &quot;owner&quot;: &quot;root&quot;
      },
      &quot;email&quot;: &quot;ins5yo3@ins5yo3.com&quot;,
      &quot;locale_code&quot;: &quot;EN_us&quot;
    },
    {
      &quot;id&quot;: 1001,
      &quot;username&quot;: &quot;ins5yo6&quot;,
      &quot;owner&quot;: &quot;root&quot;,
      &quot;domain&quot;: &quot;ins5yo6.com&quot;,
      &quot;package&quot;: {
        &quot;name&quot;: &quot;package&quot;,
        &quot;owner&quot;: &quot;root&quot;
      },
      &quot;email&quot;: &quot;ins5yo4@ins5yo6.com&quot;,
      &quot;locale_code&quot;: &quot;EN_us&quot;
    }
  ],
  &quot;metadata&quot;: {
    &quot;result&quot;: &quot;ok&quot;
  }
}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h4 id="data-description" tabindex="-1"><a class="header-anchor" href="#data-description" aria-hidden="true">#</a> Data description</h4><table><thead><tr><th></th><th></th><th></th></tr></thead><tbody><tr><td>Key</td><td>Required</td><td>Description</td></tr><tr><td><code>username</code></td><td>Yes</td><td>The name of the UNIX account in the system.</td></tr><tr><td><code>home</code></td><td>No</td><td>The home directory of the account. ImunifyAV uses it to tie a user scan, and the events of that scan, to the account. When it is absent, the home directory from <code>/etc/passwd</code> is used.</td></tr><tr><td><code>id</code></td><td>No</td><td>ID of the UNIX account in the system.</td></tr><tr><td><code>owner</code></td><td>No</td><td>The name of the account owner. The owner can be an administrator (in this case he should be included in the <code>admins()</code> output).</td></tr><tr><td><code>locale_code</code></td><td>No</td><td>The locale selected by a user.</td></tr><tr><td><code>email</code></td><td>No</td><td>Email of the account user. If there is no email, it should return null.</td></tr><tr><td><code>domain</code></td><td>No</td><td>The main domain of a user.</td></tr><tr><td><code>package</code></td><td>No</td><td>Information about the package to which a user belongs to. If the user doesn’t belong to any package, it should return null.</td></tr><tr><td><code>package.name</code></td><td>Yes, when <code>package</code> is set</td><td>The name of the package to which a user belongs to.</td></tr><tr><td><code>package.owner</code></td><td>No</td><td>The owner of the package to which a user belongs to (administrator).</td></tr></tbody></table><p>Only <code>username</code> is required. Other keys are optional.</p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>[integration_scripts]
domains = /path/to/get-domains-script.sh
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div><p>It should point to an executable file that generates a JSON file similar to the following</p><div class="language-json line-numbers-mode" data-ext="json"><pre class="language-json"><code>{
  &quot;data&quot;: {
    &quot;example.com&quot;: {
      &quot;document_root&quot;: &quot;/home/username/public_html/&quot;,
      &quot;is_main&quot;: true,
      &quot;owner&quot;: &quot;username&quot;
    },
    &quot;subdomain.example.com&quot;: {
      &quot;document_root&quot;: &quot;/home/username/public_html/subdomain/&quot;,
      &quot;is_main&quot;: false,
      &quot;owner&quot;: &quot;username&quot;
    }
  },
  &quot;metadata&quot;: {
    &quot;result&quot;: &quot;ok&quot;
  }
}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`,49))])}const p=a(m,[["render",c],["__file","index.html.vue"]]);export{p as default};
