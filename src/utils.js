import data from "./data/data.json";

const categories = ["friends", "love", "acads", "career", "family"];

function getScoreFromAnswer(question, answer) {
  return data.questions[question].answers[answer];
}

export function addScores(score1, score2) {
  let result = {
    friends: [0, 0],
    love: [0, 0],
    acads: [0, 0],
    career: [0, 0],
    family: [0, 0],
  };

  for (const category of categories) {
    result[category][0] = score1[category][0] + score2[category][0];
    result[category][1] = score1[category][1] + score2[category][1];
  }

  return result;
}

export function calculateScore(answers) {
  // answers should be an array of numbers
  // corr to the index of the choice (choice 0, choice 1, etc.)
  // per question

  const scores = answers.map((answer, question) =>
    getScoreFromAnswer(question, answer),
  );

  const initialScores = {
    friends: [0, 0],
    love: [0, 0],
    acads: [0, 0],
    career: [0, 0],
    family: [0, 0],
  };

  const totalScore = scores.reduce(
    (nextScore, current) => addScores(nextScore, current),
    initialScores,
  );

  return totalScore;
}

export function maxIndexByCategory(category, scores) {
  return scores[category][1] > scores[category][0] ? 1 : 0;
}

export function maxScoreByCategory(category, scores) {
  return scores[category][1] > scores[category][0]
    ? scores[category][1]
    : scores[category][0];
}

export function maxCategory(scores) {
  let maxCat = categories[0];
  for (const category of categories) {
    if (
      maxScoreByCategory(category, scores) > maxScoreByCategory(maxCat, scores)
    ) {
      maxCat = category;
    }
  }

  return maxCat;
}

export function getOutcomes(answers) {
  const scores = calculateScore(answers);
  const category = maxCategory(scores);
  const ix = maxIndexByCategory(category, scores);
  return data.outcomes[category][ix];
}

export function getFileName(answers, extension = "png") {
  const scores = calculateScore(answers);
  const category = maxCategory(scores);
  const ix = maxIndexByCategory(category, scores);
  return `${category}${ix + 1}.${extension}`;
}

export function getOutcomePath(answers, header) {
  const fileName = getFileName(answers, "svg");
  return `/assets/outcomes/${header}/${fileName}`;
}
