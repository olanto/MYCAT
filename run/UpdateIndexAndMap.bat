call C:\MYCAT\run\mycat-env.bat
call "%MYCAT_HOME%\run\SetFileName.bat"
cd /d "%MYCAT_HOME%"
"%JAVA_EXE%" %MEM_AGENTS% %RMI_OPTS% -classpath "./dist/myCat.jar" org.olanto.mycat.main.RunAllUpdate > "%MYCAT_HOME%\logs\v-cats_update_logs-%filename%.txt"
