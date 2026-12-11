import { test, expect } from "@playwright/test"

test("Delete Request Demo", async ({ request }) => {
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

    const responseBody = await response.json()
    const objectId = responseBody.id
    console.log(objectId)

    const deleteResponse = await request.delete(`https://api.restful-api.dev/objects/${objectId}`)
    //prinitng delete response
    console.log(await deleteResponse.json())
    //validating status code after delete request
    expect(deleteResponse.status()).toBe(200)

})