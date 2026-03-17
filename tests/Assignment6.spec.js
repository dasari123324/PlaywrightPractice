import {test,expect,request} from "@playwright/test"
import mockData from './api_Data.json' assert { type: "json" };
import Ajv from "ajv";



test("API Testing", async()=>{

let token;
const randomEmail = `test${Date.now()}@gmail.com`;
const userData = {...mockData.UserDetails,email: randomEmail};      // override email only



    await test.step("Registering a User with API", async()=>{
        const apiContext = await request.newContext();
        const response = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/register",
            {
                data:userData
            }
        );
        const responsejson = await response.json();
        token = responsejson.token
        expect.soft(responsejson.success).toBeTruthy();
        expect.soft(response.status()).toBe(201);
        console.log(token);
        console.log(responsejson)

        const schema = {
            "type": "object",
            "properties": {
              "success": {
                "type": "boolean"
              },
              "token": {
                "type": "string"
              },
              "user": {
                "type": "object",
                "properties": {
                  "id": {
                    "type": "integer"
                  },
                  "email": {
                    "type": "string"
                  }
                },
                "required": [
                  "id",
                  "email"
                ]
              }
            },
            "required": [
              "success",
              "token",
              "user"
            ]
          }

        const ajv = new Ajv;
        const validate = ajv.compile(schema);
        const valid = validate(responsejson);
        expect(valid).toBe(true);

        const valid2 = await schemaValidator(responsejson,schema);
        expect(valid2).toBeTruthy();
    });

    await test.step("Logging in via API",async()=>{
        const apiContext = await request.newContext();
        const response = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",
            {
                data: userData
            }
        )

        expect(response.status()).toBe(200);
        const responseJson = await response.json();
        console.log(responseJson)
        console.log(responseJson.token)
        console.log(responseJson.status)
        console.log(responseJson.user.email);
        expect(responseJson.user.email).toBe(userData.email)
    });

    await test.step("Get the current authenticated User",async()=>{
        const apiContext = await request.newContext();
        const response = await apiContext.get("https://api.eventhub.rahulshettyacademy.com/api/auth/me",
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    accept: "application/json"
            }
    });
        const responseJson = await response.json();
        console.log(responseJson)
    });
}); 

function schemaValidator(responseJson,Schema)
{
    const ajv = new Ajv;
    const validate = ajv.complile(Schema)
    const valid = validate(responseJson)
    return valid;
}