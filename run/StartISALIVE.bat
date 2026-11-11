call C:\MYCAT\run\mycat-env.bat
call C:\MYCAT\run\SetFileName.bat
cd /d "%MYCAT_HOME%"
"%JAVA_EXE%" %MEM_AGENTS% -Dfile.encoding=UTF-8 -Djava.rmi.server.useCodebaseOnly=false -Djava.rmi.server.codebase="file:///C:/MYCAT/dist/MoreTools.jar" -Djava.security.policy="file:///C:/MYCAT/rmi.policy" -classpath "./dist/MoreTools.jar" moretools.IsAlive > "%MYCAT_HOME%\logs\is_alive-%filename%.txt"
exit
