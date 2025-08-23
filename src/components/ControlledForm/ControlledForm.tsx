export const ControlledForm = ({ onClose }: { onClose: VoidFunction }) => {
  const onSubmit = () => {
    onClose();
  };

  return (
    <>
      <h2>Controlled Form</h2>
      <form onSubmit={onSubmit}>
        <button type="submit">Submit</button>
      </form>
    </>
  );
};
