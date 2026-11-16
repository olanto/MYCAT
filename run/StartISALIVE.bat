call C:\MYCAT\run\mycat-env.bat
call "%MYCAT_HOME%\run\SetFileName.bat"
cd /d "%MYCAT_HOME%"
"%JAVA_EXE%" %MEM_AGENTS% -Dfile.encoding=UTF-8 -Djava.rmi.server.useCodebaseOnly=false -Djava.rmi.server.codebase="file:///%MYCAT_URL%/dist/MoreTools.jar" -Djava.security.policy="file:///%MYCAT_URL%/rmi.policy" -classpath "./dist/MoreTools.jar" moretools.IsAlive > "%MYCAT_HOME%\logs\is_alive-%filename%.txt"
exit
