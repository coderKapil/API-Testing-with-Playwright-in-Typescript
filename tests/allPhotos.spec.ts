import {test,expect} from "@playwright/test"
import Ajv from "ajv"
import photos from "../schema/photos.json"

test("Array of objects Schema validation Demo",async({request})=>{
    const response = await request.get("https://jsonplaceholder.typicode.com/photos")
    const responseBody = await response.json()
    // console.log(responseBody)
    const ajv = new Ajv();
    const validate = ajv.compile(photos)
    const result  = validate(responseBody)
    expect(result).toBe(true)
})