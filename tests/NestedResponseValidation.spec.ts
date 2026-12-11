import { test, expect } from "@playwright/test"

test("Nested Response Validation Demo", async ({ request }) => {

    const response = await request.get("https://jsonplaceholder.typicode.com/users")

    /*
Yahan JSON.stringify() kya karega?
- responseBody: JavaScript object ko input lega.
- null: Kisi property ko filter nahi karega.
- 2: JSON ko 2 spaces indentation ke saath pretty-print karega.
    */

    const users = await response.json()

    // console.log(JSON.stringify(responseBody, null, 2))

    //for validating 100 objects you have to use for loop
    for (const user of users) {
        expect(user).toMatchObject({//Compares contents of the value with contents of expected, performing "deep equality" check. 
            id: expect.any(Number),
            name: expect.any(String),
            username: expect.any(String),
            address:{
                street:expect.any(String),
                suite:expect.any(String),
                city:expect.any(String),
                zipcode:expect.any(String),
                geo:{
                    lat:expect.any(String),
                    lng:expect.any(String)
                }
            }
            ,
            phone:expect.any(String),
            website:expect.any(String),
            company:{
                name:expect.any(String),
                //still the validation will pass bcs toMatchObject method will allow partial match 
                // catchPhrase:expect.any(String),
                // bs:expect.any(String)
            }
        })
    }

})

test.only("Nested Response Validation Demo with toEqual", async ({ request }) => {

    const response = await request.get("https://jsonplaceholder.typicode.com/users")

    /*
Yahan JSON.stringify() kya karega?
- responseBody: JavaScript object ko input lega.
- null: Kisi property ko filter nahi karega.
- 2: JSON ko 2 spaces indentation ke saath pretty-print karega.
    */

    const users = await response.json()

    // console.log(JSON.stringify(responseBody, null, 2))

    //for validating 100 objects you have to use for loop
    for (const user of users) {
        expect(user).toEqual({//Compares contents of the value with contents of expected, performing "deep equality" check.
            id: expect.any(Number),
            name: expect.any(String),
            username: expect.any(String),
            address:{
                street:expect.any(String),
                suite:expect.any(String),
                city:expect.any(String),
                zipcode:expect.any(String),
                geo:{
                    lat:expect.any(String),
                    lng:expect.any(String)
                }
            }
            ,
            phone:expect.any(String),
            website:expect.any(String),
            company:{
                name:expect.any(String),
                //now the validation will fail bcs toEqual method will do strict checks 
                // catchPhrase:expect.any(String),
                // bs:expect.any(String)
            }
        })
    }

})