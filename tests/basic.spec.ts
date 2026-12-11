import {test,expect, request} from "@playwright/test"

test("Basic HTTP Request Demo",async({request})=>{
 const response = await request.get("https://jsonplaceholder.typicode.com/posts")
 console.log(await response.json())
  expect( response.status()).toBe(200)
})