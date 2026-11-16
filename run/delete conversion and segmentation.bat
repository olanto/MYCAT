call C:\MYCAT\run\mycat-env.bat
cd /d "%MYCAT_HOME%\corpus"
rmdir "%MYCAT_HOME%\corpus\txt" /s /q
mkdir "%MYCAT_HOME%\corpus\txt"
xcopy /S "%MYCAT_HOME%\template\txt" "%MYCAT_HOME%\corpus\txt"
rem rmdir "%MYCAT_HOME%\corpus\source" /s /q
rem mkdir "%MYCAT_HOME%\corpus\source"
rem rmdir "%MYCAT_HOME%\corpus\bad" /s /q
rem mkdir "%MYCAT_HOME%\corpus\bad"
cd /d "%MYCAT_HOME%"
rmdir "%MYCAT_HOME%\TEMP" /s /q
mkdir "%MYCAT_HOME%\TEMP"
rmdir "%MYCAT_HOME%\logs" /s /q
mkdir "%MYCAT_HOME%\logs"
