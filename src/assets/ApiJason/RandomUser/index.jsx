export const getRandomUser = async () => {
    const res = await fetch ("https://randomuser.me/api/",{
        method: 'GET',
    });

    return await res.json()
}