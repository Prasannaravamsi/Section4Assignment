const {Page,expect}=require("@playwright/test")

export async function login(page, email, password){
    await page.locator("input#email").fill(email)
    await page.locator("input#password").fill(password)
    await page.locator("button:has-text('Sign In')").click()
    await expect(page.locator("nav")).toBeVisible()
}
module.exports={login}

