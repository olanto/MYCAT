call C:\MYCAT\run\mycat-env.bat
cd /d "%MYCAT_HOME%"
rmdir "%MYCAT_HOME%\data" /s /q
mkdir "%MYCAT_HOME%\data"
xcopy /S "%MYCAT_HOME%\template\data" "%MYCAT_HOME%\data"
"%JAVA_EXE%" %MEM_AGENTS% %RMI_OPTS% -classpath "./dist/myCat.jar" org.olanto.mycat.main.CreateAllServers
pause
