import {test,expect} from "@playwright/test"
import {Post} from "../types/postInterface"

test("TS Interface in API Testing Demo",async({request})=>{
    const response = await request.get("https://jsonplaceholder.typicode.com/posts")
    //validating the status code of the api response.
     expect(response.status()).toBe(200)

     //whole response converted into json format
    const posts:Post[] = await response.json()

    //validating 100 of records and its datatype in one go
    for(const post of posts){
        expect(typeof post.userId).toBe('number')
        expect(typeof post.id).toBe('number')
        expect(typeof post.title).toBe('string')
        expect(typeof post.body).toBe('string')
    }
})