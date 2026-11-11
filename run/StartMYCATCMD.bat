call C:\MYCAT\run\mycat-env.bat
cd /d "%MYCAT_HOME%"
"%JAVA_EXE%" %MEM_AGENTS% %RMI_OPTS% %OFFICE_OPTS% -classpath "./dist/myCat.jar" org.olanto.mycat.main.RunAllServers2 > %1
exit
