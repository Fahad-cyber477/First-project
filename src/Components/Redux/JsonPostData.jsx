import React from "react";
import { usePostDataQuery } from '../Silices/Api';

const JsonPostData = () => {
  const { data, isLoading, error } = usePostDataQuery();

  if (isLoading) return <h1>Loading...</h1>;
  if (error) return <h1>Error</h1>;

  return (
    <div>
      {data?.map((item) => (
        <h2 key={item.id}>{item.title}</h2>
      ))}
    </div>
  );
};

export default JsonPostData;
