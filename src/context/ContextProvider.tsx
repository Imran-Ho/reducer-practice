import React, { createContext, useReducer, type ReactNode } from "react";
// eslint-disable-next-line react-refresh/only-export-components
export const ContextProvide = createContext<
  | {
      state: TInitialState[];
      dispatch: React.Dispatch<TAction>;
    }
  | undefined
>(undefined);

type TContextProviderProps = {
  children: ReactNode;
};
type TInitialState = {
  id: string;
  title: string;
  isCompleted: boolean;
};
type TAction = {
  type: string;
  payload: TInitialState | string;
};
// Refactor for Action Types
const typeConstants = {
  ADD_FORM: "addForm",
  TASK_COMPLETE: "taskComplete",
};
const initialState: TInitialState[] = [];
const reducer = (currentState: TInitialState[], action: TAction) => {
  switch (action.type) {
    case typeConstants.ADD_FORM:
      return [...currentState, action.payload];
    case typeConstants.TASK_COMPLETE:
      return currentState.map((item) =>
        item.id === action.payload
          ? { ...item, isCompleted: !item.isCompleted }
          : item
      );

    default:
      return currentState;
  }
};
function ContextProviderComponent({ children }: TContextProviderProps) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const values = {
    state,
    dispatch,
  };
  return (
    <ContextProvide.Provider value={values}>{children}</ContextProvide.Provider>
  );
}

export default ContextProviderComponent;
