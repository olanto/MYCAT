C:
cd C:\MYCAT\corpus
rmdir txt /s /q
mkdir txt
xcopy /S C:\MYCAT\template\txt C:\MYCAT\corpus\txt
rem rmdir source /s /q
rem mkdir source
rem rmdir bad /s /q
rem mkdir bad
cd C:\MYCAT
rmdir TEMP /s /q
mkdir TEMP
rmdir logs /s /q
mkdir logs
