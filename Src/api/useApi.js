
// import apiClient from "./apiClient"

// export const getUsers=async()=>{
//     const response=await
// apiClient.get("/todos")
// return response.data
// }
import apiClient from "./apiClient"

export const getUsers=async()=>{
    const response=await
    apiClient.get("/todos")
    return response.data

}