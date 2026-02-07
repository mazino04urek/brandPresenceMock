'use client';

import { useState } from 'react';
import {
  Bell,
  BellOff,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Slack,
  Mail,
  MessageSquare,
  Settings,
  AlertCircle,
} from 'lucide-react';
import { mockBrands } from '@/lib/mockData';
import { useSettings } from '@/contexts/SettingsContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

interface AlertRule {
  id: string;
  name: string;
  brandId: string;
  platform: 'all' | 'Instagram' | 'Twitter' | 'Reddit';
  confidenceThreshold: number;
  channels: {
    slack: boolean;
    email: boolean;
    inApp: boolean;
  };
  enabled: boolean;
  createdAt: string;
}

const initialAlertRules: AlertRule[] = [
  {
    id: 'alert-1',
    name: 'High Confidence StrideWear',
    brandId: 'brand-1',
    platform: 'all',
    confidenceThreshold: 90,
    channels: { slack: true, email: true, inApp: true },
    enabled: true,
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'alert-2',
    name: 'Instagram PureBean',
    brandId: 'brand-2',
    platform: 'Instagram',
    confidenceThreshold: 85,
    channels: { slack: true, email: false, inApp: true },
    enabled: true,
    createdAt: '2024-02-03T14:30:00Z',
  },
  {
    id: 'alert-3',
    name: 'Reddit Mentions',
    brandId: 'brand-3',
    platform: 'Reddit',
    confidenceThreshold: 80,
    channels: { slack: false, email: true, inApp: true },
    enabled: false,
    createdAt: '2024-02-05T09:15:00Z',
  },
];

const recentAlerts = [
  {
    id: 'recent-1',
    ruleName: 'High Confidence StrideWear',
    platform: 'Instagram',
    confidence: 94,
    timestamp: '2024-02-07T10:30:00Z',
    status: 'sent',
  },
  {
    id: 'recent-2',
    ruleName: 'High Confidence StrideWear',
    platform: 'Twitter',
    confidence: 91,
    timestamp: '2024-02-07T09:15:00Z',
    status: 'sent',
  },
  {
    id: 'recent-3',
    ruleName: 'Instagram PureBean',
    platform: 'Instagram',
    confidence: 92,
    timestamp: '2024-02-07T08:00:00Z',
    status: 'sent',
  },
  {
    id: 'recent-4',
    ruleName: 'High Confidence StrideWear',
    platform: 'Instagram',
    confidence: 89,
    timestamp: '2024-02-06T16:45:00Z',
    status: 'sent',
  },
];

