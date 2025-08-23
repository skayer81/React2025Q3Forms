export const UnControlledForm = ({ onClose }: { onClose: VoidFunction }) => {
  const onSubmit = () => {
    onClose();
  };

  return (
    <>
      <h2>Uncontrolled Form</h2>
      <form onSubmit={onSubmit}>
        <button type="submit">Submit</button>
      </form>
    </>
  );
};
