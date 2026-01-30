import { useEffect } from "react"
import { ChatInterface } from "@/components/chat-interface"

export default function Chat() {
  useEffect(() => {
    document.title = "Chat with Matt | Matt Peterson"
  }, [])

  return <ChatInterface />
}