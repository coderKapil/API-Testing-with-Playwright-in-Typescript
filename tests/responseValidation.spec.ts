import { test, expect, request } from "@playwright/test"

test("API Response Validation for single object in response Demo", async ({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/1")
    const responseBody = await response.json() //response.json() -> it will return the json representation of response
    //this is for a single object when you want to validate the response body type or the value
    expect(responseBody).toMatchObject({//Compares contents of the value with contents of expected, performing "deep equality" check. 
        userId: expect.any(Number),
        id: expect.any(Number),
        title: expect.any(String),
        body: expect.any(String),
    })
})

test.only("API Response Validation for Array of 100 objects in response Demo", async ({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/")
    const responseBody = await response.json() //response.json() -> it will return the json representation of response

    expect(Array.isArray(responseBody)).toBeTruthy()//that is that the response body is array or not
    expect(responseBody).toHaveLength(100)//this will check the response array have 100 objects or not
    //for validating 100 objects you have to use for loop
    for (const post of responseBody) {
        expect(post).toMatchObject({//Compares contents of the value with contents of expected, performing "deep equality" check. 
            userId: expect.any(Number),
            id: expect.any(Number),
            title: expect.any(String),
            body: expect.any(String),
        })
    }
})