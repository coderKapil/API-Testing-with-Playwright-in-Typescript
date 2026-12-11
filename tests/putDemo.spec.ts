import {test,expect} from "@playwright/test"

test("Put Request Demo", async ({ request }) => {
    // Path parameter
    const id = "ff808181a2289a8e01a260637abc61f4"
   const response =  await request.put(`https://api.restful-api.dev/objects/${id}`,
        {
            headers: {
                'Content-Type': 'application/json'
            },

            data: {
                name: "HP Shine",
                "data": {
                    "year": 2026,
                    "price": 1200,
                    "CPU model": "Ryzen 9 5600x",
                    "Hard disk size": "8 TB"
                }
            }
        }
    )

    //printing response after sending put request
    console.log(await response.json())
    console.log(response.status())
    //validate status code 
      expect(response.status()).toBe(200)

    //validation of response
    const responseBody = await response.json()
    expect(responseBody.name).toBe("HP Shine")
    expect(responseBody.data.year).toBe(2026)
})