@echo off
rem ============================================================================
rem  SetMycatPath.bat : writes the myCAT folder in the configuration files.
rem
rem  Run it once after copying myCAT to another folder than C:\MYCAT (for
rem  example D:\MYCAT). In all the .xml files of config\ and plugins\, it
rem  replaces C:/MYCAT by the myCAT folder of mycat-env.bat (MYCAT_HOME).
rem  To replace another old folder: SetMycatPath.bat E:\OLD\MYCAT
rem  Only the files that contain the old folder are changed. Running it twice
rem  does nothing more. Stop the agents and Tomcat before running it.
rem ============================================================================

call C:\MYCAT\run\mycat-env.bat
set "OLD_HOME=%~1"
if "%OLD_HOME%"=="" set "OLD_HOME=C:\MYCAT"
echo Old folder: %OLD_HOME%
echo New folder: %MYCAT_HOME%
powershell -NoProfile -ExecutionPolicy Bypass -Command "$new=$env:MYCAT_HOME.Replace('\','/'); $old='(?i)'+[regex]::Escape($env:OLD_HOME.Replace('\','/')).Replace('/','[/\\]')+'(?![A-Za-z0-9_])'; $enc=[Text.Encoding]::GetEncoding(28591); $n=0; Get-ChildItem -LiteralPath ($env:MYCAT_HOME+'\config'),($env:MYCAT_HOME+'\plugins') -Recurse -File -Filter *.xml | ForEach-Object { $t=[IO.File]::ReadAllText($_.FullName,$enc); $c=[regex]::Matches($t,$old).Count; if($c -gt 0){ [IO.File]::WriteAllText($_.FullName,[regex]::Replace($t,$old,$new),$enc); $n++; Write-Host ('  '+$c+' path(s) replaced in '+$_.FullName) } }; Write-Host ($n.ToString()+' file(s) changed.')"
pause
