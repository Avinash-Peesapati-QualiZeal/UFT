Option Explicit
Dim testData
LaunchApp()
Set testData = GetTestDataByRow("LoginPage", 3)
Login(testData)
ValidateProductsPage()
Set testData = GetTestDataByRow("ProductsPage", 2)
AddProductstoCart(testData("NoOfProducts"))
CompletePurchase(testData)
CloseBrowser()
