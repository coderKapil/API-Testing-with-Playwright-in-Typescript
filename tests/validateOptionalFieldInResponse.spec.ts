import {test,expect, request} from "@playwright/test"

test("Validate optional fields in JSON response",async({request})=>{
    const response = await request.get("https://api.restful-api.dev/objects")

    const responseBody = await response.json()

    for(const item of responseBody){
        if('data' in item && item.data!=null){
            if('year' in item.data){
                console.log(item.data.year)
                expect(typeof item.data.year).toBe('number')
            }
        }
    }

})

test.only("Validate optional Price fields in JSON response",async({request})=>{
    const response = await request.get("https://api.restful-api.dev/objects")

    const responseBody = await response.json()

    for(const item of responseBody){
        //if data field is present in the object and also the data field is not null in the object
        if('data' in item && item.data!=null){
            //if PRice optional field is present in data 
            if('Price' in item.data){
                console.log(item.data.Price)//print the value of price
                expect(typeof item.data.Price).toBe('string')//validate the type of price value inside data is string
            }
        }
    }

})