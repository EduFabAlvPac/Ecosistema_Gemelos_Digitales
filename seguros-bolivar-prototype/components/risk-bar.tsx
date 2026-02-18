"use client"

import { useEffect, useState } from "react"

interface RiskBarProps {
  value: number
  label?: string
  showValue?: boolean
}

export function RiskBar({ value, label, showValue = true }: RiskBarProps) {
  const [progress, setProgress] = useState(0)
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(value)
    }, 100)
    return () => clearTimeout(timer)
  }, [value])

  const getColor = (val: number) => {
    if (val <= 30) return "bg-success-green"
    if (val <= 60) return "bg-accent"
    return "bg-alert-red"
  }

  const getTextColor = (val: number) => {
    if (val <= 30) return "text-success-green"
    if (val <= 60) return "text-accent"
    return "text-alert-red"
  }

  const getRiskLevel = (val: number) => {
    if (val <= 30) return "Bajo"
    if (val <= 60) return "Moderado"
    return "Alto"
  }

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-foreground">{label}</span>
          {showValue && (
            <span className={`text-sm font-semibold ${getTextColor(value)}`}>
              {value}/100 - {getRiskLevel(value)}
            </span>
          )}
        </div>
      )}
      <div className="w-full bg-border-gray rounded-full h-3 overflow-hidden">
        <div
          className={`h-full ${getColor(value)} transition-all duration-1000 ease-out rounded-full`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
