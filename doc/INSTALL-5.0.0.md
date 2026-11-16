# myCAT 5.0.0: installation guide (Windows Server)

This guide installs myCAT 5.0.0 on a new Windows server and moves an existing corpus and index to it. Following it takes about one hour, plus the time needed to copy the corpus.

## 1. What changes in 5.0.0

- **Java:** Microsoft Build of OpenJDK 25 (64-bit) replaces Oracle Java 8.
- **Tomcat:** Apache Tomcat 11.0 replaces Tomcat 9.
- **OpenOffice:** Apache OpenOffice 4.1.17 (32-bit). It is only used to convert `.doc` files.
- **Scripts:** one `run` folder. All paths and options are in a single file, `run\mycat-env.bat`.
- **C or D:** myCAT can be installed in `C:\MYCAT` or in `D:\MYCAT`. The package contains the scripts for both.
- **Interface:** the document list can be resized by dragging, the layout is remembered per user in the browser, the text panels follow the window size, and the version is shown next to the tabs.

What does not change:

- The corpus folder, the extracted texts and the index. They are copied as they are. No reconversion and no reindexing.
- The configuration files in `config\`.
- The addresses of the two applications, `/TranslationText/` and `/mySelfQD/`.
- IIS and .NET are not needed.

## 2. Validated environment

myCAT 5.0.0 was validated on this configuration:

- Windows Server 2022 Standard
- Microsoft Build of OpenJDK 25.0.5.0.2, 64-bit
- Apache Tomcat 11.0.27
- Apache OpenOffice 4.1.17, 32-bit

On this configuration, the conversion output of the test corpus (doc, docx, pdf, xml, six languages) is identical byte for byte to the output of the previous Java 8 installation. This guide was replayed step by step on a new Windows Server 2022, with nothing else installed.

## 3. Before the installation

Have these ready on the new server:

1. An account with local administrator rights.
2. `microsoft-jdk-25.0.5.0.2-windows-x64.msi`, from https://learn.microsoft.com/java/openjdk/download
3. `apache-tomcat-11.0.27-windows-x64.zip`, from https://tomcat.apache.org/download-11.cgi (or the archive site for this exact version)
4. The Apache OpenOffice 4.1.17 installer for Windows, from https://www.openoffice.org/download/
5. `myCAT-5.0.0.zip`, the delivery package. `SHA256SUMS.txt` inside it lists the checksums of the application files.
6. 7-Zip (64-bit), installed in `C:\Program Files\7-Zip`. The update script uses it to save a copy of the index in `C:\MYCAT\SAVE`. Without it the update still works, but no copy is saved.
7. From the current server: a copy of `C:\MYCAT\corpus`, `C:\MYCAT\data` and `C:\MYCAT\config`. The corpus and the index can be large, so copy them ahead of time.

The current server is not modified at any step. It stays available as a fallback until the switch.

## 4. Installation

### Step 1. Java

Run the OpenJDK 25 MSI. On the **Custom Setup** screen, click **Browse** and change the installation folder to:

```
C:\Program Files\Microsoft\jdk-25\
```

This is the only option to change. The default folder has a longer name, which myCAT and Tomcat would not find.

### Step 2. OpenOffice

Run the OpenOffice 4.1.17 installer with the default options. It is installed in:

```
C:\Program Files (x86)\OpenOffice 4
```

Then delete the Python folder of OpenOffice:

```
C:\Program Files (x86)\OpenOffice 4\program\python-core-2.7.18
```

This removes the Python runtime shipped with OpenOffice, so that Python macros cannot run. myCAT does not use it: the conversion of `.doc` files works without it.

### Step 3. The myCAT folder

1. Unzip `myCAT-5.0.0.zip` and copy its `MYCAT` folder to the disk chosen for myCAT, for example `C:\MYCAT` or `D:\MYCAT`. The folder name must not contain spaces. This guide writes `C:\MYCAT`: if myCAT is in another folder, use that folder in every path and command of this guide.
2. Copy `corpus` and `data` from the current server into `C:\MYCAT`.
3. Replace `C:\MYCAT\config` with the `config` folder of the current server, so that local settings (collections, glossaries, interface options) are kept.
4. Only if myCAT is in `D:\MYCAT`: copy the content of the `for-D-drive` folder of the package into `D:\MYCAT`, and accept to replace the files. These are the same scripts, written for `D:\MYCAT`.
5. Open `run\mycat-env.bat` in Notepad. Its first setting is the myCAT folder, already correct (`D:\MYCAT` with the scripts of `for-D-drive`):

```
set "MYCAT_HOME=C:\MYCAT"
```

Then check the three locations below it. Change them only if the software was installed elsewhere:

```
set "JAVA_EXE=C:\Program Files\Microsoft\jdk-25\bin\java.exe"
set "PATH=C:\Program Files\Microsoft\jdk-25\bin;%PATH%"
set "OFFICE_HOME=C:\Program Files (x86)\OpenOffice 4"
```

The same file holds the memory settings (`MEM_AGENTS`, `MEM_CONVERSION`) and the name of the Tomcat service (`TOMCAT_SERVICE=tomcat11`). If the current server uses more memory for the agents, report the value here.

6. Only if the `config` folder does not name the folder where myCAT now is (for example a configuration written for `C:/MYCAT`, installed in `D:\MYCAT`): run `run\SetMycatPath.bat` as administrator. It writes the myCAT folder in all the `.xml` files of `config` and `plugins`, and lists the files it changed. If the current server already uses the same folder as the new one, skip this step.

### Step 4. Tomcat

1. Unzip the Tomcat archive. It contains a folder named `apache-tomcat-11.0.27`. Copy the content of this folder to the location below, so that `bin`, `conf` and `webapps` are directly inside it:

```
C:\Program Files\Apache Software Foundation\Tomcat 11.0.27
```

2. Replace `conf\server.xml` with `tomcat\conf\server.xml` from the package. It differs from the original file on two points: HTTP listens on port 80, and an AJP connector listens on port 8009, on `127.0.0.1` only.
3. In `webapps`, delete the folders `examples`, `host-manager`, `manager` and `docs`. Keep `ROOT`. myCAT does not use the Tomcat administration applications.
4. Copy the folder `tomcat\documentation` from the package to `webapps\ROOT\documentation`. These are the three help files opened by the Help buttons.
5. Create the folder `webapps-javaee` next to `webapps`, and copy into it the two files `TranslationText.war` and `mySelfQD.war` from `C:\MYCAT\dist`.
6. Install the Windows service. In a command prompt opened as administrator:

```
cd "C:\Program Files\Apache Software Foundation\Tomcat 11.0.27\bin"
set "JAVA_HOME=C:\Program Files\Microsoft\jdk-25"
set "CATALINA_HOME=C:\Program Files\Apache Software Foundation\Tomcat 11.0.27"
service.bat install Tomcat11
sc config Tomcat11 obj= LocalSystem
```

The last command is required. `service.bat` installs the service under the Local Service account, which cannot write to the Tomcat folder. Without it, Tomcat cannot convert the applications, and both addresses return a 404 error.

The service name must be `Tomcat11`, the name used in `mycat-env.bat`. Leave it on manual start: the myCAT scripts start and stop it.

Why `webapps-javaee`: the two web applications were built for the previous servlet API. At its first start, Tomcat 11 converts everything placed in `webapps-javaee` and deploys the result in `webapps`. This takes about 25 seconds, once. Never copy the `.war` files directly into `webapps`.

7. Open port 80 in the Windows firewall. In a PowerShell window opened as administrator:

```
New-NetFirewallRule -Name myCAT-HTTP-80 -DisplayName "myCAT HTTP (Tomcat, port 80)" -Direction Inbound -Protocol TCP -LocalPort 80 -Action Allow
```

Do not open ports 8009 and 1099: only Tomcat, on the same machine, uses them.

### Step 5. First start

Run as administrator:

```
C:\MYCAT\run\StartMYCATAgents.bat
```

The script restarts Tomcat and starts the myCAT agents (index and alignment servers). The agents write their log in `C:\MYCAT\logs\v-cats_start_logs-<date>.txt`.

### Step 6. Scheduled tasks

Create the same tasks as on the current server, running as `SYSTEM`:

- **At system startup:** `C:\MYCAT\run\StartMYCATAgents.bat`
- **Every night:** `C:\MYCAT\run\UPDATE and RESTART.bat`. It converts the new documents found in `corpus\docs`, adds them to the index, then restarts the agents and Tomcat.

In a command prompt opened as administrator (adapt the time of the nightly update):

```
schtasks /Create /TN "myCAT start" /TR "C:\MYCAT\run\StartMYCATAgents.bat" /SC ONSTART /RU SYSTEM /RL HIGHEST
schtasks /Create /TN "myCAT nightly update" /TR "\"C:\MYCAT\run\UPDATE and RESTART.bat\"" /SC DAILY /ST 02:00 /RU SYSTEM /RL HIGHEST
```

If myCAT is not in `C:\MYCAT`, replace `C:\MYCAT` by its folder in both commands.

Then restart the server once and check that `http://localhost/TranslationText/` answers: the startup task must start Tomcat and the agents on its own.

