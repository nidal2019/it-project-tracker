import React, { useState } from 'react';
import { Download, Globe, Settings } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

const Header = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('DE');

  return (
    <header className="bg-slate-700 text-white px-6 py-3">
      <div className="flex justify-between items-center">
        <div className="text-lg font-medium">
          Solar Portal
        </div>
        
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" className="text-white hover:bg-slate-600">
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-white hover:bg-slate-600">
                <Globe className="w-4 h-4 mr-1" />
                {selectedLanguage}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setSelectedLanguage('DE')}>
                Deutsch
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedLanguage('EN')}>
                English
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedLanguage('FR')}>
                Français
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Button variant="ghost" size="sm" className="text-white hover:bg-slate-600">
            <Settings className="w-4 h-4 mr-2" />
            Cookies
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;