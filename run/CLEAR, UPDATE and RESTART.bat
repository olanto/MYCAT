call C:\MYCAT\run\mycat-env.bat
net stop %TOMCAT_SERVICE%

call "%MYCAT_HOME%\run\StopMYCATAgents.bat"

call "%MYCAT_HOME%\run\delete conversion and segmentation.bat"
call "%MYCAT_HOME%\run\delete index and map.bat"

call "%MYCAT_HOME%\run\conversion.bat"
call "%MYCAT_HOME%\run\segmentation.bat"
call "%MYCAT_HOME%\run\UpdateIndexAndMap.bat"

start "" /d "%MYCAT_HOME%\run" StartMYCATAgents.bat

