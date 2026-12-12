import {test,expect, request} from "@playwright/test"

test("Bearer Token Demo",async({request})=>{
   test.skip(!process.env.GOREST_TOKEN, "Set GOREST_TOKEN to run this API test")
   const postResponse =  await request.post("https://gorest.co.in/public/v3/users",{

    headers:{
        'Authorization': `Bearer ${process.env.GOREST_TOKEN}`,
        'Accept':'application/json'
    },

    data:{
        "name":"suman",
        "email":"suman.sharma@example.com",
        "status":"active"
    }
   })
   console.log(postResponse.status())
   console.log(postResponse.statusText())
   console.log(await postResponse.json())
})