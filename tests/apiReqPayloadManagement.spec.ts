import { test, expect, request } from "@playwright/test"
import { faker } from "@faker-js/faker"

test("Request payload management Demo", async ({ request }) => {
    //we are creating interfcae to provide type safety to the fields of userpayload body as of now no type saftey is there
    interface UserPayload {
        name: string,
        email: string,
        status?: string,//optional field
    }

    function createUserPayload(): UserPayload {
        return {
            //using faker library to generate dynamic data
            "name": faker.person.fullName(),
            "email": faker.internet.email(),
            // "status": "active"//optional field you can pass as well as ignore it 
        }
    }

    //Now userPayload object is of type UserPayload Interface
    const userPayload: UserPayload = createUserPayload()//utility function

    const postResponse = await request.post("https://gorest.co.in/public/v3/users", {

        headers: {
            'Authorization': `Bearer kindly add your own bearer token value here`,
            'Accept': 'application/json'
        },

        data: userPayload//passing object reference rather than passing the whole request body
    })
    console.log(postResponse.status())
    console.log(postResponse.statusText())
    console.log(await postResponse.json())
})