import { test, expect, request } from "@playwright/test"

const APIBASEURL = "https://api.github.com"
const UIBASEURL = "https://github.com/coderKapil?tab=repositories"
const REPONAME = "UIPLUSAPI"

test.describe("Combine UI and API testing Demo", () => {
//Creating repository with the help of Github API Post request
    test('Create Repository using API', async ({ request }) => {
        test.skip(!process.env.GITHUB_TOKEN, "Set GITHUB_TOKEN to run this API test")
        await request.post(`${APIBASEURL}/user/repos`,{
            headers:{
                "Accept": "application/vnd.github+json",
                "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`,
                "X-GitHub-Api-Version": "2026-03-10"
            },

            data:{
                'name': `${REPONAME}`,
                'description':"This is a testing repository for tetsing UI and API Testing"
            }
        })
    })
//Validating Repository is created with the help of UI Validation
    test("UI Validation",async({page})=>{
        await page.goto(`${UIBASEURL}`)
        //capturing screenshot when page opens to see the created repository on the page
        await page.screenshot({path:'ui-api.png'})
        const repoName = await page.locator(".wb-break-all a").first().textContent()
        expect(repoName?.trim()).toBe(`${REPONAME}`)
    })

})