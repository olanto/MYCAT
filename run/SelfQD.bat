call C:\MYCAT\run\mycat-env.bat
call "%MYCAT_HOME%\run\SetFileName.bat"
"%JAVA_EXE%" -Xmx4000m -jar "%MYCAT_HOME%\dist\mySELFQD.jar" "C:\Users\simple\Desktop\TEST\testmyparse\small.txt" 2 8 "%MYCAT_HOME%\config\messages\interface\initserver_en.properties" true> "%MYCAT_HOME%\logs\mySELFQD-%filename%.txt"