If the corpus is fed from a network share, recreate that step as it is today.

## 5. Checks

1. `http://localhost/TranslationText/` opens, and **myCAT 5.0.0** is displayed next to the tabs.
2. A search returns documents. Opening one shows the source and target texts, with the passage highlighted.

![Search result in myCAT 5.0.0](img/check-search.png)

3. The document list on the left can be made wider by dragging its right edge, and keeps its width after a reload.
4. `http://localhost/mySelfQD/` opens. Uploading a `.docx` returns a result.
5. The Help button opens the PDF guide.
6. Put one new `.doc` and one new `.docx` in `corpus\docs`, run `UPDATE and RESTART.bat`, and find them with a search. The `.doc` proves that OpenOffice is called correctly.
7. The same pages open from a workstation, through the usual address.

Listening ports after a correct start: 80 (Tomcat), 8009 on `127.0.0.1` (AJP), 8005 on `127.0.0.1` (Tomcat shutdown port) and 1099 (myCAT agents).

## 6. Which script to run

- `UPDATE and RESTART.bat`: normal update. New documents are converted, segmented and indexed, then everything restarts.
- `CLEAR, UPDATE and RESTART.bat`: full rebuild. It erases the extracted texts, the index and the alignment map, then rebuilds everything. To start from zero, also empty `corpus\source` and `corpus\bad` first.
- `StartMYCATAgents.bat`: starts the agents and restarts Tomcat.
- `StopMYCATAgents.bat`: stops the agents.
- `RESTART.bat`: stops, then starts the agents.

