import { LucideIcon } from 'lucide-react';

export type Category = 
  | 'Measurement' 
  | 'Construction' 
  | 'Direction' 
  | 'Utilities' 
  | 'Audio' 
  | 'Time' 
  | 'Environment' 
  | 'Extra';

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: Category;
  icon: LucideIcon;
  component: React.ComponentType;
}
