import { createContext, useState  } from 'react';
import UsersMessages from './features/usersMessages/UsersMessages';
import BotMessages from './features/botMessages/BotMessages';
import MessagesShow from './features/messagesShow/MessagesShow';

export interface State {
  'messages': string[],
  'botMsgs': string[],
  'updateContextUser'?: (newMessage: string) => void,
  'updateContextBot'?: (newMessage: string) => void,
} 

const initState: State = {
  'messages': [],
  'botMsgs': []
}


export const GlobalContext = createContext(initState);


const App = () => {

  const [messages, setMessages] = useState(initState.messages);

  const [botMsgs, setBotMsgs] = useState(initState.botMsgs);

  const updateContextUser = (new_message: string): void => {
    setMessages([...messages, new_message])
  }


  const updateContextBot = (new_message: string): void => {
    setBotMsgs([...botMsgs, new_message])
  }


  return (
    <GlobalContext.Provider value={{messages, botMsgs, updateContextUser, updateContextBot }}>
       <UsersMessages />
       <BotMessages />
       <MessagesShow />
    </GlobalContext.Provider>
  )
}

export default App;
