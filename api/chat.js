import { handleAssistantChat } from '../server/assistant-chat.js'

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '24kb',
    },
  },
}

export default handleAssistantChat
