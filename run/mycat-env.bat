@echo off
rem MYCAT : tous les chemins et options en un seul endroit.
rem Changer de Java, d'OpenOffice ou de memoire : modifier ici uniquement.
rem MYCAT_HOME reste C:\MYCAT : les config\*.xml et le code ont ce chemin en dur.

set "MYCAT_HOME=C:\MYCAT"
set "JAVA_EXE=C:\Program Files\Microsoft\jdk-25\bin\java.exe"
rem Le convertisseur lance "java" sans chemin pour les XML : ce Java doit etre en tete du PATH.
set "PATH=C:\Program Files\Microsoft\jdk-25\bin;%PATH%"
set "OFFICE_HOME=C:\Program Files (x86)\OpenOffice 4"

set "MEM_AGENTS=-Xmx2000m"
set "MEM_CONVERSION=-Xmx2048m"
set "MEM_SEGMENTATION=-Xmx512m"
set "MEM_STOP=-Xmx200m"

set "RMI_OPTS=-Dfile.encoding=UTF-8 -Djava.rmi.server.useCodebaseOnly=false -Djava.rmi.server.codebase=file:///C:/MYCAT/dist/myCAT.jar -Djava.security.policy=file:///C:/MYCAT/rmi.policy"
set "OFFICE_OPTS=-Doffice.home="%OFFICE_HOME%""

set "TOMCAT_SERVICE=tomcat11"
