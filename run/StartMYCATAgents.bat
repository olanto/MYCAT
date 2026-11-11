call C:\MYCAT\run\mycat-env.bat
call C:\MYCAT\run\SetFileName.bat
cd /d "%MYCAT_HOME%"
net stop %TOMCAT_SERVICE%
net start %TOMCAT_SERVICE%
start /high C:\MYCAT\run\StartMYCATCMD.bat "%MYCAT_HOME%\logs\v-cats_start_logs-%filename%.txt"
exit
