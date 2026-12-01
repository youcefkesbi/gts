import { sql } from "./db";

export type TravelGroup = {
  id: number;
  name: string;
  travel_date: string;
};

export type Question = {
  id: number;
  text_ar: string;
  sort_order: number;
};

type AnswerRow = {
  id: number;
  answer_text: string;
  created_at: string;
  group_id: number;
  group_name: string;
  submission_id: number;
  question_id: number;
};

export async function listGroups(): Promise<TravelGroup[]> {
  return sql<TravelGroup>(
    `select id, name, travel_date::text as travel_date
     from travel_groups
     order by travel_date asc, id asc`,
  );
}

export async function listQuestions(): Promise<Question[]> {
  return sql<Question>(
    `select id, text_ar, sort_order
     from questions
     order by sort_order asc, id asc`,
  );
}

export async function createGroup(
  name: string,
  travelDate: string,
): Promise<TravelGroup> {
  const rows = await sql<TravelGroup>(
    `insert into travel_groups (name, travel_date)
     values ($1, $2::date)
     returning id, name, travel_date::text as travel_date`,
    [name, travelDate],
  );
  return rows[0];
}

export async function submitFeedback(
  groupId: number,
  answers: { questionId: number; answerText: string }[],
): Promise<number> {
  const submissions = await sql<{ id: number }>(
    `insert into feedback_submissions (group_id)
     values ($1)
     returning id`,
    [groupId],
  );
  const submissionId = submissions[0].id;
  for (const answer of answers) {
    await sql(
      `insert into answers (submission_id, question_id, answer_text)
       values ($1, $2, $3)`,
      [submissionId, answer.questionId, answer.answerText],
    );
  }
  return submissionId;
}

export async function getAnswersByQuestion(): Promise<
  {
    question: Question;
    groups: {
      group: TravelGroup;
      answers: { id: number; answer_text: string; created_at: string }[];
    }[];
  }[]
> {
  const questions = await listQuestions();
  const groups = await listGroups();
  const rows = await sql<AnswerRow>(
    `select a.id, a.answer_text, a.created_at::text as created_at,
            fs.group_id, g.name as group_name, a.submission_id, a.question_id
     from answers a
     join feedback_submissions fs on fs.id = a.submission_id
     join travel_groups g on g.id = fs.group_id
     order by a.created_at desc, a.id desc`,
  );

  return questions.map((question) => {
    const qRows = rows.filter((r) => Number(r.question_id) === Number(question.id));
    const groupsWithAnswers = groups
      .map((group) => ({
        group,
        answers: qRows
          .filter((r) => Number(r.group_id) === Number(group.id))
          .map((r) => ({
            id: r.id,
            answer_text: r.answer_text,
            created_at: r.created_at,
          })),
      }))
      .filter((g) => g.answers.length > 0);

    return { question, groups: groupsWithAnswers };
  });
}
