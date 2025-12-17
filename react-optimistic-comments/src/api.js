export async function addCommentAction(text) {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (Math.random() < 0.3) {
    throw new Error("Ошибка при отправке комментария");
  }

  return {
    id: Date.now(),
    text,
  };
}
