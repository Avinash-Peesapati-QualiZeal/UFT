Option Explicit
Dim testData
LaunchApp()
Set testData = GetTestDataByRow("LoginPage", 2)
Login(testData)
ValidateInvalidLogin()
CloseBrowser()
