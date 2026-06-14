'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { calculateEmissions, CalculatorInputs, EmissionBreakdown, DEFAULT_CALCULATOR_INPUTS } from '../emissions';
import { isFirebaseConfigured, auth, db } from '../firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, GoogleAuthProvider, signInWithCredential, signInWithPopup } from 'firebase/auth';
import { doc, getDoc, setDoc, collection, query, where, getDocs, addDoc, updateDoc, orderBy, limit } from 'firebase/firestore';

// Types and Interfaces
export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  xp: number;
  level: string;
  badges: string[];
  createdAt: string;
}

export interface FootprintRecord extends EmissionBreakdown {
  id: string;
  userId: string;
  createdAt: string;
  inputs: CalculatorInputs;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  xp: number;
  category: 'Transport' | 'Energy' | 'Food' | 'Water' | 'Shopping';
  completed: boolean;
  activeCount: number;
}

export interface LeaderboardUser {
  userId: string;
  displayName: string;
  photoURL: string;
  score: number;
  xp: number;
  rank: number;
}

export interface WeeklyTask {
  id: string;
  day: string;
  task: string;
  category: string;
  completed: boolean;
  xp: number;
}

export interface ImageAnalysisRecord {
  id: string;
  userId: string;
  timestamp: string;
  imageUrl: string;
  analysisType: 'general' | 'bill';
  results: {
    impactLevel: 'High' | 'Medium' | 'Low';
    riskScore: number;
    detectedConcerns: string[];
    suggestions: string[];
    unitsConsumed?: number;
    billingPeriod?: string;
    totalConsumption?: number;
  };
}

export interface TravelPredictionRecord {
  id: string;
  userId: string;
  timestamp: string;
  source: string;
  destination: string;
  comparison: Array<{
    type: string;
    emissions: number;
    cost: number;
    time: string;
    isGreenest: boolean;
  }>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface AppContextType {
  // Auth
  user: UserProfile | null;
  loading: boolean;
  isFirebaseActive: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, displayName: string, password?: string) => Promise<void>;
  loginWithGoogle: (email?: string, displayName?: string, photoURL?: string) => Promise<void>;
  logout: () => Promise<void>;

  // Footprints
  footprints: FootprintRecord[];
  currentFootprint: FootprintRecord | null;
  saveCalculatorInputs: (inputs: CalculatorInputs) => Promise<FootprintRecord>;

  // Challenges & Gamification
  challenges: Challenge[];
  toggleChallenge: (challengeId: string) => void;
  xp: number;
  addXP: (amount: number) => void;
  badges: string[];
  claimBadge: (badgeName: string) => void;

  // Weekly Tasks
  weeklyTasks: WeeklyTask[];
  toggleWeeklyTask: (taskId: string) => void;
  generateWeeklyTasks: () => void;

  // Leaderboard
  leaderboard: LeaderboardUser[];

  // Analyses (Vision & Bills)
  imageAnalyses: ImageAnalysisRecord[];
  addImageAnalysis: (record: Omit<ImageAnalysisRecord, 'id' | 'userId' | 'timestamp'>) => Promise<void>;

  // Travel Predictions
  travelPredictions: TravelPredictionRecord[];
  addTravelPrediction: (record: Omit<TravelPredictionRecord, 'id' | 'userId' | 'timestamp'>) => Promise<void>;

