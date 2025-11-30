'use client'

import { PageHeader } from '@/components/PageHeader'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

export default function SettingsPage() {
  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage your account settings and preferences"
      />
      <div className="space-y-6">
        <Card className="glass-card-hover animate-slide-up">
          <CardHeader>
            <CardTitle className="text-foreground">Profile</CardTitle>
            <CardDescription className="text-muted-foreground">Update your profile information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground">Name</Label>
              <Input id="name" placeholder="Your name" className="bg-muted/20 border-border/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">Email</Label>
              <Input id="email" type="email" placeholder="your@email.com" className="bg-muted/20 border-border/50" />
            </div>
            <Button className="bg-primary hover:bg-primary/90">Save changes</Button>
          </CardContent>
        </Card>
        <Card className="glass-card-hover animate-slide-up">
          <CardHeader>
            <CardTitle className="text-foreground">Preferences</CardTitle>
            <CardDescription className="text-muted-foreground">Configure your application preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Settings configuration coming soon...
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

