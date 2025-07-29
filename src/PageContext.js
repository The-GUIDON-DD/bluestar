import { createContext, useContext } from "react";

export const initialPageData = {
  currentPage: 0,
  answers: [],
};

export function pageReducer(state, action) {
  const categories = ["friends", "love", "acads", "career", "family"];
  switch (action.type) {
    case "next page": {
      return {
        ...state,
        currentPage: state.currentPage + 1,
      };
    }
    case "prev page": {
      if (state.currentPage == 0) {
        return state;
      }
      return {
        ...state,
        currentPage: state.currentPage - 1,
      };
    }
    case "add answer": {
      // note answers should be numbers aka index of choice
      // page number - home page - info page + 1 to make 1-indexed
      // please say this makes sense
      const questionNum = state.currentPage - 1;
      if (questionNum > state.answers) {
        // question not encountered yet
        return {
          ...state,
          answers: [...state.answers, action.answer],
        };
      } else {
        // modifying existing answer
        return {
          ...state,
          answers: state.answers.map((ans, ix) =>
            ix == questionNum - 1 ? action.answer : ans,
          ),
        };
      }
    }
  }
}

export const PageContext = createContext(null);

export const PageDispatchContext = createContext(null);

export function usePageData() {
  return useContext(PageContext);
}

export function usePageDispatch() {
  return useContext(PageDispatchContext);
}
