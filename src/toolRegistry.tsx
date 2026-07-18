import React from 'react';
import { 
  Ruler as RulerIcon, 
  RefreshCw, 
  CircleDot, 
  Compass as CompassIcon, 
  Mic, 
  Flashlight as TorchIcon, 
  QrCode, 
  Watch, 
  Calculator as CalcIcon,
  Cloud,
  Navigation,
  Activity,
  Key,
  Type,
  Palette,
  Battery,
  Wifi,
  Eye,
  Hash,
  Grid,
  Trophy
} from 'lucide-react';
import { Tool } from './types';
import Ruler from './components/tools/Ruler';
import UnitConverter from './components/tools/UnitConverter';
import BubbleLevel from './components/tools/BubbleLevel';
import Compass from './components/tools/Compass';
import SoundMeter from './components/tools/SoundMeter';
import Flashlight from './components/tools/Flashlight';
import QRCodeTool from './components/tools/QRCodeTool';
import Stopwatch from './components/tools/Stopwatch';
import Calculator from './components/tools/Calculator';
import { GPSInfo, Weather } from './components/tools/InfoTools';
import BatteryStatus from './components/tools/BatteryStatus';
import Metronome from './components/tools/Metronome';
import Protractor from './components/tools/Protractor';
import Mirror from './components/tools/Mirror';
import RandomGenerator from './components/tools/RandomGenerator';
import NotesTool from './components/tools/NotesTool';
import ScreenGrid from './components/tools/ScreenGrid';
import CricketScorer from './components/tools/CricketScorer';
import PasswordGenerator from './components/tools/PasswordGenerator';
import TextCounter from './components/tools/TextCounter';

// Simple placeholder for yet-to-be-detailed tools
const Placeholder = ({ name }: { name: string }) => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <Activity size={48} className="mb-4 opacity-20" />
    <p>{name} functionality coming soon...</p>
  </div>
);

export const tools: Tool[] = [
  {
    id: 'ruler',
    name: 'On-screen Ruler',
    description: 'Accurate cm/inch ruler for small objects',
    category: 'Measurement',
    icon: RulerIcon,
    component: Ruler
  },
  {
    id: 'unit-converter',
    name: 'Unit Converter',
    description: 'Convert between length, weight, volume, and speed',
    category: 'Measurement',
    icon: RefreshCw,
    component: UnitConverter
  },
  {
    id: 'bubble-level',
    name: 'Bubble Level',
    description: 'Check if surfaces are perfectly horizontal or vertical',
    category: 'Construction',
    icon: CircleDot,
    component: BubbleLevel
  },
  {
    id: 'compass',
    name: 'Digital Compass',
    description: 'Accurate magnetic north orientation',
    category: 'Direction',
    icon: CompassIcon,
    component: Compass
  },
  {
    id: 'sound-meter',
    name: 'Sound Meter',
    description: 'Measure ambient noise levels in decibels',
    category: 'Audio',
    icon: Mic,
    component: SoundMeter
  },
  {
    id: 'flashlight',
    name: 'Flashlight',
    description: 'Use your camera flash as a torch',
    category: 'Utilities',
    icon: TorchIcon,
    component: Flashlight
  },
  {
    id: 'qr-tool',
    name: 'QR Code Tool',
    description: 'Generate and scan QR codes',
    category: 'Utilities',
    icon: QrCode,
    component: QRCodeTool
  },
  {
    id: 'stopwatch',
    name: 'Stopwatch',
    description: 'Precise timer with lap support',
    category: 'Time',
    icon: Watch,
    component: Stopwatch
  },
  {
    id: 'calculator',
    name: 'Scientific Calculator',
    description: 'Basic and advanced calculations',
    category: 'Time',
    icon: CalcIcon,
    component: Calculator
  },
  {
    id: 'random-gen',
    name: 'Random Generator',
    description: 'Numbers, Dice, and Coin Flips',
    category: 'Time',
    icon: Hash,
    component: RandomGenerator
  },
  {
    id: 'gps-info',
    name: 'GPS & Location',
    description: 'Exact coordinates and altitude data',
    category: 'Direction',
    icon: Navigation,
    component: GPSInfo
  },
  {
    id: 'weather',
    name: 'Weather Info',
    description: 'Current local weather and UV index',
    category: 'Environment',
    icon: Cloud,
    component: Weather
  },
  {
    id: 'protactor',
    name: 'Protractor',
    description: 'Measure angles using touch or mouse',
    category: 'Measurement',
    icon: Activity,
    component: Protractor
  },
  {
    id: 'screen-grid',
    name: 'Screen Grid',
    description: 'Alignment grid overlay for your screen',
    category: 'Measurement',
    icon: Grid,
    component: ScreenGrid
  },
  {
    id: 'metronome',
    name: 'Metronome',
    description: 'Keep the beat for musical practice',
    category: 'Audio',
    icon: Activity,
    component: Metronome
  },
  {
    id: 'password-gen',
    name: 'Password Generator',
    description: 'Create secure random passwords',
    category: 'Extra',
    icon: Key,
    component: PasswordGenerator
  },
  {
    id: 'text-counter',
    name: 'Text Counter',
    description: 'Count words, characters and lines',
    category: 'Extra',
    icon: Type,
    component: TextCounter
  },
  {
    id: 'color-picker',
    name: 'Color Picker',
    description: 'Identify and generate hex/rgb colors',
    category: 'Utilities',
    icon: Palette,
    component: () => <Placeholder name="Color Picker" />
  },
  {
    id: 'battery',
    name: 'Battery Status',
    description: 'Monitor device battery health and level',
    category: 'Extra',
    icon: Battery,
    component: BatteryStatus
  },
  {
    id: 'notes',
    name: 'Notes Tool',
    description: 'Quick local sticky notes',
    category: 'Extra',
    icon: Type,
    component: NotesTool
  },
  {
    id: 'mirror',
    name: 'Mirror',
    description: 'Use front camera as a mirror',
    category: 'Utilities',
    icon: Eye,
    component: Mirror
  },
  {
    id: 'cricket-scorer',
    name: 'Cricket Scorer',
    description: 'Track runs, wickets and overs',
    category: 'Extra',
    icon: Trophy,
    component: CricketScorer
  },
  {
    id: 'network',
    name: 'Network Status',
    description: 'Check connection speed and type',
    category: 'Extra',
    icon: Wifi,
    component: () => <Placeholder name="Network Status" />
  }
];
