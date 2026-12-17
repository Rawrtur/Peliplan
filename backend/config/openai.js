import OpenAi  from "openai"
import { AI_API_KEY } from "./env.js"

const client = new OpenAi({
    apiKey: AI_API_KEY
});

export default client;