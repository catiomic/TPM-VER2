// Meneruskan error dari controller asynchronous ke errorHandler Express.
export const asyncHandler = (controller) => (req, res, next) => {
  Promise.resolve(controller(req, res, next)).catch(next);
};
