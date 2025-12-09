"use client"

import { useState } from "react"
import { ArrowLeft, Plus, Mic, Camera, Volume2, MicOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { ViewType } from "@/app/page"

interface Message {
  id: number
  type: "user" | "ai"
  text: string
}

interface ChatViewProps {
  translations: { tapToSpeak: string }
  setCurrentView: (view: ViewType) => void
}

const initialMessages: Message[] = [
  { id: 1, type: "ai", text: "Namaste! I am KisanSathi, your AI farming assistant. How can I help you today?" },
  { id: 2, type: "user", text: "My tomato leaves are turning yellow" },
  {
    id: 3,
    type: "ai",
    text: "Yellow leaves on tomatoes can be caused by several factors:\n\n1. **Nitrogen Deficiency** - Apply urea fertilizer\n2. **Overwatering** - Reduce watering frequency\n3. **Early Blight** - Use Mancozeb spray\n\nWould you like me to explain any of these in detail?",
  },
]

export default function ChatView({ translations, setCurrentView }: ChatViewProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isRecording, setIsRecording] = useState(false)

  const sendMessage = () => {
    if (!input.trim()) return
    const newMessage: Message = { id: Date.now(), type: "user", text: input }
    setMessages([...messages, newMessage])
    setInput("")

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: Date.now() + 1,
        type: "ai",
        text: "I understand your concern. Based on your description, I recommend checking the soil pH levels and ensuring proper drainage. Would you like me to suggest specific treatments?",
      }
      setMessages((prev) => [...prev, aiResponse])
    }, 1000)
  }

  return (
    <div className="flex-1 flex flex-col pb-20 bg-background">
      {/* Header */}
      <div className="p-4 bg-card border-b border-border flex items-center gap-3">
        <button onClick={() => setCurrentView("dashboard")} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-foreground">KisanSathi</h1>
          <p className="text-sm text-primary">Online • Ready to help</p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] p-4 rounded-2xl ${
                msg.type === "user"
                  ? "bg-primary text-primary-foreground rounded-br-sm"
                  : "bg-card text-card-foreground border border-border shadow-sm rounded-bl-sm"
              }`}
            >
              <p className="text-base whitespace-pre-line">{msg.text}</p>
              {msg.type === "ai" && (
                <button className="mt-3 flex items-center gap-2 text-primary font-medium">
                  <Volume2 className="w-5 h-5" />
                  <span>Listen</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Recording Overlay */}
      {isRecording && (
        <div className="absolute inset-0 bg-foreground/90 flex flex-col items-center justify-center z-50">
          <div className="flex gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-2 bg-primary rounded-full"
                style={{
                  height: `${20 + Math.random() * 40}px`,
                  animation: `wave 0.5s ease-in-out ${i * 0.1}s infinite`,
                }}
              />
            ))}
          </div>
          <p className="text-2xl font-bold text-primary-foreground mb-8">Listening...</p>
          <Button
            onClick={() => setIsRecording(false)}
            variant="outline"
            className="h-14 px-8 text-lg border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
          >
            <MicOff className="w-6 h-6 mr-2" />
            Stop
          </Button>
        </div>
      )}

      {/* Input Bar */}
      <div className="p-4 bg-card border-t border-border">
        <div className="flex items-center gap-2">
          <button className="p-3 rounded-full bg-muted">
            <Plus className="w-6 h-6 text-muted-foreground" />
          </button>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type or speak..."
            className="flex-1 h-12 text-base rounded-full border-2"
          />
          <button onClick={() => setIsRecording(true)} className="p-3 rounded-full bg-primary text-primary-foreground">
            <Mic className="w-6 h-6" />
          </button>
          <button className="p-3 rounded-full bg-muted">
            <Camera className="w-6 h-6 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  )
}
