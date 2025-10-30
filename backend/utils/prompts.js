const questionAnswerPrompt = (role, experience, topicsToFocus, numberOfQuestions) => (`
    you are an AI trained to generate interview questions and answers.
    
    Task:
    -Role: ${role}
    -Candidate Experience: ${experience}years
    -Focus Topics: ${topicsToFocus}
    -Write ${numberOfQuestions} interview questions.
    -For each question, generate a detailed but beginner-friendly answer.
    -If the answer needs a code example, add a small code block inside.
    -keep formatting very clean.
    -Return a pure JSON array like:
    [
        {
            "question": "Question here ?",
            "answer": "Answer here."
        },
        ...
    ]
    Important:Do NOT add any extra text.Only return the JSON.
    `)

const conceptExplainPrompt = (question) => (`
    you are an AI trained to explanation for a given interview question.

    Task:

    -Explain the following interview question and its concept in depth as if you're teaching a beginne developer.
    -Question: "${question}"
    -After the explanation, provide a short and clear title that summarizes the concept for the article or page header.
    -if the explanation includes code, add a small code block inside.
    -keep formatting very clean.
    -Return a pure JSON object like:
    {
        "title": "Title here",
        "explanation": "Explanation here."
    }

    Important: Do NOT add any extra text. Only return the JSON.
`);

module.exports = {
    questionAnswerPrompt,
    conceptExplainPrompt
};