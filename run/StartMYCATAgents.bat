call C:\MYCAT\run\mycat-env.bat
call "%MYCAT_HOME%\run\SetFileName.bat"
cd /d "%MYCAT_HOME%"
net stop %TOMCAT_SERVICE%
rem The two web applications read MYCAT_HOME to find config\GUI_fix.xml.
rem It is written in the environment of the Tomcat service before each start.
reg add "HKLM\SYSTEM\CurrentControlSet\Services\%TOMCAT_SERVICE%" /v Environment /t REG_MULTI_SZ /d "MYCAT_HOME=%MYCAT_HOME%" /f
net start %TOMCAT_SERVICE%
rem The script name is given without quotes (and its folder with /d): with a
rem quoted name followed by a quoted log file, "start" would break the line.
start "" /high /d "%MYCAT_HOME%\run" StartMYCATCMD.bat "%MYCAT_HOME%\logs\v-cats_start_logs-%filename%.txt"
exit
