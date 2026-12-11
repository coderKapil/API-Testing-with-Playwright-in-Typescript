import { test, expect } from "@playwright/test"

const BASE_URL = "https://api.restful-api.dev"

test("API Request chaining Demo", async ({ request }) => {
    //Post Request- To create a product
    const postResponse = await request.post(`${BASE_URL}/objects`, {
        headers: {
            'Content-Type': 'application/json'
        },

        data: {
            "name": "Dell Testing Pro",
            "data": {
                "year": 2026,
                "price": 1000,
                "CPU model": "Intel Core i12",
                "Hard disk size": "4 TB"
            }
        }
    })

    const postResponseBody = await postResponse.json()
    //Extracting ID from the response
    const productId = postResponseBody.id
    // console.log(productId)

    //Get request for the specific product
    const getResponse = await request.get(`${BASE_URL}/objects/${productId}`)
    //validating the created product by id
    expect(getResponse.status()).toBe(200)

    //Patch request to update the product
    const patchResponse = await request.patch(`${BASE_URL}/objects/${productId}`, {
        headers: {
            'Content-Type': 'application/json'
        },

        data: {
            "name": "Dell Testing Ultra Pro",
        }
    })

    const patchResponseBody = await patchResponse.json()
    //validating update
    expect(patchResponseBody.name).toBe("Dell Testing Ultra Pro")

    //Delete Request - to validate the deletion of product
    const deleteResponse = await request.delete(`${BASE_URL}/objects/${productId}`)
    //validating deletion
    expect(deleteResponse.status()).toBe(200)

    //Confirm product not found
    const getDeleteResponse = await request.get(`${BASE_URL}/objects/${productId}`)
    //validating product not found
    expect(getDeleteResponse.status()).toBe(404);


})