export default function AlertsPage() {
  const { email } = useSettings();
  const [alertRules, setAlertRules] = useState<AlertRule[]>(initialAlertRules);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<AlertRule | null>(null);
  const [sendingAlertId, setSendingAlertId] = useState<string | null>(null);
  
  // Form state
  const [formName, setFormName] = useState('');
  const [formBrandId, setFormBrandId] = useState('');
  const [formPlatform, setFormPlatform] = useState<string>('all');
  const [formThreshold, setFormThreshold] = useState('85');
  const [formSlack, setFormSlack] = useState(true);
  const [formEmail, setFormEmail] = useState(false);
  const [formInApp, setFormInApp] = useState(true);

  const resetForm = () => {
    setFormName('');
    setFormBrandId('');
    setFormPlatform('all');
    setFormThreshold('85');
    setFormSlack(true);
    setFormEmail(false);
    setFormInApp(true);
  };

  const openCreateDialog = () => {
    resetForm();
    setEditingRule(null);
    setIsCreateDialogOpen(true);
  };

  const openEditDialog = (rule: AlertRule) => {
    setFormName(rule.name);
    setFormBrandId(rule.brandId);
    setFormPlatform(rule.platform);
    setFormThreshold(rule.confidenceThreshold.toString());
    setFormSlack(rule.channels.slack);
    setFormEmail(rule.channels.email);
    setFormInApp(rule.channels.inApp);
    setEditingRule(rule);
    setIsCreateDialogOpen(true);
  };

  const handleSaveRule = () => {
    if (!formName || !formBrandId) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newRule: AlertRule = {
      id: editingRule?.id || `alert-${Date.now()}`,
      name: formName,
      brandId: formBrandId,
      platform: formPlatform as AlertRule['platform'],
      confidenceThreshold: parseInt(formThreshold),
      channels: {
        slack: formSlack,
        email: formEmail,
        inApp: formInApp,
      },
      enabled: editingRule?.enabled ?? true,
      createdAt: editingRule?.createdAt || new Date().toISOString(),
    };

    if (editingRule) {
      setAlertRules((prev) =>
        prev.map((r) => (r.id === editingRule.id ? newRule : r))
      );
      toast.success('Alert rule updated', {
        description: `"${formName}" has been updated successfully.`,
      });
    } else {
      setAlertRules((prev) => [...prev, newRule]);
      toast.success('Alert rule created', {
        description: `"${formName}" has been created successfully.`,
      });
    }

    setIsCreateDialogOpen(false);
    resetForm();
  };

  const handleDeleteRule = (ruleId: string) => {
    const rule = alertRules.find((r) => r.id === ruleId);
    setAlertRules((prev) => prev.filter((r) => r.id !== ruleId));
    toast.success('Alert rule deleted', {
      description: `"${rule?.name}" has been removed.`,
    });
  };

  const handleToggleRule = (ruleId: string) => {
    setAlertRules((prev) =>
      prev.map((r) =>
        r.id === ruleId ? { ...r, enabled: !r.enabled } : r
      )
    );
    const rule = alertRules.find((r) => r.id === ruleId);
    toast.success(rule?.enabled ? 'Alert rule disabled' : 'Alert rule enabled');
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getBrandById = (brandId: string) => {
    return mockBrands.find((b) => b.id === brandId);
  };

  const handleSendMail = async (alert: typeof recentAlerts[0]) => {
    if (!email) {
      toast.error('No email configured', {
        description: 'Go to Settings to add your email address first.',
      });
      return;
    }

    setSendingAlertId(alert.id);
    try {
      const res = await fetch('/api/send-mail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: email,
          subject: `BrandPresence Alert – ${alert.ruleName}`,
        }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success('Mail sent!', {
          description: `Alert details emailed to ${email}`,
        });
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      toast.error('Failed to send email', {
        description: err.message || 'Something went wrong.',
      });
    } finally {
      setSendingAlertId(null);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Alert Rules</h1>
          <p className="text-sm text-gray-500 mt-1">
            Configure notifications for brand detections
          </p>
        </div>
        <Button onClick={openCreateDialog} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Create Alert Rule
        </Button>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              Active Rules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">
                {alertRules.filter((r) => r.enabled).length}
              </span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              Alerts Sent (24h)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5 text-green-600" />
              <span className="text-2xl font-bold text-gray-900">
                {recentAlerts.length}
              </span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              Channels Connected
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                <Slack className="h-3 w-3 mr-1" />
                Slack
              </Badge>
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                <Mail className="h-3 w-3 mr-1" />
                Email
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Alert Rules */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Alert Rules</h2>
          <div className="space-y-4">
            {alertRules.map((rule) => {
              const brand = getBrandById(rule.brandId);
              return (
                <Card key={rule.id} className={!rule.enabled ? 'opacity-60' : ''}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-gray-900">{rule.name}</h3>
                          {!rule.enabled && (
                            <Badge variant="outline" className="text-gray-500">
                              Disabled
                            </Badge>
                          )}
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <span>{brand?.logo}</span>
                            {brand?.name}
                          </span>
                          <span className="text-gray-300">•</span>
                          <span>
                            {rule.platform === 'all' ? 'All Platforms' : rule.platform}
                          </span>
                          <span className="text-gray-300">•</span>
                          <span>≥{rule.confidenceThreshold}% confidence</span>
                        </div>
                        <div className="mt-3 flex items-center gap-2">
                          {rule.channels.slack && (
                            <Badge variant="outline" className="text-xs">
                              <Slack className="h-3 w-3 mr-1" />
                              Slack
                            </Badge>
                          )}
                          {rule.channels.email && (
                            <Badge variant="outline" className="text-xs">
                              <Mail className="h-3 w-3 mr-1" />
                              Email
                            </Badge>
                          )}
                          {rule.channels.inApp && (
                            <Badge variant="outline" className="text-xs">
                              <Bell className="h-3 w-3 mr-1" />
                              In-App
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={rule.enabled}
                          onCheckedChange={() => handleToggleRule(rule.id)}
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(rule)}
                        >
                          <Edit2 className="h-4 w-4 text-gray-500" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteRule(rule.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            {alertRules.length === 0 && (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <BellOff className="h-12 w-12 text-gray-300" />
                  <p className="mt-4 text-lg font-medium text-gray-900">
                    No alert rules yet
                  </p>
                  <p className="text-sm text-gray-500">
                    Create your first alert rule to get notified
                  </p>
                  <Button onClick={openCreateDialog} className="mt-4">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Alert Rule
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Recent Alerts */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Alerts</h2>
          <Card>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-100">
                {recentAlerts.map((alert) => (
                  <div key={alert.id} className="flex items-center gap-4 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                      <Bell className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{alert.ruleName}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Badge
                          variant="outline"
                          className={
                            alert.platform === 'Instagram'
                              ? 'bg-pink-50 text-pink-700 border-pink-200'
                              : alert.platform === 'Twitter'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : 'bg-orange-50 text-orange-700 border-orange-200'
                          }
                        >
                          {alert.platform}
                        </Badge>
                        <span>{alert.confidence}% confidence</span>
                      </div>
                    </div>
                    <div className="text-right flex flex-col items-end gap-1">
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        <Check className="h-3 w-3 mr-1" />
                        Sent
                      </Badge>
                      <p className="text-xs text-gray-500">
                        {formatDate(alert.timestamp)}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-1 text-blue-600 border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                        onClick={() => handleSendMail(alert)}
                        disabled={sendingAlertId === alert.id}
                      >
                        <Mail className="h-3 w-3 mr-1" />
                        {sendingAlertId === alert.id ? 'Sending…' : 'Send Mail'}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingRule ? 'Edit Alert Rule' : 'Create Alert Rule'}
            </DialogTitle>
            <DialogDescription>
              Configure when and how you want to be notified about brand detections.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Rule Name</Label>
              <Input
                id="name"
                placeholder="e.g., High Confidence Instagram"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="brand">Brand</Label>
              <Select value={formBrandId} onValueChange={setFormBrandId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a brand" />
                </SelectTrigger>
                <SelectContent>
                  {mockBrands.map((brand) => (
                    <SelectItem key={brand.id} value={brand.id}>
                      <div className="flex items-center gap-2">
                        <span>{brand.logo}</span>
                        <span>{brand.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="platform">Platform</Label>
              <Select value={formPlatform} onValueChange={setFormPlatform}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Platforms</SelectItem>
                  <SelectItem value="Instagram">Instagram</SelectItem>
                  <SelectItem value="Twitter">Twitter</SelectItem>
                  <SelectItem value="Reddit">Reddit</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="threshold">Minimum Confidence (%)</Label>
              <Input
                id="threshold"
                type="number"
                min="0"
                max="100"
                value={formThreshold}
                onChange={(e) => setFormThreshold(e.target.value)}
              />
            </div>

            <div className="space-y-3">
              <Label>Notification Channels</Label>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Slack className="h-4 w-4 text-purple-600" />
                    <span className="text-sm">Slack</span>
                  </div>
                  <Switch checked={formSlack} onCheckedChange={setFormSlack} />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">Email</span>
                  </div>
                  <Switch checked={formEmail} onCheckedChange={setFormEmail} />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bell className="h-4 w-4 text-gray-600" />
                    <span className="text-sm">In-App</span>
                  </div>
                  <Switch checked={formInApp} onCheckedChange={setFormInApp} />
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveRule} className="bg-blue-600 hover:bg-blue-700">
              {editingRule ? 'Save Changes' : 'Create Rule'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
