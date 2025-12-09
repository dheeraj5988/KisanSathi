"use client"

import { MapPin, Bell, Sun, CloudRain, Camera, TrendingUp, ScrollText, Tractor, Mic } from "lucide-react"
import { Card } from "@/components/ui/card"
import type { ViewType } from "@/app/page"

interface DashboardViewProps {
  farmerName: string
  translations: { greeting: string; tapToSpeak: string; askAbout: string }
  setCurrentView: (view: ViewType) => void
}

const weatherForecast = [
  { day: "Mon", icon: CloudRain, temp: "28°" },
  { day: "Tue", icon: Sun, temp: "34°" },
  { day: "Wed", icon: Sun, temp: "33°" },
]

const quickActions = [
  { id: "doctor", icon: Camera, label: "Crop Doctor", color: "bg-red-500", desc: "Disease Detection" },
  { id: "market", icon: TrendingUp, label: "Mandi Rates", color: "bg-blue-500", desc: "Market Prices" },
  { id: "schemes", icon: ScrollText, label: "Govt Schemes", color: "bg-amber-500", desc: "Subsidies" },
  { id: "farm", icon: Tractor, label: "My Farm", color: "bg-primary", desc: "Farm Profile" },
]

export default function DashboardView({ farmerName, translations, setCurrentView }: DashboardViewProps) {
  return (
    <div className="flex-1 pb-24 overflow-auto">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">
            {translations.greeting}, {farmerName}
          </h1>
          <div className="flex items-center text-muted-foreground mt-1">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="text-sm">Thanjavur, TN</span>
          </div>
        </div>
        <button className="relative p-3 rounded-full bg-card shadow-md">
          <Bell className="w-6 h-6 text-foreground" />
          <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full border-2 border-card" />
        </button>
      </div>

      {/* Weather Widget */}
      <div className="px-4 mb-6">
        <Card className="p-5 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-0 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Sun className="w-16 h-16" strokeWidth={1.5} />
              <div>
                <p className="text-4xl font-bold">32°C</p>
                <p className="text-lg opacity-90">Partly Cloudy</p>
              </div>
            </div>
          </div>
          <div className="flex justify-between pt-4 border-t border-primary-foreground/20">
            {weatherForecast.map((day) => (
              <div key={day.day} className="flex flex-col items-center">
                <span className="text-sm opacity-80">{day.day}</span>
                <day.icon className="w-6 h-6 my-1" />
                <span className="font-semibold">{day.temp}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Ask KisanSathi - Hero Section */}
      <div className="px-4 mb-8">
        <div className="flex flex-col items-center">
          <button
            onClick={() => setCurrentView("chat")}
            className="w-28 h-28 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-xl animate-pulse-mic mb-4"
          >
            <Mic className="w-12 h-12" strokeWidth={2} />
          </button>
          <p className="text-xl font-bold text-foreground">{translations.tapToSpeak}</p>
          <p className="text-muted-foreground mt-1">{translations.askAbout}</p>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="px-4">
        <h2 className="text-lg font-bold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4">
          {quickActions.map((action) => (
            <button
              key={action.id}
              onClick={() => action.id !== "farm" && setCurrentView(action.id as ViewType)}
              className="p-5 rounded-2xl bg-card shadow-md border border-border hover:shadow-lg transition-all text-left"
            >
              <div className={`w-14 h-14 rounded-xl ${action.color} flex items-center justify-center mb-3`}>
                <action.icon className="w-7 h-7 text-white" />
              </div>
              <p className="font-bold text-foreground text-lg">{action.label}</p>
              <p className="text-sm text-muted-foreground">{action.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
