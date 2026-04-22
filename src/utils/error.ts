export const errorResponse = (message: string, status = 500) => {
  return Response.json({ message }, { status });
};