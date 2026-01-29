export const getusers = async () => {
    const responce = await fetch ('https://jsonplaceholder.typicode.com/users', {
        method :'GET'
    });
    return await responce.json
};