import {test,expect} from "@playwright/test"
import Ajv from "ajv"
import singlePost from "../schema/singlePost.json"

test("Schema validation Demo",async({request})=>{
  const response = await request.get("https://jsonplaceholder.typicode.com/posts/1")
  const responseBody = await response.json()

  const ajv = new Ajv()
  const validate = ajv.compile(singlePost)//compiling the schema
  const result = validate(responseBody)//validating the schema with actual response body
  console.log(result)
  expect(result).toBe(true)
})