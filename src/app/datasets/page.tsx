'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Database } from 'lucide-react'

export default function DatasetsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto p-6 space-y-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Database className="h-8 w-8 text-blue-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Datasets
            </h1>
          </div>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl">
            Manage training datasets and data preprocessing pipelines
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Dataset Management</CardTitle>
            <CardDescription>
              Upload and manage datasets for deepfake detection training
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>Dataset management interface coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
