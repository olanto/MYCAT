call C:\MYCAT\run\mycat-env.bat
call  C:\MYCAT\run\SetFileName.bat
"%JAVA_EXE%" -Xmx4000m -jar "C:\MYCAT\dist\mySELFQD.jar" "C:\Users\simple\Desktop\TEST\testmyparse\small.txt" 2 8 "C:\MYCAT\config\messages\interface\initserver_en.properties" true> "C:\MYCAT\logs\mySELFQD-%filename%.txt"

