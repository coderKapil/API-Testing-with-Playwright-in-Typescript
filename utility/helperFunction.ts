import {expect} from "@playwright/test"

export function validateStatus(response:any,expectedStatusCode:number){
    expect(response.status()).toBe(expectedStatusCode)
}