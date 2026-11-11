call C:\MYCAT\run\mycat-env.bat
call C:\MYCAT\run\SetFileName.bat
cd /d "%MYCAT_HOME%"
"%JAVA_EXE%" %MEM_SEGMENTATION% -jar "%MYCAT_HOME%\dist\LineSegmentation.jar" > "%MYCAT_HOME%\logs\v-cats_segmentation_logs-%filename%.txt"
