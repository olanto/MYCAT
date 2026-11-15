@echo off
rem ============================================================================
rem  mycat-env.bat : the single place for myCAT paths and options.
rem
rem  Every script of this folder starts with "call mycat-env.bat", so a value
rem  changed here applies to all of them. Nothing else has to be edited, and
rem  no Windows environment variable (JAVA_HOME, PATH) has to be set.
rem  This file only sets variables: running it alone does nothing visible.
rem ============================================================================

rem --- myCAT folder -----------------------------------------------------------
rem Must stay C:\MYCAT : the files of config\ and the code use this path.
set "MYCAT_HOME=C:\MYCAT"

rem --- Java -------------------------------------------------------------------
rem The Java used by all myCAT scripts (conversion, index, agents).
rem To change Java version: install the new JDK, then change the two lines below.
set "JAVA_EXE=C:\Program Files\Microsoft\jdk-25\bin\java.exe"
rem The XML converter starts "java" without a path, so this Java is put first
rem in the PATH, for the myCAT scripts only (the system PATH is not modified).
set "PATH=C:\Program Files\Microsoft\jdk-25\bin;%PATH%"

rem --- OpenOffice -------------------------------------------------------------
rem Used to convert .doc files. Folder that contains "program\soffice.exe".
set "OFFICE_HOME=C:\Program Files (x86)\OpenOffice 4"

rem --- Memory -----------------------------------------------------------------
rem Maximum memory of each Java process (-Xmx, in MB).
rem MEM_AGENTS       index and alignment servers, running all the time.
rem                  Raise it if the corpus grows and the agents run out of memory.
rem MEM_CONVERSION   conversion of the documents to text (nightly update).
rem MEM_SEGMENTATION segmentation of the texts (nightly update).
rem MEM_STOP         small tool that stops the agents.
set "MEM_AGENTS=-Xmx2000m"
set "MEM_CONVERSION=-Xmx2048m"
set "MEM_SEGMENTATION=-Xmx512m"
set "MEM_STOP=-Xmx200m"

rem --- Technical options (do not change) --------------------------------------
rem RMI_OPTS    options of the agents: UTF-8 texts, location of myCAT.jar and of
rem             the security policy file used by the agents to talk to Tomcat.
rem OFFICE_OPTS tells the converter where OpenOffice is.
set "RMI_OPTS=-Dfile.encoding=UTF-8 -Djava.rmi.server.useCodebaseOnly=false -Djava.rmi.server.codebase=file:///C:/MYCAT/dist/myCAT.jar -Djava.security.policy=file:///C:/MYCAT/rmi.policy"
set "OFFICE_OPTS=-Doffice.home="%OFFICE_HOME%""

rem --- Tomcat -----------------------------------------------------------------
rem Name of the Tomcat Windows service. The scripts stop and start it with
rem "net stop" and "net start". Tomcat's own Java is set in the service itself.
set "TOMCAT_SERVICE=tomcat11"
