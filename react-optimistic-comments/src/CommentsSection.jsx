import { useState, useOptimistic, useActionState } from "react";
import { addCommentAction } from "./api";

export function CommentsSection({ initialComments }) {
  const [comments, setComments] = useState(initialComments);

  const [optimisticComments, addOptimisticComment] = useOptimistic(comments, (state, newComment) => [
    ...state,
    newComment,
  ]);

  const [error, submitAction, isPending] = useActionState(async (_, formData) => {
    const text = formData.get("comment");

    const optimistic = {
      id: Date.now() * 1,
      text,
      optimistic: true,
    };

    addOptimisticComment(optimistic);

    try {
      const saved = await addCommentAction(text);

      setComments((prev) => prev.filter((c) => c.id !== optimistic.id).concat(saved));

      return null;
    } catch (e) {
      setComments((prev) => prev.filter((c) => c.id !== optimistic.id));
      return e.message;
    }
  }, null);

  return (
    <section className="comments">
      <ul>
        {optimisticComments.map((c) => (
          <li key={c.id}>
            {c.text}
            {c.optimistic && <span className="pending"> (отправка...)</span>}
          </li>
        ))}
      </ul>

      <form action={submitAction}>
        <textarea name="comment" placeholder="Введите комментарий" required />
        <button disabled={isPending}>Отправить</button>
      </form>

      {error && <p className="error">{error}</p>}
    </section>
  );
}
