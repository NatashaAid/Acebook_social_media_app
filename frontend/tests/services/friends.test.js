import createFetchMock from "vitest-fetch-mock";
import { beforeEach, describe, expect, vi } from "vitest";
import { getFriendRequests, sendFriendRequest, getAllFriends } from "../../src/services/friends";


const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;


createFetchMock(vi).enableMocks();

describe("friend_request service", () => {
    beforeEach(()=>{
        fetch.resetMocks()
    })
    describe("getFriendRequests", () => {
        test("includes a token with its request", async () => {
        fetch.mockResponseOnce(JSON.stringify({ friend_requests: [], token: "newToken" }), {
            status: 200,
        });

        const userId ="123"

        await getFriendRequests("testToken",userId);

   
        const fetchArguments = fetch.mock.lastCall;
        const url = fetchArguments[0];
        const options = fetchArguments[1];

        expect(url).toEqual(`${BACKEND_URL}/users/${userId}/friend-requests`);
        expect(options.method).toEqual("GET");
        expect(options.headers["Authorization"]).toEqual("Bearer testToken");
        });

        test("rejects with an error if unauthorized (401)", async () => {
        fetch.mockResponseOnce(JSON.stringify({ message: "Unauthorized" }), { status: 401 });

        await expect(getFriendRequests("badToken", "123"))
            .rejects.toThrow("Unauthorized — please log in again.");
        });

        test("rejects with an error if user not found (404)", async () => {
        fetch.mockResponseOnce(JSON.stringify({ message: "Not found" }), { status: 404 });

        await expect(getFriendRequests("testToken", "999"))
            .rejects.toThrow("User with ID 999 not found");
        });

        test("rejects with an error if status is not 200", async () => {
        fetch.mockResponseOnce(JSON.stringify({ message: "Something went wrong" }), { status: 500 });

        await expect(getFriendRequests("testToken", "123"))
            .rejects.toThrow("Failed to fetch friend requests: 500");
        });

        test("returns data when response is successful", async () => {
        const mockData = { friend_requests: [{ id: 1, status: "pending" }], token: "newToken" };

        fetch.mockResponseOnce(JSON.stringify(mockData), { status: 200 });

        const data = await getFriendRequests("testToken", "123");

        expect(data).toEqual(mockData);
        });
    });

  
    describe("sendFriendRequest", () => {
        test("sends a POST request with the correct body and headers", async () => {
        fetch.mockResponseOnce(
            JSON.stringify({ message: "Friend request sent", friend_request: {} }),
            { status: 201 }
        );

        const token = "testToken";
        const user_id = 1;
        const receiver_id = 2;

        await sendFriendRequest(token, user_id, receiver_id);

        const fetchArguments = fetch.mock.lastCall;
        const url = fetchArguments[0];
        const options = fetchArguments[1];

        expect(url).toEqual(`${BACKEND_URL}/users/${user_id}/friend-requests`);
        expect(options.method).toBe("POST");
        expect(options.headers["Authorization"]).toBe(`Bearer ${token}`);
        });

        test("throws an error if unauthorized (401)", async () => {
        fetch.mockResponseOnce(JSON.stringify({ error: "Unauthorized" }), {
            status: 401,
        });

        await expect(sendFriendRequest("badToken", 1, 2)).rejects.toThrow(
            "Unauthorized — please log in again."
        );
        });

        test("throws an error if user not found (404)", async () => {
        fetch.mockResponseOnce(JSON.stringify({ error: "Not found" }), {
            status: 404,
        });

        await expect(sendFriendRequest("testToken", 1, 2)).rejects.toThrow(
            "User with ID 1 not found"
        );
        });

        test("throws an error if status not 201", async () => {
        fetch.mockResponseOnce(
            JSON.stringify({ error: "Bad Request" }),
            { status: 400 }
        );

        await expect(sendFriendRequest("testToken", 1, 2)).rejects.toThrow(
            "Failed to send friend request: 400"
        );
        });

        test("returns data if request is successful", async () => {
        const mockData = { message: "Friend request sent", token: "newToken" };

        fetch.mockResponseOnce(JSON.stringify(mockData), { status: 201 });

        const result = await sendFriendRequest("testToken", 1, 2);

        expect(result).toEqual(mockData);
        });
    });
    });

describe("friends service", ()=>{
    beforeEach(()=>{
        fetch.resetMocks()
    })
    describe("getAllFriends", ()=>{
        test("includes a token with its request", async ()=>{
            fetch.mockResponseOnce(JSON.stringify({friends: [], token: "newToken"}),{
                status:200
            });
            const userId= "123"
            
            await getAllFriends("testToken", userId);


        const fetchArguments = fetch.mock.lastCall;
        const url = fetchArguments[0];
        const options = fetchArguments[1];

        expect(url).toEqual(`${BACKEND_URL}/users/${userId}/friends`);
        expect(options.method).toEqual("GET");
        expect(options.headers["Authorization"]).toEqual("Bearer testToken");
        })
    })
    test("rejects with an error if unauthorized (401)", async () => {
        fetch.mockResponseOnce(JSON.stringify({ message: "Unauthorized" }), { status: 401 });

        await expect(getAllFriends("badToken", "123"))
            .rejects.toThrow("Unauthorized — please log in again.");
        });

        test("rejects with an error if user not found (404)", async () => {
        fetch.mockResponseOnce(JSON.stringify({ message: "Not found" }), { status: 404 });

        await expect(getAllFriends("testToken", "999"))
            .rejects.toThrow("User not found");
        });

        test("rejects with an error if status is not 200", async () => {
        fetch.mockResponseOnce(JSON.stringify({ message: "Something went wrong" }), { status: 500 });

        await expect(getAllFriends("testToken", "123"))
            .rejects.toThrow("Failed to fetch friends: 500");
        });

        test("returns data when response is successful", async () => {
        const mockData = { friend_requests: [{ id: 1, status: "pending" }], token: "newToken" };

        fetch.mockResponseOnce(JSON.stringify(mockData), { status: 200 });

        const data = await getAllFriends("testToken", "123");

        expect(data).toEqual(mockData);
        });
    });



    


    