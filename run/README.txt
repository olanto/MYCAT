myCAT : which script to run (folder "run")
==========================================

Validated with: Windows Server 2022, Microsoft OpenJDK 25 (64-bit), Tomcat 11.0.27 (service Tomcat11),
OpenOffice 4.1.17 (32-bit).

All paths and options are in one file: mycat-env.bat
To change Java, OpenOffice, memory or the Tomcat service: edit mycat-env.bat only.
No Windows environment variable is needed (no JAVA_HOME, no PATH).

The myCAT folder is written in mycat-env.bat (MYCAT_HOME) and in the first line of each script.
The delivery package provides the scripts for C:\MYCAT (folder "scripts-for-C") and for D:\MYCAT (folder "scripts-for-D").

RUN THESE
  UPDATE and RESTART.bat          Normal update: the new documents of corpus\docs are converted,
                                  segmented and added to the index, then the agents and Tomcat restart.
  CLEAR, UPDATE and RESTART.bat   Full rebuild: erases the texts, the index and the alignment map,
                                  then rebuilds everything. To start from zero, also empty
                                  corpus\source and corpus\bad first.
  StartMYCATAgents.bat            Starts the agents (and restarts Tomcat).
  StopMYCATAgents.bat             Stops the agents.
  RESTART.bat                     Stops, then starts the agents.

CALLED BY THE SCRIPTS ABOVE (no need to run them alone)
  conversion.bat, segmentation.bat, UpdateIndexAndMap.bat, StartMYCATCMD.bat, SetFileName.bat,
  ZipData.bat, cleanLogAndSave.bat, delete conversion and segmentation.bat, delete index and map.bat

TOOLS
  SetMycatPath.bat                Writes the myCAT folder in config\*.xml and plugins\ (after a move).
  CreateIndexAndMap.bat, CreateANewTemplateDataEmpy.bat, RestoreTemplateData.bat, StartISALIVE.bat

Logs: folder "logs" of myCAT