  // AI Chatbot
  chatHistory: ChatMessage[];
  addChatMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  clearChat: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initial Mock Challenges
const INITIAL_CHALLENGES: Challenge[] = [
  { id: 'ch_1', title: 'No Plastic Day', description: 'Avoid single-use plastics for a full 24 hours.', xp: 50, category: 'Shopping', completed: false, activeCount: 1240 },
  { id: 'ch_2', title: 'Green Commute Week', description: 'Use public transport, bike, or walk to work/school for 5 days.', xp: 150, category: 'Transport', completed: false, activeCount: 840 },
  { id: 'ch_3', title: 'Energy Saving Challenge', description: 'Keep the AC off and turn off idle appliances for a day.', xp: 80, category: 'Energy', completed: false, activeCount: 2150 },
  { id: 'ch_4', title: 'Water Conservation Challenge', description: 'Limit shower time to 5 minutes and reuse gray water.', xp: 60, category: 'Water', completed: false, activeCount: 920 },
  { id: 'ch_5', title: 'Plant-Based Eating', description: 'Eat entirely vegan or vegetarian meals for 3 consecutive days.', xp: 100, category: 'Food', completed: false, activeCount: 1100 }
];

const INITIAL_WEEKLY_TASKS: WeeklyTask[] = [
  { id: 'wt_1', day: 'Monday', task: 'Walk or bike for travel distances under 3km', category: 'Transport', completed: false, xp: 20 },
  { id: 'wt_2', day: 'Tuesday', task: 'Avoid all single-use plastics', category: 'Shopping', completed: false, xp: 20 },
  { id: 'wt_3', day: 'Wednesday', task: 'Unplug chargers and appliances when not in use', category: 'Energy', completed: false, xp: 20 },
  { id: 'wt_4', day: 'Thursday', task: 'Eat 100% plant-based (vegan/vegetarian) meals today', category: 'Food', completed: false, xp: 20 },
  { id: 'wt_5', day: 'Friday', task: 'Turn off the water tap while brushing teeth', category: 'Water', completed: false, xp: 20 },
  { id: 'wt_6', day: 'Saturday', task: 'Sort household waste into recyclables and organic compost', category: 'Shopping', completed: false, xp: 30 },
  { id: 'wt_7', day: 'Sunday', task: 'Review weekly carbon consumption stats', category: 'Energy', completed: false, xp: 10 },
];

const MOCK_LEADERBOARD: LeaderboardUser[] = [
  { userId: 'u_1', displayName: 'Elena Rostova', photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', score: 94, xp: 2450, rank: 1 },
  { userId: 'u_2', displayName: 'Marcus Vance', photoURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', score: 88, xp: 1820, rank: 2 },
  { userId: 'u_3', displayName: 'Jane Patel', photoURL: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150', score: 85, xp: 1600, rank: 3 },
  { userId: 'u_4', displayName: 'Kenji Sato', photoURL: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', score: 79, xp: 1210, rank: 4 },
  { userId: 'u_5', displayName: 'Siddharth Nair', photoURL: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150', score: 74, xp: 950, rank: 5 }
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [footprints, setFootprints] = useState<FootprintRecord[]>([]);
  const [challenges, setChallenges] = useState<Challenge[]>(INITIAL_CHALLENGES);
  const [weeklyTasks, setWeeklyTasks] = useState<WeeklyTask[]>(INITIAL_WEEKLY_TASKS);
  const [imageAnalyses, setImageAnalyses] = useState<ImageAnalysisRecord[]>([]);
  const [travelPredictions, setTravelPredictions] = useState<TravelPredictionRecord[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>(MOCK_LEADERBOARD);

  const isFirebaseActive = isFirebaseConfigured;

  // Initialize and Sync LocalState
  useEffect(() => {
    if (isFirebaseActive && auth) {
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          try {
            // Fetch profile
            const userRef = doc(db, 'users', firebaseUser.uid);
            const userSnap = await getDoc(userRef);
            let profile: UserProfile;

            if (userSnap.exists()) {
              profile = userSnap.data() as UserProfile;
            } else {
              const isGoogle = firebaseUser.providerData.some((p) => p.providerId === 'google.com');
              profile = {
                uid: firebaseUser.uid,
                email: firebaseUser.email || '',
                displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Eco Guardian',
                photoURL: firebaseUser.photoURL || `https://api.dicebear.com/7.x/adventurer/svg?seed=${firebaseUser.uid}`,
                xp: isGoogle ? 120 : 100,
                level: 'Eco Beginner',
                badges: isGoogle ? ['first_login', 'google_verified'] : ['first_login'],
                createdAt: new Date().toISOString()
              };
              await setDoc(userRef, profile);
            }
            setUser(profile);

            // Fetch Footprints
            const footQuery = query(collection(db, 'footprints'), where('userId', '==', firebaseUser.uid), orderBy('createdAt', 'desc'));
            const querySnap = await getDocs(footQuery);
            const fetchedFootprints: FootprintRecord[] = [];
            querySnap.forEach((d) => {
              fetchedFootprints.push({ id: d.id, ...d.data() } as FootprintRecord);
            });
            setFootprints(fetchedFootprints);

            // Load other items from DB
            const imgQuery = query(collection(db, 'imageAnalysis'), where('userId', '==', firebaseUser.uid), orderBy('timestamp', 'desc'));
            const imgSnap = await getDocs(imgQuery);
            const imgs: ImageAnalysisRecord[] = [];
            imgSnap.forEach((d) => {
              imgs.push({ id: d.id, ...d.data() } as ImageAnalysisRecord);
            });
            setImageAnalyses(imgs);

            const travelQuery = query(collection(db, 'travelPredictions'), where('userId', '==', firebaseUser.uid), orderBy('timestamp', 'desc'));
            const travelSnap = await getDocs(travelQuery);
            const travels: TravelPredictionRecord[] = [];
            travelSnap.forEach((d) => {
              travels.push({ id: d.id, ...d.data() } as TravelPredictionRecord);
            });
            setTravelPredictions(travels);

          } catch (err) {
            console.error("Firebase auth syncing error", err);
          }
        } else {
          setUser(null);
          // Set standard mock user for demo
          loadMockDemo();
        }
        setLoading(false);
      });
      return unsubscribe;
    } else {
      // Offline / Local Mock setup
      loadMockDemo();
      setLoading(false);
    }
  }, [isFirebaseActive]);

  // Load Mock Profile & Footprints for local demo
  const loadMockDemo = () => {
    const cachedUser = localStorage.getItem('ecolens_user');
    const cachedFootprints = localStorage.getItem('ecolens_footprints');
    const cachedChallenges = localStorage.getItem('ecolens_challenges');
    const cachedTasks = localStorage.getItem('ecolens_tasks');
    const cachedImages = localStorage.getItem('ecolens_images');
    const cachedTravel = localStorage.getItem('ecolens_travel');

    if (cachedUser) {
      setUser(JSON.parse(cachedUser));
    } else {
      const demoUser: UserProfile = {
        uid: 'demo_user_123',
        email: 'demo@ecolens.ai',
        displayName: 'Eco Pioneer',
        photoURL: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
        xp: 150,
        level: 'Eco Beginner',
        badges: ['first_login'],
        createdAt: new Date().toISOString()
      };
      setUser(demoUser);
      localStorage.setItem('ecolens_user', JSON.stringify(demoUser));
    }

    if (cachedFootprints) {
      setFootprints(JSON.parse(cachedFootprints));
    } else {
      // Create some historical footprint months so stats page looks great
      const baseInputs = DEFAULT_CALCULATOR_INPUTS;
      const decEmissions = calculateEmissions({ ...baseInputs, carKm: 600, electricityKwh: 400 });
      const janEmissions = calculateEmissions({ ...baseInputs, carKm: 450, electricityKwh: 300 });
      const febEmissions = calculateEmissions({ ...baseInputs, carKm: 300, electricityKwh: 200 });

      const records: FootprintRecord[] = [
        {
          id: 'rec_1',
          userId: 'demo_user_123',
          createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(), // 2 months ago
          inputs: { ...baseInputs, carKm: 600, electricityKwh: 400 },
          ...decEmissions
        },
        {
          id: 'rec_2',
          userId: 'demo_user_123',
          createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 1 month ago
          inputs: { ...baseInputs, carKm: 450, electricityKwh: 300 },
          ...janEmissions
        },
        {
          id: 'rec_3',
          userId: 'demo_user_123',
          createdAt: new Date().toISOString(), // now
          inputs: { ...baseInputs, carKm: 300, electricityKwh: 200 },
          ...febEmissions
        }
      ].reverse(); // newest first

      setFootprints(records);
      localStorage.setItem('ecolens_footprints', JSON.stringify(records));
    }

    if (cachedChallenges) {
      setChallenges(JSON.parse(cachedChallenges));
    } else {
      setChallenges(INITIAL_CHALLENGES);
    }

    if (cachedTasks) {
      setWeeklyTasks(JSON.parse(cachedTasks));
    } else {
      setWeeklyTasks(INITIAL_WEEKLY_TASKS);
    }

    if (cachedImages) {
      setImageAnalyses(JSON.parse(cachedImages));
    }

    if (cachedTravel) {
      setTravelPredictions(JSON.parse(cachedTravel));
    }
  };

  // Auth Operations
  const login = async (email: string, password: string) => {
    if (isFirebaseActive && auth) {
      await signInWithEmailAndPassword(auth, email, password);
    } else {
      // Local check
      const cached = localStorage.getItem('ecolens_user');
      if (cached) {
        const u = JSON.parse(cached);
        u.email = email;
        setUser(u);
        localStorage.setItem('ecolens_user', JSON.stringify(u));
      }
    }
  };

  const signup = async (email: string, displayName: string, password?: string) => {
    if (isFirebaseActive && auth) {
      const res = await createUserWithEmailAndPassword(auth, email, password || "ecolensSecure123!");
      const profile: UserProfile = {
        uid: res.user.uid,
        email,
        displayName,
        photoURL: `https://api.dicebear.com/7.x/adventurer/svg?seed=${res.user.uid}`,
        xp: 100,
        level: 'Eco Beginner',
        badges: ['first_login'],
        createdAt: new Date().toISOString()
      };
      await setDoc(doc(db, 'users', res.user.uid), profile);
      setUser(profile);
    } else {
      const profile: UserProfile = {
        uid: 'user_' + Math.random().toString(36).substring(2, 9),
        email,
        displayName,
        photoURL: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150`,
        xp: 100,
        level: 'Eco Beginner',
        badges: ['first_login'],
        createdAt: new Date().toISOString()
      };
      setUser(profile);
      localStorage.setItem('ecolens_user', JSON.stringify(profile));
    }
  };

  const loginWithGoogle = async (email?: string, displayName?: string, photoURL?: string) => {
    if (isFirebaseActive && auth) {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } else {
      const mockEmail = email || 'eco.pioneer@gmail.com';
      const mockName = displayName || 'Eco Pioneer';
      const mockPhoto = photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150';
      
      const profile: UserProfile = {
        uid: 'google_user_' + Math.random().toString(36).substring(2, 9),
        email: mockEmail,
        displayName: mockName,
        photoURL: mockPhoto,
        xp: 120,
        level: 'Eco Beginner',
        badges: ['first_login', 'google_verified'],
        createdAt: new Date().toISOString()
      };
      setUser(profile);
      localStorage.setItem('ecolens_user', JSON.stringify(profile));
    }
  };

  const logout = async () => {
    if (isFirebaseActive && auth) {
      await signOut(auth);
    }
    setUser(null);
    localStorage.removeItem('ecolens_user');
    localStorage.removeItem('ecolens_footprints');
    localStorage.removeItem('ecolens_challenges');
    localStorage.removeItem('ecolens_tasks');
    localStorage.removeItem('ecolens_images');
    localStorage.removeItem('ecolens_travel');
  };

  // Footprint Calculator
  const saveCalculatorInputs = async (inputs: CalculatorInputs) => {
    const results = calculateEmissions(inputs);
    const footprintRecord: FootprintRecord = {
      id: 'rec_' + Math.random().toString(36).substring(2, 9),
      userId: user?.uid || 'anonymous',
      createdAt: new Date().toISOString(),
      inputs,
      ...results
    };

    const updatedFootprints = [footprintRecord, ...footprints];
    setFootprints(updatedFootprints);

    // Update Leaderboard
    if (user) {
      const topScore = footprintRecord.score;
      setLeaderboard((prev) => {
        const index = prev.findIndex((l) => l.userId === user.uid);
        let nList = [...prev];
        if (index > -1) {
          nList[index] = { ...nList[index], score: topScore };
        } else {
          nList.push({
            userId: user.uid,
            displayName: user.displayName,
            photoURL: user.photoURL,
            score: topScore,
            xp: user.xp,
            rank: prev.length + 1
          });
        }
        return nList.sort((a, b) => b.score - a.score).map((item, idx) => ({ ...item, rank: idx + 1 }));
      });
    }

    if (isFirebaseActive && db && user) {
      try {
        await addDoc(collection(db, 'footprints'), footprintRecord);
        // add XP for calculator completion
        addXP(30);
        claimBadge('footprint_master');
      } catch (err) {
        console.error("Error saving footprint to Firebase", err);
      }
    } else {
      localStorage.setItem('ecolens_footprints', JSON.stringify(updatedFootprints));
      addXP(30);
      claimBadge('footprint_master');
    }

    return footprintRecord;
  };

  // Gamification & Rewards
  const addXP = (amount: number) => {
    if (!user) return;
    const newXP = user.xp + amount;
    
    // Level boundary: Beginner < 300 XP, Warrior 300 - 800 XP, Hero >= 800 XP
    let newLevel = 'Eco Beginner';
    if (newXP >= 800) newLevel = 'Climate Hero';
    else if (newXP >= 300) newLevel = 'Green Warrior';

    const updatedProfile = { ...user, xp: newXP, level: newLevel };
    setUser(updatedProfile);

    // Claim level badges
    if (newLevel === 'Green Warrior' && !user.badges.includes('warrior_level')) {
      updatedProfile.badges = [...updatedProfile.badges, 'warrior_level'];
    }
    if (newLevel === 'Climate Hero' && !user.badges.includes('hero_level')) {
      updatedProfile.badges = [...updatedProfile.badges, 'hero_level'];
    }

    if (isFirebaseActive && db) {
      updateDoc(doc(db, 'users', user.uid), { xp: newXP, level: newLevel, badges: updatedProfile.badges })
        .catch(console.error);
    } else {
      localStorage.setItem('ecolens_user', JSON.stringify(updatedProfile));
    }
  };

  const claimBadge = (badgeName: string) => {
    if (!user || user.badges.includes(badgeName)) return;
    const updatedProfile = { ...user, badges: [...user.badges, badgeName] };
    setUser(updatedProfile);

    if (isFirebaseActive && db) {
      updateDoc(doc(db, 'users', user.uid), { badges: updatedProfile.badges }).catch(console.error);
    } else {
      localStorage.setItem('ecolens_user', JSON.stringify(updatedProfile));
    }
  };

  const toggleChallenge = (challengeId: string) => {
    const updated = challenges.map((ch) => {
      if (ch.id === challengeId) {
        const nextState = !ch.completed;
        if (nextState) {
          addXP(ch.xp);
          // check if we unlocked a badge
          if (challengeId === 'ch_1') claimBadge('plastic_free');
          if (challengeId === 'ch_2') claimBadge('commute_champion');
        }
        return { ...ch, completed: nextState };
      }
      return ch;
    });

    setChallenges(updated);
    localStorage.setItem('ecolens_challenges', JSON.stringify(updated));
  };

  // Weekly Tasks
  const toggleWeeklyTask = (taskId: string) => {
    const updated = weeklyTasks.map((t) => {
      if (t.id === taskId) {
        const nextState = !t.completed;
        if (nextState) {
          addXP(t.xp);
        }
        return { ...t, completed: nextState };
      }
      return t;
    });
    setWeeklyTasks(updated);
    localStorage.setItem('ecolens_tasks', JSON.stringify(updated));
  };

  const generateWeeklyTasks = () => {
    setWeeklyTasks(INITIAL_WEEKLY_TASKS);
    localStorage.setItem('ecolens_tasks', JSON.stringify(INITIAL_WEEKLY_TASKS));
  };

  // Image & Bill Analyzer
  const addImageAnalysis = async (record: Omit<ImageAnalysisRecord, 'id' | 'userId' | 'timestamp'>) => {
    const newRecord: ImageAnalysisRecord = {
      ...record,
      id: 'img_' + Math.random().toString(36).substring(2, 9),
      userId: user?.uid || 'demo_user_123',
      timestamp: new Date().toISOString()
    };

    const updated = [newRecord, ...imageAnalyses];
    setImageAnalyses(updated);
    addXP(40);
    claimBadge('vision_detector');

    if (isFirebaseActive && db && user) {
      try {
        await addDoc(collection(db, 'imageAnalysis'), newRecord);
      } catch (err) {
        console.error("Firebase error imageAnalysis", err);
      }
    } else {
      localStorage.setItem('ecolens_images', JSON.stringify(updated));
    }
  };

  // Travel Predictions
  const addTravelPrediction = async (record: Omit<TravelPredictionRecord, 'id' | 'userId' | 'timestamp'>) => {
    const newRecord: TravelPredictionRecord = {
      ...record,
      id: 'tr_' + Math.random().toString(36).substring(2, 9),
      userId: user?.uid || 'demo_user_123',
      timestamp: new Date().toISOString()
    };

    const updated = [newRecord, ...travelPredictions];
    setTravelPredictions(updated);
    addXP(20);

    if (isFirebaseActive && db && user) {
      try {
        await addDoc(collection(db, 'travelPredictions'), newRecord);
      } catch (err) {
        console.error("Firebase error travelPredictions", err);
      }
    } else {
      localStorage.setItem('ecolens_travel', JSON.stringify(updated));
    }
  };

  // AI Chatbot
  const addChatMessage = (message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const msg: ChatMessage = {
      ...message,
      id: 'chat_' + Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toISOString()
    };
    setChatHistory((prev) => [...prev, msg]);
  };

  const clearChat = () => {
    setChatHistory([]);
  };

  const currentFootprint = footprints.length > 0 ? footprints[0] : null;
  const userBadges = user?.badges || [];

  return (
    <AppContext.Provider
      value={{
        user,
        loading,
        isFirebaseActive,
        login,
        signup,
        loginWithGoogle,
        logout,
        footprints,
        currentFootprint,
        saveCalculatorInputs,
        challenges,
        toggleChallenge,
        xp: user?.xp || 0,
        addXP,
        badges: userBadges,
        claimBadge,
        weeklyTasks,
        toggleWeeklyTask,
        generateWeeklyTasks,
        leaderboard,
        imageAnalyses,
        addImageAnalysis,
        travelPredictions,
        addTravelPrediction,
        chatHistory,
        addChatMessage,
        clearChat
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
