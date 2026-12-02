import {
  Award, BarChart3, Brain, Briefcase, Camera, Clock, Cloud, DollarSign, Eye, Facebook, FileText, FlaskConical, Gamepad2,
  Globe, GraduationCap, Image, LineChart, Link2, Linkedin, Mail, Megaphone, MessageCircle, MousePointer, MousePointerClick,
  Puzzle, Rocket, Search, Share2, Shield, ShieldCheck, Smartphone, Star, Target, TrendingUp, Trophy, Twitter, Users, Video,
  Wallet, Zap,
} from 'lucide-react'

// Decorative icon per service slug (no copy lives here).
export const SERVICE_ICONS = {
  'search-arbitrage': Search,
  'social-media-marketing': Share2,
  'conversion-optimization': Target,
  monetisation: DollarSign,
  digitalmarketing: BarChart3,
  'growth-marketing': Rocket,
}

// Icon names used by the carried-over content data.
export const ICONS = {
  Award, BarChart3, Brain, Briefcase, Camera, Clock, Cloud, DollarSign, Eye, Facebook, FileText, FlaskConical, Gamepad2,
  Globe, GraduationCap, ImageIcon: Image, LineChart, Link2, Linkedin, Mail, Megaphone, MessageCircle, MousePointer,
  MousePointerClick, Puzzle, Rocket, Search, Share2, Shield, ShieldCheck, Smartphone, Star, Target, TrendingUp, Trophy,
  Twitter, Users, Video, Wallet, Zap,
}

export const iconFor = (name) => ICONS[name] || Search
