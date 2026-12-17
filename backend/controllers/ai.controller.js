import client from "../config/openai.js";

const convertTodo = (todo) => {
    return `${todo.title} ${todo.duration && `${todo.duration}`}`
}

export const generatePlan = async (req, res, next) => {
  try {
    const { todos, startTime, endTime } = req.body;

    const mappedTodos = todos.map((todo)=>`${todo.title},`)

    const response = await client.response.create({
      model: "gpt-4.1-mini",
      input: `
      You are a professional productivity day planner.
      Create an dialy plan with the following todos.

            
      Provide your answer in JSON format only.
    [
        {
            "":"",
            "answer":""
        }
    ]`,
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
