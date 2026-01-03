
import React, { useState, useEffect, useMemo } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged, signInWithCustomToken } from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  onSnapshot, 
  doc, 
  updateDoc, 
  deleteDoc, 
  addDoc, 
  query 
} from 'firebase/firestore';
import { 
  CheckCircle2, 
  Circle, 
  User, 
  Calendar, 
  Plus, 
  Trash2, 
  Check, 
  AlertCircle,
  ClipboardList,
  Clock,
  Sparkles,
  Loader2,
  BrainCircuit,
  X,
  UserPlus,
  TrendingUp,
  AlertTriangle,
  PlayCircle,
  PauseCircle,
  Target,
  Zap,
  ShieldAlert,
  LogIn,
  LogOut,
  Lock,
  FileText,
  FileEdit,
  Link as LinkIcon,
  ExternalLink,
  Paperclip,
  Info
} from 'lucide-react';

const userProvidedConfig = {
  apiKey: "AIzaSyDQYuGczXU6fSrrDdHCzTar4AvU-nFFjIc",
  authDomain: "pkn-checklist.firebaseapp.com",
  projectId: "pkn-checklist",
  storageBucket: "pkn-checklist.firebasestorage.app",
  messagingSenderId: "725409575338",
  appId: "1:725409575338:web:865cb4015a8514b730fbd3"
};

const firebaseConfig = userProvidedConfig;

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = 'pkn-checklist';

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending', icon: PauseCircle, color: 'text-amber-400 bg-amber-400/10 border-amber-500/20' },
  { value: 'in-progress', label: 'In Progress', icon: PlayCircle, color: 'text-indigo-400 bg-indigo-400/10 border-indigo-500/20' },
  { value: 'completed', label: 'Completed', icon: CheckCircle2, color: 'text-emerald-400 bg-emerald-400/10 border-emerald-500/20' }
];

const TEAM_MEMBERS = ["Shameel", "Junaid", "Musthafa", "PK Navas", "Anas"];

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    signInAnonymously(auth);
    return onAuthStateChanged(auth, setUser);
  }, []);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'artifacts', appId, 'public', 'data', 'tasks'));
    return onSnapshot(q, snap => {
      setTasks(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
  }, [user]);

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-6">PKN Command Brief</h1>
      <table className="w-full border border-zinc-800">
        <thead>
          <tr className="bg-zinc-900">
            <th className="p-3">Task</th>
            <th className="p-3">Assignee</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(t => (
            <tr key={t.id} className="border-t border-zinc-800">
              <td className="p-3">{t.task}</td>
              <td className="p-3">{t.assignee}</td>
              <td className="p-3">{t.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
