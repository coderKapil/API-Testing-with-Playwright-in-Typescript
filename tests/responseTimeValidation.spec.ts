import {test,expect} from "@playwright/test"

test("Response time validation demo",async({request})=>{
    const startTime = Date.now()//Date.now() represent current timestamps in milliseconds
    console.log(startTime)
    await request.get("https://jsonplaceholder.typicode.com/posts")
    const endTime = Date.now()
    console.log(endTime)
    const responseTime = endTime-startTime
    console.log(responseTime)
    expect(responseTime).toBeLessThan(1000)
})