The other scripts in `run` are called by these. `run\README.txt` has the full list.

## 7. Notes

- **Reverse proxy:** if a web server on the same machine forwards requests to Tomcat with AJP, it reaches port 8009 without a secret. The connector only accepts local connections. If the proxy runs on another machine, point it to HTTP port 80.
- **Port 1099:** the myCAT agents listen on all network interfaces. Only Tomcat, on the same machine, needs this port. The Windows firewall blocks it from outside by default. Do not add a rule for it.
- **Tomcat log:** one error about the REST servlet (Jersey) and one warning about `antiJARLocking` appear at start. Both were already present with Tomcat 9 and have no effect on the two applications.
- **myCAT folder:** it is written in `mycat-env.bat` (`MYCAT_HOME`) and in the first line of each script of `run`. The package provides these files for `C:\MYCAT` and for `D:\MYCAT`. For another folder, replace `C:\MYCAT` in the files of `run` and in `plugins\XmlConvertion\runpack\xml2txt.bat`. `StartMYCATAgents.bat` gives the folder to the Tomcat service each time it starts it, so no Windows setting is needed.
- **Moving an existing installation to another folder:** the index stores the full path of each document. After a move (for example from `C:\MYCAT` to `D:\MYCAT`), install the scripts written for the new folder, run `SetMycatPath.bat`, update the two scheduled tasks, then run `CLEAR, UPDATE and RESTART.bat` once. Copying `corpus` and `data` between two servers that use the same folder needs no rebuild.
- **7-Zip:** its location is set in `mycat-env.bat` (`SEVENZIP_EXE`).
- **Changing Java later:** install the new JDK, change the two Java lines in `mycat-env.bat`, and update the JVM of the service with `tomcat11.exe //US//Tomcat11 --Jvm "<new jdk>\bin\server\jvm.dll"`.
- **XML documents:** the XML converter starts `java` from the `PATH`. `mycat-env.bat` puts JDK 25 first in the `PATH` for the myCAT scripts, so no system-wide setting is needed.

## 8. Security summary

What this installation exposes, and what it closes:

- **Open to the network:** port 80 only (HTTP, the two applications and the help files).
- **Local only:** ports 8009 (AJP) and 8005 (Tomcat shutdown) listen on `127.0.0.1`. Port 1099 (myCAT agents) listens on all interfaces but is not opened in the firewall.
- **Removed:** the Tomcat applications `examples`, `host-manager`, `manager` and `docs`, and the Python runtime of OpenOffice.
- **No Tomcat user:** `conf\tomcat-users.xml` is the empty original file.
- **Java:** no Oracle Java. Microsoft Build of OpenJDK 25 receives free quarterly security updates.

Points to review with your security team:

- The Tomcat service runs as `LocalSystem`, which it needs to convert the applications at first start.
- The applications are served in HTTP. Use your reverse proxy for HTTPS.
- The two web applications embed older libraries. Updating them means rebuilding the applications, which is a separate project.

## 9. Going back


Nothing on the current server is changed by this installation. To go back, keep users on the current server, or point the address back to it. Documents added to the new server after the switch must then be copied to `corpus\docs` of the current server.
