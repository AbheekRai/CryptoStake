import { CasinoHeader } from "@/components/CasinoHeader";
import { CasinoFooter } from "@/components/CasinoFooter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { User, Settings, Trophy, TrendingUp, Wallet, Shield, Bell, Eye } from "lucide-react";
import { toast } from "sonner";

const Profile = () => {
  const [profile, setProfile] = useState({
    username: "CryptoGamer2024",
    email: "player@email.com",
    avatar: "",
    level: 12,
    xp: 8450,
    xpToNext: 1550,
    totalWagered: 125000,
    totalWon: 89500,
    winRate: 68.5,
    favoriteGame: "Dice",
    joinDate: "March 2024"
  });

  const [settings, setSettings] = useState({
    notifications: true,
    emailUpdates: false,
    publicProfile: true,
    showBalance: false
  });

  const recentActivity = [
    { type: "win", game: "Dice", amount: 250, time: "2 hours ago" },
    { type: "loss", game: "Slots", amount: -50, time: "4 hours ago" },
    { type: "win", game: "Coin Flip", amount: 100, time: "6 hours ago" },
    { type: "tournament", game: "Weekly High Roller", amount: 1500, time: "1 day ago" },
    { type: "loss", game: "Blackjack", amount: -75, time: "2 days ago" }
  ];

  const achievements = [
    { name: "First Win", description: "Win your first game", unlocked: true, icon: "🎉" },
    { name: "High Roller", description: "Bet over $1,000", unlocked: true, icon: "💎" },
    { name: "Lucky Streak", description: "Win 10 games in a row", unlocked: true, icon: "🍀" },
    { name: "Tournament Champion", description: "Win a tournament", unlocked: false, icon: "👑" },
    { name: "VIP Status", description: "Reach level 25", unlocked: false, icon: "⭐" }
  ];

  const updateProfile = () => {
    toast.success("Profile updated successfully!");
  };

  const updateSettings = () => {
    toast.success("Settings saved!");
  };

  return (
    <div className="min-h-screen bg-background">
      <CasinoHeader />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <section className="text-center mb-12">
            <div className="flex justify-center items-center gap-3 mb-4">
              <User className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold">Player Profile</h1>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Overview */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="game-card text-center">
                <div className="space-y-4">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary-glow rounded-full mx-auto flex items-center justify-center">
                    <User className="w-12 h-12 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{profile.username}</h3>
                    <p className="text-muted-foreground">{profile.email}</p>
                    <Badge variant="secondary" className="mt-2 bg-casino-surface">
                      Level {profile.level}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>XP Progress</span>
                      <span>{profile.xp}/{profile.xp + profile.xpToNext}</span>
                    </div>
                    <div className="w-full bg-casino-surface rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary to-primary-glow h-2 rounded-full"
                        style={{ width: `${(profile.xp / (profile.xp + profile.xpToNext)) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="game-card">
                <div className="space-y-4">
                  <h4 className="font-semibold flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Quick Stats
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Wagered:</span>
                      <span className="font-semibold">${profile.totalWagered.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Won:</span>
                      <span className="font-semibold text-casino-gold">${profile.totalWon.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Win Rate:</span>
                      <span className="font-semibold text-casino-green">{profile.winRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Favorite Game:</span>
                      <span className="font-semibold">{profile.favoriteGame}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Member Since:</span>
                      <span className="font-semibold">{profile.joinDate}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="activity" className="w-full">
                <TabsList className="grid w-full grid-cols-4 mb-8 bg-casino-elevated">
                  <TabsTrigger value="activity" className="data-[state=active]:bg-primary">
                    Activity
                  </TabsTrigger>
                  <TabsTrigger value="achievements" className="data-[state=active]:bg-primary">
                    Achievements
                  </TabsTrigger>
                  <TabsTrigger value="edit" className="data-[state=active]:bg-primary">
                    Edit Profile
                  </TabsTrigger>
                  <TabsTrigger value="settings" className="data-[state=active]:bg-primary">
                    Settings
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="activity" className="space-y-6">
                  <Card className="game-card">
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold">Recent Activity</h3>
                      <div className="space-y-3">
                        {recentActivity.map((activity, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-casino-surface rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className={`w-2 h-2 rounded-full ${
                                activity.type === 'win' ? 'bg-casino-gold' :
                                activity.type === 'tournament' ? 'bg-casino-purple' :
                                'bg-casino-red'
                              }`} />
                              <div>
                                <div className="font-semibold">{activity.game}</div>
                                <div className="text-sm text-muted-foreground">{activity.time}</div>
                              </div>
                            </div>
                            <div className={`font-bold ${
                              activity.amount > 0 ? 'text-casino-gold' : 'text-casino-red'
                            }`}>
                              {activity.amount > 0 ? '+' : ''}${Math.abs(activity.amount)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </TabsContent>

                <TabsContent value="achievements" className="space-y-6">
                  <Card className="game-card">
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <Trophy className="w-6 h-6 text-secondary" />
                        <h3 className="text-xl font-bold">Achievements</h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {achievements.map((achievement, index) => (
                          <div
                            key={index}
                            className={`p-4 rounded-lg border-2 ${
                              achievement.unlocked 
                                ? 'bg-casino-surface border-casino-gold' 
                                : 'bg-casino-dark border-border opacity-50'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{achievement.icon}</span>
                              <div>
                                <div className="font-semibold">{achievement.name}</div>
                                <div className="text-sm text-muted-foreground">{achievement.description}</div>
                              </div>
                              {achievement.unlocked && (
                                <Badge variant="secondary" className="ml-auto bg-casino-gold text-black">
                                  ✓
                                </Badge>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </TabsContent>

                <TabsContent value="edit" className="space-y-6">
                  <Card className="game-card">
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold">Edit Profile</h3>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Username</label>
                          <Input
                            value={profile.username}
                            onChange={(e) => setProfile(prev => ({ ...prev, username: e.target.value }))}
                            className="bg-casino-surface"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Email</label>
                          <Input
                            value={profile.email}
                            onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                            className="bg-casino-surface"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Avatar URL</label>
                          <Input
                            value={profile.avatar}
                            onChange={(e) => setProfile(prev => ({ ...prev, avatar: e.target.value }))}
                            placeholder="https://example.com/avatar.jpg"
                            className="bg-casino-surface"
                          />
                        </div>
                        <Button variant="bet" onClick={updateProfile} className="w-full">
                          Update Profile
                        </Button>
                      </div>
                    </div>
                  </Card>
                </TabsContent>

                <TabsContent value="settings" className="space-y-6">
                  <Card className="game-card">
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <Settings className="w-6 h-6" />
                        <h3 className="text-xl font-bold">Account Settings</h3>
                      </div>
                      
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Bell className="w-5 h-5 text-muted-foreground" />
                            <div>
                              <div className="font-semibold">Push Notifications</div>
                              <div className="text-sm text-muted-foreground">Receive game and promotion alerts</div>
                            </div>
                          </div>
                          <Button
                            variant={settings.notifications ? "bet" : "surface"}
                            size="sm"
                            onClick={() => setSettings(prev => ({ ...prev, notifications: !prev.notifications }))}
                          >
                            {settings.notifications ? "On" : "Off"}
                          </Button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Wallet className="w-5 h-5 text-muted-foreground" />
                            <div>
                              <div className="font-semibold">Email Updates</div>
                              <div className="text-sm text-muted-foreground">Receive weekly summary emails</div>
                            </div>
                          </div>
                          <Button
                            variant={settings.emailUpdates ? "bet" : "surface"}
                            size="sm"
                            onClick={() => setSettings(prev => ({ ...prev, emailUpdates: !prev.emailUpdates }))}
                          >
                            {settings.emailUpdates ? "On" : "Off"}
                          </Button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Eye className="w-5 h-5 text-muted-foreground" />
                            <div>
                              <div className="font-semibold">Public Profile</div>
                              <div className="text-sm text-muted-foreground">Allow others to view your profile</div>
                            </div>
                          </div>
                          <Button
                            variant={settings.publicProfile ? "bet" : "surface"}
                            size="sm"
                            onClick={() => setSettings(prev => ({ ...prev, publicProfile: !prev.publicProfile }))}
                          >
                            {settings.publicProfile ? "On" : "Off"}
                          </Button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Shield className="w-5 h-5 text-muted-foreground" />
                            <div>
                              <div className="font-semibold">Show Balance</div>
                              <div className="text-sm text-muted-foreground">Display balance in public areas</div>
                            </div>
                          </div>
                          <Button
                            variant={settings.showBalance ? "bet" : "surface"}
                            size="sm"
                            onClick={() => setSettings(prev => ({ ...prev, showBalance: !prev.showBalance }))}
                          >
                            {settings.showBalance ? "On" : "Off"}
                          </Button>
                        </div>

                        <Button variant="bet" onClick={updateSettings} className="w-full">
                          Save Settings
                        </Button>
                      </div>
                    </div>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>

      <CasinoFooter />
    </div>
  );
};

export default Profile;