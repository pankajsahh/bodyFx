const initialState = { query: "" };

export default (state = initialState, action) => {
  switch (action.type) {
    case "SEARCH_QUERY":
      return { ...state, query: action.query };
    default:
      return state;
  }
};
