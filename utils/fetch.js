const GetApi = async (url) => {
    try {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                accept: "application/json",
                Authorization: `Bearer ${process.env.api_key}`,
            }
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        if (data.errors) {
            throw new Error(`API Error: ${data.errors.join(', ')}`);
        }

        return data;
    } catch (error) {
        console.error(` Network/API Error: ${error.message}`);
        throw error;
    }
}

export default GetApi;
