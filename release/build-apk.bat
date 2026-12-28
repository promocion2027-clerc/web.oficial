@echo off
setlocal
set "RELEASE=%~dp0"
for %%I in ("%RELEASE%..") do set "ROOT=%%~fI"
set "PROJECT=%RELEASE%android"

if not defined ANDROID_HOME set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
if not defined JAVA_HOME if exist "%ProgramFiles%\Android\Android Studio\jbr\bin\java.exe" set "JAVA_HOME=%ProgramFiles%\Android\Android Studio\jbr"

if not defined JAVA_HOME (
  echo JDK 17 is required. Install Android Studio or set JAVA_HOME.
  exit /b 1
)
if not exist "%JAVA_HOME%\bin\java.exe" (
  echo JAVA_HOME does not contain bin\java.exe.
  exit /b 1
)
"%JAVA_HOME%\bin\java.exe" -version 2>&1 | findstr /C:"17."
if errorlevel 1 (
  echo JDK 17 is required to build this app.
  exit /b 1
)
if not exist "%ANDROID_HOME%\platforms\android-35\android.jar" (
  echo Android SDK Platform 35 is missing. Install it with Android Studio.
  exit /b 1
)

set "ANDROID_SDK_ROOT=%ANDROID_HOME%"
set "ANDROID_ASSETS=%PROJECT%\app\src\main\assets"
set "IMAGE_ASSETS=%ANDROID_ASSETS%\assets\images"
set "RELEASE_ASSETS=%ANDROID_ASSETS%\release"
if not exist "%IMAGE_ASSETS%" mkdir "%IMAGE_ASSETS%"
if not exist "%RELEASE_ASSETS%\icons" mkdir "%RELEASE_ASSETS%\icons"
if not exist "%PROJECT%\app\src\main\res\drawable-nodpi" mkdir "%PROJECT%\app\src\main\res\drawable-nodpi"

copy /Y "%ROOT%\index.html" "%ANDROID_ASSETS%\index.html" >nul
if errorlevel 1 exit /b 1
copy /Y "%RELEASE%index.html" "%RELEASE_ASSETS%\index.html" >nul
if errorlevel 1 exit /b 1
copy /Y "%RELEASE%styles.css" "%RELEASE_ASSETS%\styles.css" >nul
if errorlevel 1 exit /b 1
copy /Y "%RELEASE%app.js" "%RELEASE_ASSETS%\app.js" >nul
if errorlevel 1 exit /b 1
copy /Y "%RELEASE%pwa.js" "%RELEASE_ASSETS%\pwa.js" >nul
if errorlevel 1 exit /b 1
copy /Y "%RELEASE%manifest.webmanifest" "%RELEASE_ASSETS%\manifest.webmanifest" >nul
if errorlevel 1 exit /b 1
xcopy "%RELEASE%icons\*" "%RELEASE_ASSETS%\icons\" /E /I /Y >nul
if errorlevel 1 exit /b 1
xcopy "%ROOT%\assets\images\*" "%IMAGE_ASSETS%\" /E /I /Y >nul
if errorlevel 1 exit /b 1
copy /Y "%RELEASE%icons\icon-192.png" "%PROJECT%\app\src\main\res\drawable-nodpi\ic_launcher.png" >nul
if errorlevel 1 exit /b 1

pushd "%PROJECT%"
call gradlew.bat --no-daemon assembleDebug
if errorlevel 1 (
  popd
  exit /b 1
)
popd

copy /Y "%PROJECT%\app\build\outputs\apk\debug\app-debug.apk" "%TEMP%\CLERC-Recuerdos-v1.2.0.apk" >nul
if errorlevel 1 exit /b 1
echo Android APK created at:
echo %TEMP%\CLERC-Recuerdos-v1.2.0.apk
