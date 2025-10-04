import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Monitor } from "lucide-react"

export default function ModelsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto p-6 space-y-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Monitor className="h-8 w-8 text-blue-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Models
            </h1>
          </div>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl">
            Manage AI models and monitor training progress
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Model Management</CardTitle>
            <CardDescription>
              Train, deploy, and monitor deepfake detection models
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>Model management interface coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
