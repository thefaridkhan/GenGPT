import "dotenv/config";

const getGenAiResponse = async (message) => {

    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            contents: [
                {
                    parts: [
                        {
                            text: message
                        }
                    ]
                }
            ]
        })
    };

    try {

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${process.env.API_KEY}`,
            options
        );

        if (!response.ok) {
            throw new Error(`Gemini API Error: ${response.statusText}`);
        }

        const data = await response.json();

        return data.candidates[0].content.parts[0].text;

    } catch (error) {
        console.log(error.message);
        return error.message;
    }
};

export default getGenAiResponse;