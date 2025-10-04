'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { BarChart3, TrendingUp, Target } from 'lucide-react'

export default function AnalyticsPage() {
  const performanceMetrics = {
    accuracy: 94.7,
    precision: 92.3,
    recall: 96.1,
    f1Score: 94.2
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto p-6 space-y-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Performance Analytics
            </h1>
          </div>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl">
            Comprehensive analysis of model performance, detection accuracy, and system metrics
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Model Performance Metrics
            </CardTitle>
            <CardDescription>
              Key performance indicators across all detection modalities
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center space-y-2">
                <div className="text-3xl font-bold text-blue-600">{performanceMetrics.accuracy}%</div>
                <div className="text-sm text-slate-500">Accuracy</div>
                <Progress value={performanceMetrics.accuracy} className="h-2" />
              </div>
              <div className="text-center space-y-2">
                <div className="text-3xl font-bold text-green-600">{performanceMetrics.precision}%</div>
                <div className="text-sm text-slate-500">Precision</div>
                <Progress value={performanceMetrics.precision} className="h-2" />
              </div>
              <div className="text-center space-y-2">
                <div className="text-3xl font-bold text-purple-600">{performanceMetrics.recall}%</div>
                <div className="text-sm text-slate-500">Recall</div>
                <Progress value={performanceMetrics.recall} className="h-2" />
              </div>
              <div className="text-center space-y-2">
                <div className="text-3xl font-bold text-orange-600">{performanceMetrics.f1Score}%</div>
                <div className="text-sm text-slate-500">F1-Score</div>
                <Progress value={performanceMetrics.f1Score} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
