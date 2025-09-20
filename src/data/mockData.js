export const mockClub = {
  clubId: "club-1",
  name: "Praha Nohejbal Club",
  description: "Premier Nohejbal club in Prague, promoting the traditional Czech sport",
  logoUrl: "/logo.png",
  ownerWalletAddress: "0x123...",
};

export const mockMembers = [
  {
    memberId: "member-1",
    clubId: "club-1",
    walletAddress: "0x123...",
    name: "Jan Novák",
    email: "jan.novak@email.com",
    phoneNumber: "+420 123 456 789",
    membershipStatus: "active",
    joinDate: "2024-01-15",
    paymentHistory: [
      { date: "2024-01-15", amount: "$30", type: "membership" },
      { date: "2023-12-15", amount: "$30", type: "membership" }
    ]
  },
  {
    memberId: "member-2",
    clubId: "club-1",
    walletAddress: "0x456...",
    name: "Petra Svobodová",
    email: "petra.svoboda@email.com",
    phoneNumber: "+420 987 654 321",
    membershipStatus: "active",
    joinDate: "2024-02-01",
    paymentHistory: [
      { date: "2024-02-01", amount: "$30", type: "membership" }
    ]
  },
  {
    memberId: "member-3",
    clubId: "club-1",
    walletAddress: "0x789...",
    name: "Tomáš Dvořák",
    email: "tomas.dvorak@email.com",
    phoneNumber: "+420 555 123 456",
    membershipStatus: "pending",
    joinDate: "2024-03-10",
    paymentHistory: []
  }
];

export const mockEvents = [
  {
    eventId: "event-1",
    clubId: "club-1",
    name: "Weekly Training Session",
    description: "Regular training for all skill levels",
    dateTime: "2024-01-20T18:00:00",
    location: "Local Sports Center Court 1",
    rsvpCount: 8,
    maxAttendees: 12
  },
  {
    eventId: "event-2",
    clubId: "club-1",
    name: "Inter-club Championship",
    description: "Competitive tournament against other Prague clubs",
    dateTime: "2024-01-27T10:00:00",
    location: "Central Sports Complex",
    rsvpCount: 15,
    maxAttendees: 20
  },
  {
    eventId: "event-3",
    clubId: "club-1",
    name: "Beginners Workshop",
    description: "Introduction to Nohejbal for new players",
    dateTime: "2024-02-03T16:00:00",
    location: "Local Sports Center Court 2",
    rsvpCount: 5,
    maxAttendees: 10
  }
];

export const mockCommunications = [
  {
    communicationId: "comm-1",
    clubId: "club-1",
    senderWalletAddress: "0x123...",
    message: "Welcome everyone to our new digital platform! 🎉",
    timestamp: "2024-01-15T09:00:00",
    recipientType: "all"
  },
  {
    communicationId: "comm-2",
    clubId: "club-1",
    senderWalletAddress: "0x456...",
    message: "Great training session yesterday! Looking forward to the championship.",
    timestamp: "2024-01-18T20:30:00",
    recipientType: "all"
  }
];

export const mockFundraisers = [
  {
    fundraiserId: "fund-1",
    clubId: "club-1",
    name: "New Equipment Fund",
    description: "Raising funds for new nets, balls, and court maintenance equipment",
    goalAmount: 1000,
    currentAmount: 350,
    startDate: "2024-01-10",
    endDate: "2024-03-10"
  },
  {
    fundraiserId: "fund-2",
    clubId: "club-1",
    name: "Tournament Travel Fund",
    description: "Support our team's participation in the National Championships",
    goalAmount: 2000,
    currentAmount: 750,
    startDate: "2024-02-01",
    endDate: "2024-04-01"
  }
];