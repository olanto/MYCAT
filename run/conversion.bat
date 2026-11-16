call C:\MYCAT\run\mycat-env.bat
call "%MYCAT_HOME%\run\SetFileName.bat"
cd /d "%MYCAT_HOME%"
"%JAVA_EXE%" %MEM_CONVERSION% %OFFICE_OPTS% %LOG_OPTS% -jar "%MYCAT_HOME%\dist\SimpleConverter.jar" "%MYCAT_HOME%\config\CONV_fix.xml" > "%MYCAT_HOME%\logs\v-cats_conversion_logs-%filename%.txt" 2>&1
