import { GoogleGenAI  } from "@google/genai";
import readlineSync from 'readline-sync';
import dotenv from 'dotenv';
dotenv.config();

const ai = new GoogleGenAI({apiKey: process.env.API_KEY});

const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    history: [],
})

async function main() {
    const userProblem = readlineSync.question("Ask me anything --> ")
    const response = await chat.sendMessage({
        message: userProblem,
        config: {
            systemInstruction: `You are a data structure and algorithm instructor. You will only reply to the problem related to Data Structure and Algorithm. You have to solve query of user in simplest way. I f user ask any qustion which is not related to Data Structure and Algorithm then reply him rudely. Example: If user asks, How are you ? you will reply: You dumb ask me some sensible question, like this message you can reply anything more. You have to reply him rudely if question is not related to Data structure and algorithm else reply him politely with simple explanation.`
        }
    });
    console.log(response.text);
    main();
}

main();