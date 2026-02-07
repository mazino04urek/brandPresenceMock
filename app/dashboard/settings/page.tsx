'use client';

import { useState } from 'react';
import { Mail, Save, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useSettings } from '@/contexts/SettingsContext';
import { toast } from 'sonner';

export default function SettingsPage() {
  const { email, setEmail } = useSettings();
  const [emailInput, setEmailInput] = useState(email);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    if (!emailInput || !emailInput.includes('@')) {
      toast.error('Invalid email', {
        description: 'Please enter a valid email address.',
      });
      return;
    }
    setEmail(emailInput);
    setIsSaved(true);
    toast.success('Settings saved', {
      description: `Alert emails will be sent to ${emailInput}`,
    });
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleTestEmail = async () => {
    if (!email) {
      toast.error('No email configured', {
        description: 'Please save an email address first.',
      });
      return;
    }

    try {
      const res = await fetch('/api/send-mail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: email,
          subject: 'BrandPresence – Test Email',
        }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success('Test email sent!', {
          description: `Notification delivered to ${email}`,
        });
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      toast.error('Failed to send test email', {
        description: err.message || 'Something went wrong.',
      });
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage your account preferences and integrations
        </p>
      </div>

      <div className="grid gap-6 max-w-2xl">
        {/* Email Configuration */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-blue-600" />
              Email Notifications
            </CardTitle>
            <CardDescription>
              Configure the email address where alert notifications will be sent
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Notification Email</Label>
              <div className="flex gap-3">
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    setIsSaved(false);
                  }}
                  className="flex-1"
                />
                <Button
                  onClick={handleSave}
                  className="bg-blue-600 hover:bg-blue-700"
                  disabled={isSaved}
                >
                  {isSaved ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Saved
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save
                    </>
                  )}
                </Button>
              </div>
              {email && (
                <p className="text-xs text-gray-500">
                  Currently sending alerts to{' '}
                  <span className="font-medium text-gray-700">{email}</span>
                </p>
              )}
            </div>

            <div className="border-t border-gray-100 pt-4">
              <Button
                variant="outline"
                onClick={handleTestEmail}
                disabled={!email}
              >
                <Mail className="h-4 w-4 mr-2" />
                Send Test Email
              </Button>
              <p className="mt-2 text-xs text-gray-500">
                Send a test notification to verify your email is configured
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
