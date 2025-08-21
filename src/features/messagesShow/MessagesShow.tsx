import { useContext } from "react";
import { GlobalContext } from "../../App";

const MessagesShow = () => {
   const { messages, botMsgs } = useContext(GlobalContext);

    return (
        <div>
            <h4>User's messages:</h4>         
            { messages && messages.map((message, i) => (<p key={i}>{message}</p>))}

            <span>======================</span>

            <h4>Bot's messages:</h4>   
             { botMsgs && botMsgs.map((message, i) => (<p key={i}>{message}</p>))}
        </div>
    )

};

export default MessagesShow;