import { useReducer } from "react";
import { initialPageData, PageDispatchContext, pageReducer } from "./PageContext";
import { PageContext } from "./App";

export default function PageDataProvider({ children }) {
  const [pageData, dispatch] = useReducer(pageReducer, initialPageData);

  return (
    <PageContext value={pageData}>
      <PageDispatchContext value={dispatch}>
        {children}
      </PageDispatchContext>
    </PageContext>
  )
}
