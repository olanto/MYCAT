call C:\MYCAT\run\mycat-env.bat
call "%MYCAT_HOME%\run\SetFileName.bat"

cd /d "%MYCAT_HOME%"
"%SEVENZIP_EXE%" a -t7z "%MYCAT_HOME%\SAVE\data-%filename%.7z" "%MYCAT_HOME%\DATA"
