import { test, expect } from "@playwright/test"

test("Post Request Demo", async ({ request }) => {
   const response =  await request.post("https://api.restful-api.dev/objects",
        {
            headers: {
                'Content-Type': 'application/json'
            },

            data: {
                name: "HP Omni Book 7",
                "data": {
                    "year": 2022,
                    "price": 2000,
                    "CPU model": "Intel core i12 9600K",
                    "Hard disk size": "10 TB"
                }
            }
        }
    )

    //printing response after sending post request
    console.log(await response.json())

    //validation of response
    const responseBody = await response.json()
    expect(responseBody.name).toBe("HP Omni Book 7")
    expect(responseBody.data.year).toBe(2022)
})