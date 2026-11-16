call C:\MYCAT\run\mycat-env.bat
call "%MYCAT_HOME%\run\SetFileName.bat"
cd /d "%MYCAT_HOME%"
taskkill /F /IM soffice.bin
taskkill /F /IM soffice.exe
"%JAVA_EXE%" %MEM_STOP% %RMI_OPTS% -classpath "./dist/myCat.jar" org.olanto.mycat.main.StopAgent > "%MYCAT_HOME%\logs\v-cats_stop_logs-%filename%.txt"
