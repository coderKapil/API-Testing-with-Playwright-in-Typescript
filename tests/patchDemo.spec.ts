import { test, expect } from "@playwright/test"

test("Patch Request Demo", async ({ request }) => {
    // Path parameter
    const id = "ff808181a2289a8e01a260637abc61f4"
    const response = await request.patch(`https://api.restful-api.dev/objects/${id}`,
        {
            headers: {
                'Content-Type': 'application/json'
            },

            data: {
                name: "HP Shine Bright",
            }
        }
    )

    //printing response after sending Patch request
    console.log(await response.json())
    console.log(response.status())
    //validate status code 
    expect(response.status()).toBe(200)

    //validation of response
    const responseBody = await response.json()
    expect(responseBody.name).toBe("HP Shine Bright")
    expect(responseBody.data.price).toBe(1200)
})