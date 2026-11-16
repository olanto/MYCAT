call C:\MYCAT\run\mycat-env.bat
forfiles /P "%MYCAT_HOME%\logs" /D -30 /C "cmd /c DEL /Q @FILE"
forfiles /P "%MYCAT_HOME%\SAVE" /D -2 /C "cmd /c DEL /Q @FILE"
