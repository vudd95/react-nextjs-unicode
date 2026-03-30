import Todo from "../_components/Todo";

const TodoDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  return (
    <div>
      <Todo id={id} />
    </div>
  );
};

export default TodoDetailsPage;
