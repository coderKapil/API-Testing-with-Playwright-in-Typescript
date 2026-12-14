import {test,expect} from "@playwright/test"
import Ajv from "ajv"
import nestedTestSchema from "../schema/nestedTestSchema.json"

test("Array of objects with nesting Schema validation Demo",async({request})=>{
    const response = await request.get("https://jsonplaceholder.typicode.com/users")
    const responseBody = await response.json()
    // console.log(responseBody)
    const ajv = new Ajv();
    const validate = ajv.compile(nestedTestSchema)
    const result  = validate(responseBody)
    expect(result).toBe(true)
})