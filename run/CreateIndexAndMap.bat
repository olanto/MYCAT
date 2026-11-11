call C:\MYCAT\run\mycat-env.bat
cd /d "%MYCAT_HOME%"
rmdir data /s /q
mkdir data
xcopy /S "%MYCAT_HOME%\template\data" "%MYCAT_HOME%\data"
"%JAVA_EXE%" %MEM_AGENTS% %RMI_OPTS% -classpath "./dist/myCat.jar" org.olanto.mycat.main.CreateAllServers
pause
