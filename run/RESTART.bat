call C:\MYCAT\run\mycat-env.bat
call "%MYCAT_HOME%\run\StopMYCATAgents.bat"
start "" /d "%MYCAT_HOME%\run" StartMYCATAgents.bat
