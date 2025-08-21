import { useContext, type SyntheticEvent } from "react";
import { GlobalContext } from "../../App";


const UsersMessages = () => {
  const { updateContextUser } = useContext(GlobalContext);

  const handleSubmit = (e: SyntheticEvent): void => {
    e.preventDefault();
    const target = e.target as typeof e.target & {
      message: { value: string };
    };
   
    if (updateContextUser) {
      updateContextUser(target.message.value)
    }
  };


  return (
    <form onSubmit={handleSubmit}>
      <input  name='message' />
      <button type="submit">SUBMIT</button>
    </form>
  );
};

export default UsersMessages;
