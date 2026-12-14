import {test} from "@playwright/test"
import { validateStatus } from "../utility/helperFunction"

test("Validate API Status code with utility function demo",async({request})=>{
    const res1 = await request.get("https://jsonplaceholder.typicode.com/posts")
    validateStatus(res1,200)
    const res2 = await request.get("https://jsonplaceholder.typicode.com/posts")
    validateStatus(res2,200)
    const res3 = await request.get("https://jsonplaceholder.typicode.com/posts")
    validateStatus(res3,200)
    const res4 = await request.get("https://jsonplaceholder.typicode.com/posts")
    validateStatus(res4,200)
})