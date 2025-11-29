import React, { useState } from "react";
import { User, Mail, Key, Eye, EyeOff, Copy } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";

export function SettingsPage() {
  const [showSecretKey, setShowSecretKey] = useState(false);
  const [notifications, setNotifications] = useState({
    billing: true,
    uploads: true,
  });

  return (
    <div className="max-w-7xl mx-auto p-8 space-y-8">
      {/* Profile Section */}
      <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
        <div className="mb-6">
          <h2 className="text-white mb-2">Profile</h2>
          <p className="text-slate-400">Manage your account information</p>
        </div>

        <div className="space-y-6">
          {/* Avatar */}
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#4BE0C1] to-[#2C3BFF] flex items-center justify-center shadow-lg shadow-[#4BE0C1]/20">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              <Button
                variant="outline"
                className="border-slate-700 text-slate-300 hover:text-white hover:border-[#4BE0C1] hover:bg-[#4BE0C1]/10 rounded-2xl transition-all"
              >
                Change Avatar
              </Button>
            </div>
          </div>

          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-slate-400">
              Full Name
            </Label>
            <Input
              id="name"
              defaultValue="Sarah Johnson"
              className="bg-white/5 border-slate-700 text-white rounded-2xl focus:border-[#4BE0C1] focus:ring-[#4BE0C1]/20"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-400">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              defaultValue="sarah.johnson@company.com"
              className="bg-white/5 border-slate-700 text-white rounded-2xl focus:border-[#4BE0C1] focus:ring-[#4BE0C1]/20"
            />
          </div>

          <Button className="bg-gradient-to-r from-[#2C3BFF] to-[#4BE0C1] text-white px-6 py-3 rounded-2xl hover:shadow-lg hover:shadow-[#4BE0C1]/20 transition-all">
            Update Profile
          </Button>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
        <div className="mb-6">
          <h2 className="text-white mb-2">Notification Preferences</h2>
          <p className="text-slate-400">Choose what updates you want to receive</p>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-slate-800/30">
            <div>
              <p className="text-white">Billing Alerts</p>
              <p className="text-slate-400 text-sm">Get notified about invoices and payments</p>
            </div>
            <Switch
              checked={notifications.billing}
              onCheckedChange={(checked) =>
                setNotifications({ ...notifications, billing: checked })
              }
              className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-[#2C3BFF] data-[state=checked]:to-[#4BE0C1]"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-slate-800/30">
            <div>
              <p className="text-white">Upload Notifications</p>
              <p className="text-slate-400 text-sm">Updates on file processing status</p>
            </div>
            <Switch
              checked={notifications.uploads}
              onCheckedChange={(checked) =>
                setNotifications({ ...notifications, uploads: checked })
              }
              className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-[#2C3BFF] data-[state=checked]:to-[#4BE0C1]"
            />
          </div>
        </div>
      </div>

      {/* API Keys Section */}
      <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
        <div className="mb-6">
          <h2 className="text-white mb-2">API Keys</h2>
          <p className="text-slate-400">Manage your API credentials for programmatic access</p>
        </div>

        <div className="space-y-6">
          {/* Public Key */}
          <div className="space-y-2">
            <Label className="text-slate-400">Public Key</Label>
            <div className="flex items-center gap-2">
              <Input
                readOnly
                value="pk_live_51J3K4E2eZvKYlo2C..."
                className="bg-white/5 border-slate-700 text-slate-300 rounded-2xl font-mono"
              />
              <Button
                variant="outline"
                size="icon"
                className="border-slate-700 text-slate-400 hover:text-white hover:border-[#4BE0C1] hover:bg-[#4BE0C1]/10 rounded-2xl transition-all"
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Secret Key */}
          <div className="space-y-2">
            <Label className="text-slate-400">Secret Key</Label>
            <div className="flex items-center gap-2">
              <Input
                readOnly
                type={showSecretKey ? "text" : "password"}
                value="sk_live_51J3K4E2eZvKYlo2C..."
                className="bg-white/5 border-slate-700 text-slate-300 rounded-2xl font-mono"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => setShowSecretKey(!showSecretKey)}
                className="border-slate-700 text-slate-400 hover:text-white hover:border-[#4BE0C1] hover:bg-[#4BE0C1]/10 rounded-2xl transition-all"
              >
                {showSecretKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="border-slate-700 text-slate-400 hover:text-white hover:border-[#4BE0C1] hover:bg-[#4BE0C1]/10 rounded-2xl transition-all"
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <Button
              variant="outline"
              className="border-[#FF4D4F] text-[#FF4D4F] hover:bg-[#FF4D4F]/10 rounded-2xl transition-all"
            >
              <Key className="w-4 h-4 mr-2" />
              Regenerate Keys
            </Button>
            <p className="text-slate-500 text-sm">
              Warning: This will invalidate your current keys
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
