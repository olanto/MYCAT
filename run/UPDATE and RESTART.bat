call C:\MYCAT\run\mycat-env.bat
cd /d "%MYCAT_HOME%\run"
net stop %TOMCAT_SERVICE%

call "%MYCAT_HOME%\run\StopMYCATAgents.bat"
call "%MYCAT_HOME%\run\conversion.bat"
call "%MYCAT_HOME%\run\segmentation.bat"
call "%MYCAT_HOME%\run\UpdateIndexAndMap.bat"

call "%MYCAT_HOME%\run\ZipData.bat"
call "%MYCAT_HOME%\run\cleanLogAndSave.bat"


start "" /d "%MYCAT_HOME%\run" StartMYCATAgents.bat
