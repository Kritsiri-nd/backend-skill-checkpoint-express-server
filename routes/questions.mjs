import { Router } from "express";
import connectionPool from "../utils/db.mjs";
import { validationAnswerLength, validationQuestionData } from "../middlewears/question.validation.mjs";
const questionRouter = Router();

questionRouter.post("/", [validationQuestionData], async (req, res) => {
  const newQuestions = { ...req.body };

  try {
    await connectionPool.query(
      `insert into questions (
      title,
      description,
      category)
      values ($1,$2,$3)`,
      [newQuestions.title, newQuestions.description, newQuestions.category]
    );
  } catch (err) {
    console.error("Insert Error:", err);
    return res.status(500).json({
      message: "Unable to create question.",
    });
  }
  return res.status(201).json({
    message: "Question created successfully.",
  });
});

questionRouter.get("/", async (req, res) => {
  let results;
  try {
    results = await connectionPool.query(`select * from questions`);
    return res.status(200).json({
      data: results.rows,
    });
  } catch (err) {
    console.error("Insert Error:", err);
    return res.status(500).json({
      message: "Unable to fetch questions.",
    });
  }
});

questionRouter.get("/:questionId", async (req, res) => {
  const questionIdFromClient = req.params.questionId;
  let results;

  try {
    results = await connectionPool.query(
      `select * from questions where id=$1`,
      [questionIdFromClient]
    );
    if (!results.rows[0]) {
      return res.status(404).json({
        message: "Question not found.",
      });
    }
    return res.status(200).json({
      data: results.rows[0],
    });
  } catch (err) {
    console.error("Insert Error:", err);
    return res.status(500).json({
      message: "Unable to fetch questions.",
    });
  }
});

questionRouter.put("/:questionId", async (req, res) => {
  const questionIdFromClient = req.params.questionId;
  const updateQuestion = { ...req.body };
  let results;
  if (
    !updateQuestion.title ||
    !updateQuestion.description ||
    !updateQuestion.category
  ) {
    return res.status(400).json({
      message: "Invalid request data.",
    });
  }
  try {
    results = await connectionPool.query(
      `update questions set
      title = $2,
      description = $3,
      category = $4
      where id = $1
      RETURNING *;`,
      [
        questionIdFromClient,
        updateQuestion.title,
        updateQuestion.description,
        updateQuestion.category,
      ]
    );

    if (!results.rows[0]) {
      return res.status(404).json({
        message: "Question not found.",
      });
    }
    return res.status(200).json({
      message: "Question updated successfully.",
    });
  } catch (err) {
    console.error("Insert Error:", err);
    return res.status(500).json({
      message: "Unable to fetch questions.",
    });
  }
});

questionRouter.delete("/:questionId", async (req, res) => {
  const questionIdFromClient = req.params.questionId;
  let results;
  try {
    results = await connectionPool.query(
      `delete from questions where id = $1 RETURNING *;`,
      [questionIdFromClient]
    );
    if (!results.rows[0]) {
      return res.status(404).json({
        message: "Question not found.",
      });
    }
    return res.status(200).json({
      message: "Question post has been deleted successfully.",
    });
  } catch (err) {
    console.error("Insert Error:", err);
    return res.status(500).json({
      message: "Unable to delete question.",
    });
  }
});

questionRouter.get("/search/find", async (req, res) => {
  const title = req.query.title || "";
  const category = req.query.category || "";

  if (!title && !category) {
    return res.status(400).json({
      message: "Invalid request data.",
    });
  }

  try {
    const results = await connectionPool.query(
      `
      SELECT *
      FROM questions
      WHERE ($1 = '' OR LOWER(title) LIKE '%' || LOWER($1) || '%')
        AND ($2 = '' OR LOWER(coalesce(category, '')) LIKE '%' || LOWER($2) || '%')
      `,
      [title, category]
    );

    return res.status(200).json({
      data: results.rows,
    });
  } catch (err) {
    console.error("Insert Error:", err);
    return res.status(500).json({
      message: err.message,
    });
  }
});

questionRouter.post("/:questionId/answers",[validationAnswerLength] ,async (req, res) => {
  const questionIdFromClient = req.params.questionId;
  const newAnswer = { ...req.body };
  let results;
  if (!newAnswer.content) {
    return res.status(400).json({
      message: "Invalid request data.",
    });
  }
  try {
    results = await connectionPool.query(
      `select * from questions where id =$1`,
      [questionIdFromClient]
    );
    if (!results.rows[0]) {
      return res.status(404).json({
        message: "Question not found.",
      });
    }
    await connectionPool.query(
      `insert into answers 
      (question_id,content)
      values ($1,$2)`,
      [questionIdFromClient, newAnswer.content]
    );
    return res.status(201).json({
      message: "Answer created successfully.",
    });
  } catch (err) {
    console.error("Insert Error:", err);
    return res.status(500).json({
      message: "Unable to create answers.",
    });
  }
});

questionRouter.get("/:questionId/answers", async (req, res) => {
  const questionIdFromClient = req.params.questionId;
  let results;
  let showAnswer;
  try {
    results = await connectionPool.query(
      `select id from questions where id = $1`,
      [questionIdFromClient]
    );
    if (!results.rows[0]) {
      return res.status(404).json({
        message: "Question not found.",
      });
    }
    showAnswer = await connectionPool.query(
      `select id,content from answers where question_id =$1`,
      [questionIdFromClient]
    );
    return res.status(200).json({
      data: showAnswer.rows,
    });
  } catch (err) {
    console.error("Insert Error:", err);
    return res.status(500).json({
      message: "Unable to fetch answers.",
    });
  }
});

questionRouter.delete("/:questionId/answers", async (req, res) => {
  const questionIdFromClient = req.params.questionId;
  let results;

  try {
    results = await connectionPool.query(
      `select id from questions where id = $1`,
      [questionIdFromClient]
    );
    if (!results.rows[0]) {
      return res.status(404).json({
        message: "Question not found.",
      });
    }
    await connectionPool.query(`delete from answers where question_id = $1`, [
      questionIdFromClient,
    ]);
    await connectionPool.query(`delete from questions where id =$1`, [
      questionIdFromClient,
    ]);
    return res.status(200).json({
      message: "All answers for the question have been deleted successfully.",
    });
  } catch (err) {
    console.error("Insert Error:", err);
    return res.status(500).json({
      message: "Unable to delete answers.",
    });
  }
});

export default questionRouter;