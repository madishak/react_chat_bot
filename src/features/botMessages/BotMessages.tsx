import { useContext, useEffect } from "react";
import { GlobalContext } from "../../App";


const BotMessages = () => {
  const { messages, updateContextBot } = useContext(GlobalContext);
     
  useEffect(() => {
    const intervalId = setTimeout(() => {
      if (updateContextBot) {
        updateContextBot(messages && messages?.slice(-1)[0]);
      }
    }, 2000);
    
    return () =>  clearInterval(intervalId)

  }, [messages])


  return (<></>);
};

export default BotMessages;
