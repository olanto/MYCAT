call C:\MYCAT\run\mycat-env.bat
cd /d "%MYCAT_HOME%\template"
rmdir "%MYCAT_HOME%\template\data_empty" /s /q
mkdir "%MYCAT_HOME%\template\data_empty"
xcopy /S "%MYCAT_HOME%\data" "%MYCAT_HOME%\template\data_empty"

pause