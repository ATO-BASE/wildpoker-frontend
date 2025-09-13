import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Mail, MessageCircle, Users } from "lucide-react";
import ImageSlider from "@/components/ImageSlider";

const AboutPage = () => {
  // Poker table images from local assets
  const pokerTableImages = [
    new URL('../assets/images/slide2/Lucid_Origin_A_highquality_image_of_a_poker_game_with_5_to_8_p_0.jpg', import.meta.url).href,
    new URL('../assets/images/slide2/Lucid_Origin_A_highquality_image_of_a_poker_game_with_5_to_8_p_3.jpg', import.meta.url).href,
    new URL('../assets/images/slide2/Lucid_Origin_a_woman_dealer_with_a_professional_poker_face_and_3.jpg', import.meta.url).href,
    new URL('../assets/images/slide2/Lucid_Origin_I_want_a_depiction_of_a_smart_poker_game_table_wi_0.jpg', import.meta.url).href,
    new URL('../assets/images/slide2/Lucid_Origin_I_want_a_depiction_of_a_smart_poker_game_table_wi_1.jpg', import.meta.url).href,
    new URL('../assets/images/slide2/Lucid_Origin_I_want_a_depiction_of_a_smart_poker_game_table_wi_2.jpg', import.meta.url).href,
    new URL('../assets/images/slide2/Lucid_Origin_I_want_a_depiction_of_a_smart_poker_game_table_wi_3.jpg', import.meta.url).href
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 py-24">
        {/* Hero Section with Image Slider */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Image Slider - Top Left */}
          <div className="lg:col-span-1 animate-fade-in-up">
            <ImageSlider 
              images={pokerTableImages}
              autoPlay={true}
              autoPlayInterval={5000}
              className="h-64 lg:h-80"
            />
          </div>
          
          {/* Title and Description - Top Right */}
          <div className="lg:col-span-2 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <h1 className="text-4xl font-bold text-primary mb-2">About Wild Poker</h1>
            <p className="text-muted-foreground mb-8 text-lg">The ultimate destination for poker enthusiasts - where skill meets strategy in an immersive gaming experience.</p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="text-center p-4 bg-card rounded-lg border">
                <div className="text-2xl font-bold text-primary">8</div>
                <div className="text-sm text-muted-foreground">Players per Table</div>
              </div>
              <div className="text-center p-4 bg-card rounded-lg border">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Tournaments</div>
              </div>
              <div className="text-center p-4 bg-card rounded-lg border">
                <div className="text-2xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Fair Play</div>
              </div>
              <div className="text-center p-4 bg-card rounded-lg border">
                <div className="text-2xl font-bold text-primary">Secure</div>
                <div className="text-sm text-muted-foreground">Transactions</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8 items-start animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <Card>
            <CardHeader>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Wild Poker is a cutting-edge online poker platform designed to deliver the most authentic and engaging poker experience. Our platform combines advanced technology with classic poker gameplay to create an environment where both beginners and seasoned professionals can thrive.</p>
              <p className="text-muted-foreground">We're committed to providing a fair, secure, and entertaining gaming experience that brings together poker enthusiasts from around the world. Whether you're looking to sharpen your skills, compete in tournaments, or simply enjoy casual games with friends, Wild Poker offers something for everyone.</p>
            </CardContent>
          </Card>
          <Card>
             <CardHeader>
              <CardTitle>Meet the Creator</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center pt-6">
                <div className="text-center mb-6">
                    <Avatar className="h-32 w-32 mx-auto mb-4 border-4 border-primary">
                        <AvatarImage src={new URL('../assets/images/avatar/photo_2025-08-25_02-05-20.jpg', import.meta.url).href} alt="Wild Poker Creator" />
                        <AvatarFallback>WP</AvatarFallback>
                    </Avatar>
                    <h3 className="font-semibold text-xl mb-2">Wild Poker Creator</h3>
                    <p className="text-sm text-muted-foreground mb-4">Platform Developer & Poker Enthusiast</p>
                    <p className="text-muted-foreground text-sm max-w-md">Passionate about creating the ultimate poker experience, bringing together cutting-edge technology with the timeless excitement of poker.</p>
                </div>
                
                <div className="w-full space-y-3">
                  <h4 className="font-semibold text-foreground text-center mb-4">Get in Touch</h4>
                  <div className="flex flex-col space-y-2">
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="mailto:discover000922@gmail.com" className="flex items-center">
                        <Mail className="mr-2 h-4 w-4" />
                        discover000922@gmail.com
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="https://t.me/discover000922" target="_blank" rel="noopener noreferrer" className="flex items-center">
                        <MessageCircle className="mr-2 h-4 w-4" />
                        @discover
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="https://discord.com/users/discover000922" target="_blank" rel="noopener noreferrer" className="flex items-center">
                        <Users className="mr-2 h-4 w-4" />
                        discover
                      </a>
                    </Button>
                  </div>
                </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Card>
            <CardHeader>
              <CardTitle>Why Choose Wild Poker?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6 text-muted-foreground">
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Advanced Game Engine</h4>
                  <p>Built with modern web technologies, our platform delivers smooth gameplay with real-time updates and responsive design across all devices.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Tournament System</h4>
                  <p>Compete in organized tournaments with customizable rules, blind structures, and prize pools designed for players of all skill levels.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Community Features</h4>
                  <p>Connect with fellow players through our integrated chat system, hand history analysis, and learning resources to improve your game.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Software Requirements Specification */}
        <div className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Software Requirements Specification</CardTitle>
              <p className="text-muted-foreground">Comprehensive documentation of Wild Poker's features and requirements</p>
            </CardHeader>
            <CardContent className="space-y-8">
              
              {/* Introduction */}
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">1. Introduction</h3>
                <div className="space-y-4 text-muted-foreground">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">1.1 Purpose</h4>
                    <p>The purpose of this document is to define the functional and non-functional requirements of the Wild Poker Platform, including tournament management, gameplay, user flows, and system administration.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">1.2 Scope</h4>
                    <p>Wild Poker is an online poker platform that allows users to register, join tournaments, play poker, and manage transactions securely. Administrators can create and manage tournaments, monitor statistics, and ensure fair play.</p>
                  </div>
                </div>
              </div>

              {/* System Overview */}
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">2. System Overview</h3>
                <div className="space-y-4 text-muted-foreground">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Platform Users:</h4>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li><strong>Admins:</strong> Manage tournaments, monitor statistics, and oversee transactions.</li>
                      <li><strong>Players:</strong> Register, link wallets, join tournaments, and play poker.</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Key Features:</h4>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Tournament creation, modification, and deletion</li>
                      <li>Recurring tournaments (daily, weekly, monthly)</li>
                      <li>Secure wallet integration and payment handling</li>
                      <li>Automatic table creation and management</li>
                      <li>In-game chat and payment/refund between players</li>
                      <li>Hand history review for fairness</li>
                      <li>Detailed income and game statistics for admins</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Functional Requirements */}
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">3. Functional Requirements</h3>
                <div className="space-y-6 text-muted-foreground">
                  
                  {/* Admin Features */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">3.1 Admin Features</h4>
                    <div className="space-y-4">
                      <div>
                        <h5 className="font-semibold text-foreground mb-2">3.1.1 Tournament Management</h5>
                        <p className="mb-2">Admins can:</p>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>Create tournaments with banner, name, theme, scheduled start time, validity period, entry fee, funding options, registration deadline, maximum participants, and recurrence settings</li>
                          <li>Modify tournament details at any time</li>
                          <li>Delete tournaments</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-foreground mb-2">3.1.2 Statistics & Reports</h5>
                        <p className="mb-2">Admins can view:</p>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>Daily income statistics (tabular format)</li>
                          <li>Per-tournament statistics</li>
                          <li>Game progress statistics</li>
                          <li>Transaction statistics</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* User Features */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">3.2 User Features</h4>
                    <div className="space-y-4">
                      <div>
                        <h5 className="font-semibold text-foreground mb-2">3.2.1 Registration & Wallet Setup</h5>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>Users must confirm registration via email verification</li>
                          <li>Users must link a wallet and complete payment before tournament registration</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-foreground mb-2">3.2.2 Tournament Registration</h5>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>After payment, users may register for tournaments</li>
                          <li>A 15-minute join window is available before the scheduled start</li>
                          <li>Users can register for multiple tournaments simultaneously</li>
                          <li>Notifications and reminders are sent for upcoming reservations</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-foreground mb-2">3.2.3 Gameplay</h5>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>Automatic table assignment: 8 players per table max</li>
                          <li>Game starts immediately when a table is full</li>
                          <li>Players can use balance to pay or refund other players</li>
                          <li>Players can chat with other players at the table</li>
                          <li>Players cannot leave once seated</li>
                          <li>Players with 0 balance are automatically removed</li>
                          <li>If only 4 players remain at a table, the table is disbanded and players are redistributed</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-foreground mb-2">3.2.4 Post-Game</h5>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>Users can review hand histories of all previous table players</li>
                          <li>Results and awards are displayed after tournaments</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Non-Functional Requirements */}
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">4. Non-Functional Requirements</h3>
                <div className="space-y-4 text-muted-foreground">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">4.1 Security</h4>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>All tables and communications must be encrypted to prevent eavesdropping</li>
                      <li>Wallet transactions must be secure and verifiable</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">4.2 Performance</h4>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>The system should handle multiple concurrent tournaments</li>
                      <li>Table assignments and redistributions must occur in real-time</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">4.3 Reliability</h4>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Failover handling for table redistribution</li>
                      <li>Notifications must be guaranteed to reach users</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">4.4 Usability</h4>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Simple and intuitive UI for both admins and players</li>
                      <li>Clear tournament details and participation rules</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Use Cases */}
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">5. Use Cases</h3>
                <div className="space-y-4 text-muted-foreground">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-2">5.1 Create Tournament (Admin)</h4>
                      <p><strong>Actors:</strong> Admin</p>
                      <p><strong>Description:</strong> Admin creates a tournament with required fields (banner, name, schedule, etc.).</p>
                      <p><strong>Outcome:</strong> Tournament is added to the system.</p>
                    </div>
                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-2">5.2 Register for Tournament (User)</h4>
                      <p><strong>Actors:</strong> Player</p>
                      <p><strong>Description:</strong> User verifies email, links wallet, pays fee, and registers for a tournament.</p>
                      <p><strong>Outcome:</strong> User is added to the tournament list.</p>
                    </div>
                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-2">5.3 Join Tournament (User)</h4>
                      <p><strong>Actors:</strong> Player</p>
                      <p><strong>Description:</strong> Player joins within 15-minute window before tournament start.</p>
                      <p><strong>Outcome:</strong> Player is seated at a table.</p>
                    </div>
                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold text-foreground mb-2">5.4 Play Game (User)</h4>
                      <p><strong>Actors:</strong> Player</p>
                      <p><strong>Description:</strong> Users interact in-game (play, chat, pay/refund).</p>
                      <p><strong>Outcome:</strong> Game progresses until completion.</p>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold text-foreground mb-2">5.5 Post-Game Review (User)</h4>
                    <p><strong>Actors:</strong> Player</p>
                    <p><strong>Description:</strong> After the tournament, users review hand histories and see results.</p>
                    <p><strong>Outcome:</strong> Transparency and fairness ensured.</p>
                  </div>
                </div>
              </div>

              {/* System Notifications */}
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">6. System Notifications</h3>
                <ul className="list-disc list-inside space-y-1 ml-4 text-muted-foreground">
                  <li>Email confirmation upon registration</li>
                  <li>Reminders for reserved tournaments</li>
                  <li>Game start alerts</li>
                  <li>Results and award notifications</li>
                </ul>
              </div>

              {/* Glossary */}
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">7. Glossary</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p><strong>Tournament:</strong> A scheduled poker event with multiple players.</p>
                  <p><strong>Wallet:</strong> Digital account used for deposits, payments, and refunds.</p>
                  <p><strong>Table:</strong> Virtual poker table with up to 8 players.</p>
                  <p><strong>Hand History:</strong> Record of previous gameplay actions</p>
                </div>
              </div>

            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AboutPage;
