import { test, expect } from "@playwright/test";

const BASE_URL = "https://api.restful-api.dev";

test.describe("API Request Chaining", () => {
  test("Create, validate, patch, delete, and validate object deletion", async ({ request }) => {
    // 1. Create an object using POST
    const postResponse = await request.post(`${BASE_URL}/objects`, {
      data: {
        name: "Dell Testing Pro",
        data: {
          year: 2026,
          price: 1000,
          "CPU model": "Intel Core i12",
          "Hard disk size": "4 TB",
        },
      },
    });

    expect(postResponse.status()).toBe(200);
    const postBody = await postResponse.json();
    expect(postBody.id).toBeTruthy();
    const objectId = postBody.id as string;

    // 2. Validate the created object using GET with the id path parameter
    const getCreatedResponse = await request.get(`${BASE_URL}/objects/${objectId}`);

    expect(getCreatedResponse.status()).toBe(200);
    const createdObject = await getCreatedResponse.json();
    expect(createdObject.id).toBe(objectId);
    expect(createdObject.name).toBe("Dell Testing Pro");

    // 3. Apply a partial update using PATCH
    const patchResponse = await request.patch(`${BASE_URL}/objects/${objectId}`, {
      data: {
        name: "Dell Testing Ultra Pro",
      },
    });

    expect(patchResponse.status()).toBe(200);
    const patchedObject = await patchResponse.json();
    expect(patchedObject.id).toBe(objectId);
    expect(patchedObject.name).toBe("Dell Testing Ultra Pro");

    // 4. Delete the object using DELETE
    const deleteResponse = await request.delete(`${BASE_URL}/objects/${objectId}`);

    expect(deleteResponse.status()).toBe(200);

    // 5. Validate object deletion using GET with the id path parameter
    const getDeletedResponse = await request.get(`${BASE_URL}/objects/${objectId}`);

    expect(getDeletedResponse.status()).toBe(404);
  });
});
