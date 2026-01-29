import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const JsonApi = createApi({
  reducerPath: "jsonApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com/",
  }),
  endpoints: (builder) => ({
    postData: builder.query({
      query: () => "posts",
    }),
  }),
});

export const { usePostDataQuery } = JsonApi;
export default JsonApi;
