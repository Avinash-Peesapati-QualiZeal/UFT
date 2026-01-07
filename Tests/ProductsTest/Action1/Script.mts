Option Explicit
Dim testData
LaunchApp()
Set testData = GetTestDataByRow("LoginPage", 3)
Login(testData)
ValidateProductsPage()
ValidateLeftMenuItems()
CloseBrowser()
