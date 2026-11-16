call C:\MYCAT\run\mycat-env.bat
cd /d "%MYCAT_HOME%"
rmdir "%MYCAT_HOME%\data" /s /q
mkdir "%MYCAT_HOME%\data"
xcopy /S "%MYCAT_HOME%\template\data_empty" "%MYCAT_HOME%\data"

