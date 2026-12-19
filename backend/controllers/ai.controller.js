import client from "../config/openai.js";

/**
 * 
 * @param {{title:string, startTime:string, endTime:string, duration:number}} todo 
 * @returns string format for readable ai prompt
 */
const convertTodo = (todo) => {
    if (todo.duration) return `${todo.title} ${todo.duration/60000}min`
    if (todo.startTime && todo.endTime) return `${todo.title} from ${todo.startTime} to ${todo.endTime}`
    return `${todo.title}`
}

export const generatePlan = async (req, res, next) => {
  try {
    const { todos, startTime, endTime } = req.body;

    const mappedTodos = todos.map((todo)=>`${convertTodo(todo)}\n`)

    const prompt = `
You are a professional productivity day planner.
Create an dialy plan with the following todos:
${mappedTodos}
Please follow these rules:
- Stick to the times given
- Take breaks now and then (to rest or eat)
- the first task starts at ${startTime}
- the day must be finished before ${endTime}
Provide your answer in JSON format only.
    [
        {
            start: Date,
            end: Date,
            task: string
        }
    ]`


    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
    });

    if (!response || response.error) {
      return res.status(400).json({
        success: false,
        message: response.error | "Ai failed to generate.",
      });
    }

    const object = response.output_text
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();

    res.status(200).json({
      success: true,
      message: "Generated successfully.",
      data: JSON.parse(object),
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
