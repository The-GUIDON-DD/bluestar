import { expect, test } from "vitest";
import { addScores, calculateScore } from "../src/utils";
import { faker } from "@faker-js/faker";
import data from "../src/data/data.json";

function createRandomScores() {
  return {
    friends: [faker.number.int(), faker.number.int()],
    love: [faker.number.int(), faker.number.int()],
    acads: [faker.number.int(), faker.number.int()],
    career: [faker.number.int(), faker.number.int()],
    family: [faker.number.int(), faker.number.int()],
  };
}

test("adding two scores should give the sum of their components", () => {
  const score1 = {
    friends: [5, 6],
    love: [2, 5],
    acads: [2, 8],
    career: [78, 2],
    family: [23, 56],
  };
  const score2 = {
    friends: [8, 6],
    love: [22, 5],
    acads: [2, 88],
    career: [8, 27],
    family: [23, 56],
  };

  const newScore = addScores(score1, score2);
  const categories = ["friends", "love", "acads", "career", "family"];

  for (const category of categories) {
    expect(newScore[category][0]).toBe(
      score1[category][0] + score2[category][0],
    );
    expect(newScore[category][1]).toBe(
      score1[category][1] + score2[category][1],
    );
  }
});

test("calculate scores -- a few answers", () => {
  const answers = [1, 0];

  expect(calculateScore(answers)).toEqual({
    friends: [12, 17],
    love: [10, 15],
    acads: [6, 6],
    career: [2, 2],
    family: [14, 6],
  });
});
