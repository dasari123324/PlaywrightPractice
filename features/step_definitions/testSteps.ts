import { Given,When,Then } from "@cucumber/cucumber";
import {expect} from "@playwright/test"
import { loginPage } from "../PoM/loginpage";

let loginpage : loginPage

Given('When the User navigates to the Website.', async function ({page}) {
    loginpage = new loginPage(page);
    await loginpage.goto();

  });

  When('Enters the Username & Password as {string} and {string}', async function (Username:string,Password:string) {
    await loginpage.enterDetails(Username,Password);
  });

  When('Clicks on the Login Button', async function () {
    await loginpage.clickLogin();
  });

  Then('The Dashboard Page appears', function () {
    console.log(loginpage.checkDashboard());
<<<<<<< HEAD
  });
=======
  });

  // git repo testing
>>>>>>> 528fec1 (Hello)
