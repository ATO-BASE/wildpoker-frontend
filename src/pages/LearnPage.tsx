import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Play, 
  Users, 
  Trophy, 
  Clock, 
  DollarSign, 
  Shield, 
  MessageCircle,
  ArrowRight,
  CheckCircle,
  Star,
  Target,
  Zap
} from "lucide-react";
import { useState } from "react";

const LearnPage = () => {
  const [activeSection, setActiveSection] = useState('basics');

  const sections = [
    { id: 'basics', label: 'How to Play', icon: Play },
    { id: 'tournaments', label: 'Join Tournaments', icon: Trophy },
    { id: 'games', label: 'Join Games', icon: Users },
    { id: 'strategy', label: 'Strategy Tips', icon: Target }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-24">
        {/* Header */}
        <div className="animate-fade-in-up text-center mb-12">
          <h1 className="text-5xl font-bold text-primary mb-4">Learn Wild Poker</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Master the art of poker with our comprehensive guides. From basic gameplay to advanced tournament strategies, 
            learn everything you need to dominate the tables.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {sections.map((section) => {
            const Icon = section.icon;
  return (
              <Button
                key={section.id}
                variant={activeSection === section.id ? "default" : "outline"}
                onClick={() => setActiveSection(section.id)}
                className="flex items-center gap-2 px-6 py-3"
              >
                <Icon className="h-4 w-4" />
                {section.label}
              </Button>
            );
          })}
        </div>

        {/* Content Sections */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          
          {/* How to Play Section */}
          {activeSection === 'basics' && (
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Play className="h-5 w-5 text-primary" />
                    How to Play Wild Poker
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Step 1: Registration */}
                  <div className="border-l-4 border-primary pl-6">
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
                      Create Your Account
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-muted-foreground mb-4">
                          Start your Wild Poker journey by creating a secure account. You'll need to verify your email 
                          and link a wallet for deposits and withdrawals.
                        </p>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            Email verification required
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            Secure wallet integration
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            Profile customization
                          </li>
                        </ul>
                      </div>
                      <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-center">
                        <div className="text-center">
                          <Users className="h-12 w-12 text-primary mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">Account Setup</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Understanding the Interface */}
                  <div className="border-l-4 border-blue-500 pl-6">
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
                      Understanding the Game Interface
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-muted-foreground mb-4">
                          Familiarize yourself with the Wild Poker interface. Each table can accommodate up to 8 players, 
                          and the game starts automatically when the table is full.
                        </p>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-sm">Player positions (max 8)</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                            <span className="text-sm">Community cards area</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                            <span className="text-sm">Pot and betting area</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                            <span className="text-sm">Chat and controls</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                            <Play className="h-8 w-8 text-primary" />
                          </div>
                          <p className="text-sm text-muted-foreground">Game Table Layout</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Basic Gameplay */}
                  <div className="border-l-4 border-green-500 pl-6">
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</span>
                      Basic Gameplay Actions
                    </h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-card border rounded-lg p-4">
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <span className="text-green-500">✓</span> Call
                        </h4>
                        <p className="text-sm text-muted-foreground">Match the current bet to stay in the hand</p>
                      </div>
                      <div className="bg-card border rounded-lg p-4">
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <span className="text-blue-500">↑</span> Raise
                        </h4>
                        <p className="text-sm text-muted-foreground">Increase the bet to put pressure on opponents</p>
                      </div>
                      <div className="bg-card border rounded-lg p-4">
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <span className="text-red-500">✗</span> Fold
                        </h4>
                        <p className="text-sm text-muted-foreground">Give up your hand and forfeit any bets</p>
                      </div>
                    </div>
                  </div>

                  {/* Step 4: Hand Rankings */}
                  <div className="border-l-4 border-purple-500 pl-6">
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <span className="bg-purple-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">4</span>
                      Poker Hand Rankings
                    </h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {[
                        { hand: "Royal Flush", description: "A, K, Q, J, 10 of same suit", strength: "Highest" },
                        { hand: "Straight Flush", description: "Five consecutive cards of same suit", strength: "Very High" },
                        { hand: "Four of a Kind", description: "Four cards of same rank", strength: "High" },
                        { hand: "Full House", description: "Three of a kind + pair", strength: "High" },
                        { hand: "Flush", description: "Five cards of same suit", strength: "Medium-High" },
                        { hand: "Straight", description: "Five consecutive cards", strength: "Medium" },
                        { hand: "Three of a Kind", description: "Three cards of same rank", strength: "Medium" },
                        { hand: "Two Pair", description: "Two different pairs", strength: "Low-Medium" },
                        { hand: "One Pair", description: "Two cards of same rank", strength: "Low" }
                      ].map((hand, index) => (
                        <div key={index} className="bg-card border rounded-lg p-3">
                          <h4 className="font-semibold text-sm">{hand.hand}</h4>
                          <p className="text-xs text-muted-foreground mb-1">{hand.description}</p>
                          <Badge variant={hand.strength === "Highest" ? "default" : "secondary"} className="text-xs">
                            {hand.strength}
                          </Badge>
                        </div>
                      ))}
                    </div>
      </div>

                </CardContent>
              </Card>
            </div>
          )}

          {/* Tournament Section */}
          {activeSection === 'tournaments' && (
            <div className="space-y-8">
        <Card>
          <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-primary" />
                    How to Join Tournaments
                  </CardTitle>
          </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Tournament Overview */}
                  <div className="bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-lg p-6">
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-primary" />
                      Tournament Overview
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Wild Poker tournaments are scheduled events where players compete for prizes. 
                      Each tournament has specific rules, entry fees, and prize structures.
                    </p>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
                        <h4 className="font-semibold">Scheduled Start</h4>
                        <p className="text-sm text-muted-foreground">Tournaments start at specific times</p>
                      </div>
                      <div className="text-center">
                        <DollarSign className="h-8 w-8 text-primary mx-auto mb-2" />
                        <h4 className="font-semibold">Entry Fee</h4>
                        <p className="text-sm text-muted-foreground">Pay to participate and win prizes</p>
                      </div>
                      <div className="text-center">
                        <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                        <h4 className="font-semibold">Multiple Players</h4>
                        <p className="text-sm text-muted-foreground">Compete against other players</p>
                      </div>
                    </div>
                  </div>

                  {/* Step-by-Step Tournament Joining */}
                  <div className="space-y-6">
                    <h3 className="text-2xl font-semibold">Step-by-Step Guide</h3>
                    
                    <div className="border-l-4 border-primary pl-6">
                      <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                        <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
                        Browse Available Tournaments
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <p className="text-muted-foreground mb-4">
                            Visit the Tournaments page to see all available tournaments. You can filter by:
                          </p>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Entry fee amount
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Start time
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Tournament type
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Prize pool
                            </li>
                          </ul>
                        </div>
                        <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-center">
                          <div className="text-center">
                            <Trophy className="h-12 w-12 text-primary mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Tournament List</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-l-4 border-blue-500 pl-6">
                      <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                        <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
                        Check Your Balance
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <p className="text-muted-foreground mb-4">
                            Ensure you have sufficient balance to pay the entry fee. You can deposit funds through:
                          </p>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Wallet integration
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Secure payment methods
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Instant deposits
                            </li>
                          </ul>
                        </div>
                        <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-center">
                          <div className="text-center">
                            <DollarSign className="h-12 w-12 text-primary mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Balance Check</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-l-4 border-green-500 pl-6">
                      <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                        <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</span>
                        Register for Tournament
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <p className="text-muted-foreground mb-4">
                            Click "Register" on your chosen tournament. The system will:
                          </p>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Deduct entry fee from balance
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Add you to participant list
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Send confirmation notification
                            </li>
                          </ul>
                        </div>
                        <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-center">
                          <div className="text-center">
                            <ArrowRight className="h-12 w-12 text-primary mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Registration</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-l-4 border-purple-500 pl-6">
                      <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                        <span className="bg-purple-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">4</span>
                        Join Tournament (15-minute window)
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <p className="text-muted-foreground mb-4">
                            When the tournament starts, you have a 15-minute window to join:
                          </p>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Click "Join Tournament"
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Get assigned to a table
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Start playing immediately
                            </li>
                          </ul>
                        </div>
                        <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-center">
                          <div className="text-center">
                            <Clock className="h-12 w-12 text-primary mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Join Window</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tournament Tips */}
                  <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-6">
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-500" />
                      Pro Tips for Tournament Play
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">Early Stage</h4>
                        <p className="text-sm text-muted-foreground">Play tight, focus on premium hands, avoid marginal situations.</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Middle Stage</h4>
                        <p className="text-sm text-muted-foreground">Start stealing blinds, adjust to stack sizes, look for spots to accumulate chips.</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Late Stage</h4>
                        <p className="text-sm text-muted-foreground">Play aggressively, use position advantage, pressure short stacks.</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Final Table</h4>
                        <p className="text-sm text-muted-foreground">Focus on ICM, avoid big confrontations, play for ladder positions.</p>
                      </div>
                    </div>
                  </div>

          </CardContent>
        </Card>
            </div>
          )}

          {/* Games Section */}
          {activeSection === 'games' && (
            <div className="space-y-8">
        <Card>
          <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    How to Join Games
                  </CardTitle>
          </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Game Types */}
                  <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-lg p-6">
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Types of Games Available
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-2">Cash Games</h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Play with real money chips. Buy-in and cash-out anytime. Perfect for casual play.
                        </p>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            Flexible buy-ins
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            Leave anytime
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            Various stakes
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Tournament Games</h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Scheduled events with fixed buy-ins and prize pools. Competitive play.
                        </p>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            Fixed entry fee
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            Prize distribution
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            Scheduled start
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Step-by-Step Game Joining */}
                  <div className="space-y-6">
                    <h3 className="text-2xl font-semibold">How to Join a Game</h3>
                    
                    <div className="border-l-4 border-primary pl-6">
                      <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                        <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
                        Navigate to Game Rooms
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <p className="text-muted-foreground mb-4">
                            After registering for a tournament, you'll be directed to the game rooms page. 
                            Here you can see all available tables for your tournament.
                          </p>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Available tables
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Player count per table
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Table status
                            </li>
                          </ul>
                        </div>
                        <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-center">
                          <div className="text-center">
                            <Users className="h-12 w-12 text-primary mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Game Rooms</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-l-4 border-blue-500 pl-6">
                      <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                        <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
                        Select a Table
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <p className="text-muted-foreground mb-4">
                            Choose a table with available seats. Tables automatically balance players:
                          </p>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Max 8 players per table
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Auto-balancing system
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Fair distribution
                            </li>
                          </ul>
                        </div>
                        <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-center">
                          <div className="text-center">
                            <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                              <span className="text-primary font-bold">8</span>
                            </div>
                            <p className="text-sm text-muted-foreground">Max Players</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-l-4 border-green-500 pl-6">
                      <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                        <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</span>
                        Join the Game
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <p className="text-muted-foreground mb-4">
                            Click "Join Table" to enter the game. Once seated:
                          </p>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Cannot leave until eliminated
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Game starts when table is full
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Chat with other players
                            </li>
                          </ul>
                        </div>
                        <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-center">
                          <div className="text-center">
                            <Play className="h-12 w-12 text-primary mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Join Game</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-l-4 border-purple-500 pl-6">
                      <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                        <span className="bg-purple-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">4</span>
                        Game Features
                      </h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <p className="text-muted-foreground mb-4">
                            During gameplay, you have access to:
                          </p>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <MessageCircle className="h-4 w-4 text-blue-500" />
                              In-game chat
                            </li>
                            <li className="flex items-center gap-2">
                              <DollarSign className="h-4 w-4 text-green-500" />
                              Pay/refund other players
                            </li>
                            <li className="flex items-center gap-2">
                              <Shield className="h-4 w-4 text-purple-500" />
                              Hand history review
                            </li>
                            <li className="flex items-center gap-2">
                              <Zap className="h-4 w-4 text-yellow-500" />
                              Real-time updates
                            </li>
                          </ul>
                        </div>
                        <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-center">
                          <div className="text-center">
                            <div className="grid grid-cols-2 gap-2">
                              <MessageCircle className="h-6 w-6 text-primary mx-auto" />
                              <DollarSign className="h-6 w-6 text-primary mx-auto" />
                              <Shield className="h-6 w-6 text-primary mx-auto" />
                              <Zap className="h-6 w-6 text-primary mx-auto" />
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">Game Features</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Important Rules */}
                  <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-6">
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Shield className="h-5 w-5 text-red-500" />
                      Important Game Rules
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-red-500">Restrictions</h4>
                        <ul className="space-y-1 text-sm">
                          <li>• Cannot leave once seated</li>
                          <li>• Players with 0 balance are removed</li>
                          <li>• Tables disband if only 4 players remain</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 text-green-500">Features</h4>
                        <ul className="space-y-1 text-sm">
                          <li>• Real-time gameplay</li>
                          <li>• Secure transactions</li>
                          <li>• Fair play guaranteed</li>
                        </ul>
                      </div>
                    </div>
                  </div>

          </CardContent>
        </Card>
            </div>
          )}

          {/* Strategy Section */}
          {activeSection === 'strategy' && (
            <div className="space-y-8">
        <Card>
          <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    Strategy Tips & Advanced Concepts
                  </CardTitle>
          </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Position Play */}
                  <div className="border-l-4 border-primary pl-6">
                    <h3 className="text-xl font-semibold mb-3">Position is Everything</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-muted-foreground mb-4">
                          Your position at the table determines how you should play your hands. 
                          Later positions have more information and control.
                        </p>
                        <div className="space-y-3">
                          <div className="bg-green-500/10 border border-green-500/20 rounded p-3">
                            <h4 className="font-semibold text-green-500 mb-1">Early Position</h4>
                            <p className="text-sm text-muted-foreground">Play tight, premium hands only</p>
                          </div>
                          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded p-3">
                            <h4 className="font-semibold text-yellow-500 mb-1">Middle Position</h4>
                            <p className="text-sm text-muted-foreground">Moderate range, consider opponents</p>
                          </div>
                          <div className="bg-blue-500/10 border border-blue-500/20 rounded p-3">
                            <h4 className="font-semibold text-blue-500 mb-1">Late Position</h4>
                            <p className="text-sm text-muted-foreground">Wider range, steal blinds</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                            <Target className="h-8 w-8 text-primary" />
                          </div>
                          <p className="text-sm text-muted-foreground">Position Strategy</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Starting Hands */}
                  <div className="border-l-4 border-blue-500 pl-6">
                    <h3 className="text-xl font-semibold mb-3">Starting Hand Selection</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                        <h4 className="font-semibold text-green-500 mb-2">Premium Hands</h4>
                        <p className="text-sm text-muted-foreground mb-2">Always play these hands:</p>
                        <ul className="text-xs space-y-1">
                          <li>• AA, KK, QQ, JJ</li>
                          <li>• AK, AQ</li>
                          <li>• Pocket pairs 10+</li>
                        </ul>
                      </div>
                      <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                        <h4 className="font-semibold text-yellow-500 mb-2">Good Hands</h4>
                        <p className="text-sm text-muted-foreground mb-2">Play in position:</p>
                        <ul className="text-xs space-y-1">
                          <li>• Suited connectors</li>
                          <li>• Small pairs</li>
                          <li>• Broadway cards</li>
                        </ul>
                      </div>
                      <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                        <h4 className="font-semibold text-red-500 mb-2">Marginal Hands</h4>
                        <p className="text-sm text-muted-foreground mb-2">Fold most of the time:</p>
                        <ul className="text-xs space-y-1">
                          <li>• Low suited cards</li>
                          <li>• Off-suit connectors</li>
                          <li>• Weak aces</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Betting Strategy */}
                  <div className="border-l-4 border-green-500 pl-6">
                    <h3 className="text-xl font-semibold mb-3">Betting Strategy</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-2">Value Betting</h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Bet when you have the best hand to extract maximum value from opponents.
                        </p>
                        <h4 className="font-semibold mb-2">Bluffing</h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Represent strong hands when you have weak cards to force folds.
                        </p>
                        <h4 className="font-semibold mb-2">Pot Control</h4>
                        <p className="text-sm text-muted-foreground">
                          Manage pot size based on hand strength and opponent tendencies.
                        </p>
                      </div>
                      <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-center">
                        <div className="text-center">
                          <div className="grid grid-cols-2 gap-2 mb-2">
                            <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center text-white text-xs font-bold">V</div>
                            <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white text-xs font-bold">B</div>
                            <div className="w-8 h-8 bg-yellow-500 rounded flex items-center justify-center text-white text-xs font-bold">C</div>
                            <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center text-white text-xs font-bold">F</div>
                          </div>
                          <p className="text-sm text-muted-foreground">Betting Options</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tournament Strategy */}
                  <div className="border-l-4 border-purple-500 pl-6">
                    <h3 className="text-xl font-semibold mb-3">Tournament-Specific Strategy</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-2">Stack Management</h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Adjust your play based on your chip stack relative to blinds and other players.
                        </p>
                        <h4 className="font-semibold mb-2">Bubble Play</h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Be more conservative near the money bubble to secure a payout.
                        </p>
                        <h4 className="font-semibold mb-2">Final Table</h4>
                        <p className="text-sm text-muted-foreground">
                          Focus on ICM (Independent Chip Model) to maximize expected value.
                        </p>
                      </div>
                      <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-center">
                        <div className="text-center">
                          <Trophy className="h-12 w-12 text-primary mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">Tournament Strategy</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Common Mistakes */}
                  <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-6">
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Shield className="h-5 w-5 text-red-500" />
                      Common Mistakes to Avoid
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-red-500">Playing Too Many Hands</h4>
                        <p className="text-sm text-muted-foreground">Stick to premium hands, especially in early position.</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 text-red-500">Ignoring Position</h4>
                        <p className="text-sm text-muted-foreground">Always consider your position before making decisions.</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 text-red-500">Over-bluffing</h4>
                        <p className="text-sm text-muted-foreground">Bluff selectively and with good reason.</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 text-red-500">Tilt Play</h4>
                        <p className="text-sm text-muted-foreground">Stay calm and stick to your strategy after bad beats.</p>
                      </div>
                    </div>
                  </div>

          </CardContent>
        </Card>
      </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default LearnPage;

