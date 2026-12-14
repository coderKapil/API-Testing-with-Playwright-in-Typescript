import { test, expect, request } from "@playwright/test"

test("GET Request along with Query param", async ({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/",
        {
            params: {

                id: '1'

            }
        }
    )


    console.log(await response.json())
})