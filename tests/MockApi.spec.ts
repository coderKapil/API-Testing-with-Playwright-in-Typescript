import {test,expect} from "@playwright/test"


test("Mock Api Demo",async({page})=>{
    await page.route("https://demo.playwright.dev/api-mocking/api/v1/fruits",async route=>{
        //fake response created by us
        const json = [{name: "Playwright By Kapil",id:101},
                      {name: "Api Testing By Kapil",id:102},
                      {name: "Selenium By Kapil",id:103},
        ]
        await route.fulfill({json})
    })
await page.goto("https://demo.playwright.dev/api-mocking/")
await page.waitForTimeout(4000)
})