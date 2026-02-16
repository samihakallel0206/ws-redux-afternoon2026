//import

//initialState
const initialState = {
  counter: 0,
  //   show: false,
  //   moviesData: [],
  //   user: {},
};

//pure function
const counterReducer = (state = initialState, action) => {
  switch (action.type) {
    case "INCREMENT":
      return {
        ...state,
        counter: state.counter + action.payload,
      };
    case "DECREMENT":
      return {
        ...state,
          counter: state.counter > 0 ?
              state.counter - 1 : state.counter,
      };

    default:
      return state;
  }
};

// export du reducer
export default counterReducer;
