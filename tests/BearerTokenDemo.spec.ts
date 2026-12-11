import {test,expect, request} from "@playwright/test"

test("Bearer Token Demo",async({request})=>{
   const postResponse =  await request.post("https://gorest.co.in/public/v3/users",{

    headers:{
        'Authorization':'Bearer gorest_HH5Gd6g6fofJol5AnOSaVXAXJD4TpGokac5HYmo46z12U4O3P',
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