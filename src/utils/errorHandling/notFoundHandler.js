export const notFoundHandler = (req, res, next) => {
  return next(new Error("Api Not Found!", { cause: 404 }));
};
