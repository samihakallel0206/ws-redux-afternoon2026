// action dispatchée quand le bouton increment est cliqué
export const increment = (pas) => {
  return {
    type: "INCREMENT",
    payload: pas
  };
};

// action dispatchée quand le bouton decrement est cliqué
export const decrement = () => {
  return { type: "DECREMENT" };
};
