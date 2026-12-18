import { test, expect, APIResponse } from "@playwright/test"
import { request } from "node:http"

interface USER {
    id: number,
    name: string,
    username: string,
    email: string
}

interface POST {
    id: number,
    title: string,
    body: string
}

//To avoid these two function we can create a single generic function that will manage its type based on the api response
async function getAPIResponse<T>(response: APIResponse): Promise<T> {
    return await response.json() as T//it will return the response what type of repsonse it is actually 
}

//These two functions are responsible for reading the reponse of our API

// async function getUserResponse(response:APIResponse):Promise<USER>{
//     return await response.json() as USER
// }

// async function getPostResponse(response:APIResponse):Promise<POST>{
//     return await response.json() as POST
// }

test("User API", async ({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/users/1")
    const user = await getAPIResponse<USER>(response)//here i am defining the type that i am calling this function for the USER Type
    console.log(user.id)
    console.log(user.name)
    console.log(user.username)
    console.log(user.email)
})

test("Post API", async ({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/1")
const post: any = await getAPIResponse<POST>(response)//here i am defining the type that i am calling this function for the POST Type
    console.log(post.id)
    console.log(post.title)
    console.log(post.body)
})