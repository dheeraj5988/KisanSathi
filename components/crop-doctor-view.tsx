"use client"

import { useState } from "react"
import { ArrowLeft, Camera, Upload, Volume2, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { ViewType } from "@/app/page"

type DiagnosisState = "upload" | "scanning" | "result"

export default function CropDoctorView({ setCurrentView }: { setCurrentView: (view: ViewType) => void }) {
  const [state, setState] = useState<DiagnosisState>("upload")
  const [showTreatment, setShowTreatment] = useState(false)

  const handleUpload = () => {
    setState("scanning")
    setTimeout(() => setState("result"), 2500)
  }

  return (
    <div className="flex-1 flex flex-col pb-24 bg-background">
      {/* Header */}
      <div className="p-4 bg-card border-b border-border flex items-center gap-3">
        <button onClick={() => setCurrentView("dashboard")} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h1 className="text-xl font-bold text-foreground">Crop Disease Detector</h1>
      </div>

      <div className="flex-1 p-4">
        {state === "upload" && (
          <div
            onClick={handleUpload}
            className="h-64 border-4 border-dashed border-border rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-colors bg-card"
          >
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Camera className="w-10 h-10 text-primary" />
            </div>
            <p className="text-lg font-bold text-foreground">Take a Photo</p>
            <p className="text-muted-foreground mt-1">of the affected leaf</p>
          </div>
        )}

        {state === "scanning" && (
          <div className="h-64 rounded-2xl bg-card border border-border overflow-hidden relative">
            <img src="/tomato-leaf-with-disease-spots-closeup.jpg" alt="Leaf being scanned" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-foreground/30">
              <div className="absolute left-0 right-0 h-1 bg-primary animate-scan" />
            </div>
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <p className="text-primary-foreground font-bold text-lg">Analyzing...</p>
            </div>
          </div>
        )}

        {state === "result" && (
          <>
            <div className="h-48 rounded-2xl overflow-hidden mb-4">
              <img src="/tomato-leaf-with-early-blight-disease-spots.jpg" alt="Diagnosed leaf" className="w-full h-full object-cover" />
            </div>

            <Card className="p-5 bg-card border-0 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Diagnosis</p>
                  <p className="text-2xl font-bold text-destructive">Early Blight</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Confidence</p>
                  <p className="text-2xl font-bold text-primary">95%</p>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <button
                  onClick={() => setShowTreatment(!showTreatment)}
                  className="w-full flex items-center justify-between py-2"
                >
                  <span className="font-bold text-lg text-foreground">Treatment Steps</span>
                  {showTreatment ? (
                    <ChevronUp className="w-6 h-6 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-muted-foreground" />
                  )}
                </button>

                {showTreatment && (
                  <div className="mt-3 space-y-3">
                    <div className="flex gap-3 p-3 bg-muted rounded-xl">
                      <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        1
                      </span>
                      <p className="flex-1 text-foreground">Spray Mancozeb 75 WP (2g per liter of water)</p>
                    </div>
                    <div className="flex gap-3 p-3 bg-muted rounded-xl">
                      <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        2
                      </span>
                      <p className="flex-1 text-foreground">Remove and destroy infected leaves</p>
                    </div>
                    <div className="flex gap-3 p-3 bg-muted rounded-xl">
                      <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        3
                      </span>
                      <p className="flex-1 text-foreground">Repeat spray after 7 days if needed</p>
                    </div>
                  </div>
                )}
              </div>

              <Button className="w-full h-14 mt-4 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground">
                <Volume2 className="w-6 h-6 mr-2" />
                Listen to Cure
              </Button>
            </Card>

            <Button onClick={() => setState("upload")} variant="outline" className="w-full h-14 mt-4 text-lg border-2">
              <Upload className="w-6 h-6 mr-2" />
              Scan Another Leaf
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
