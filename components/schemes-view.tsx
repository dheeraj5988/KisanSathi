"use client"

import { useState } from "react"
import { ArrowLeft, Search, ExternalLink } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { ViewType } from "@/app/page"

const categories = ["All", "Subsidies", "Loans", "Insurance"]

const schemes = [
  {
    title: "Pradhan Mantri Fasal Bima Yojana",
    category: "Insurance",
    status: "Open",
    desc: "Crop insurance scheme for farmers against crop failure",
  },
  {
    title: "PM-KISAN",
    category: "Subsidies",
    status: "Open",
    desc: "Direct income support of ₹6,000 per year to farmers",
  },
  {
    title: "Kisan Credit Card",
    category: "Loans",
    status: "Open",
    desc: "Easy credit for agricultural needs at low interest",
  },
  {
    title: "Soil Health Card Scheme",
    category: "Subsidies",
    status: "Open",
    desc: "Free soil testing and nutrient recommendations",
  },
  {
    title: "PMFBY Premium Subsidy",
    category: "Insurance",
    status: "Closing Soon",
    desc: "Government pays most of the insurance premium",
  },
]

export default function SchemesView({ setCurrentView }: { setCurrentView: (view: ViewType) => void }) {
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredSchemes = schemes.filter((s) => {
    const matchesSearch = s.title.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = activeCategory === "All" || s.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="flex-1 flex flex-col pb-24 bg-background">
      {/* Header */}
      <div className="p-4 bg-card border-b border-border flex items-center gap-3">
        <button onClick={() => setCurrentView("dashboard")} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h1 className="text-xl font-bold text-foreground">Government Schemes</h1>
      </div>

      {/* Search */}
      <div className="p-4 pb-2">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search schemes (e.g., PM-Kisan)..."
            className="h-12 pl-12 text-base border-2 rounded-xl"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 pb-4 flex gap-2 overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Schemes List */}
      <div className="flex-1 overflow-auto px-4 space-y-3">
        {filteredSchemes.map((scheme, i) => (
          <Card key={i} className="p-4 bg-card border-0 shadow-md">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-bold text-lg text-foreground pr-2">{scheme.title}</h3>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${
                  scheme.status === "Open" ? "bg-primary/10 text-primary" : "bg-amber-100 text-amber-700"
                }`}
              >
                {scheme.status}
              </span>
            </div>
            <p className="text-muted-foreground mb-4">{scheme.desc}</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">{scheme.category}</span>
              <Button
                variant="outline"
                className="h-10 border-2 border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                Apply Now
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
