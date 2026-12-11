import {test,expect, request} from "@playwright/test"

test("Head Method Demo",async({request})=>{
   const response = await request.head("https://jsonplaceholder.typicode.com/posts")
   console.log(response)
   console.log(response.status())//for extracting status code 200
   console.log(response.statusText())//for extracting OK
console.log(response.headers()['content-type'])//for extracting particular value we have to provide the Key here we want content-type
   console.log(response.headers()['server'])//cloudflare
   //Returns the text representation of response body it will print nothing because resp body is not coming for head request
   console.log(await response.text())
})