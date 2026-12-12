import {test,expect} from "@playwright/test"
import { faker } from "@faker-js/faker"

test('faker data',async({request})=>{
    test.skip(!process.env.GOREST_TOKEN, "Set GOREST_TOKEN to run this API test")
    
    const requestBody = 
    {
        "name":faker.person.fullName(),
        "email":faker.internet.email(),
        "status":"active"
    }

    const res = await request.post("https://gorest.co.in/public/v3/users",{
        headers:{
            'Authorization': `Bearer ${process.env.GOREST_TOKEN}`,
        },

        data:{
            name:requestBody.name,
            email:requestBody.email,
            status:requestBody.status
        }
    })

    const responseBody = await res.json();
    console.log(responseBody)
})