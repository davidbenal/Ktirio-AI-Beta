import { ReactNode, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  ImageIcon,
  Settings,
  CreditCard,
  Menu,
  X,
  LogOut,
  User,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

interface AppLayoutProps {
  children: ReactNode;
}

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    name: 'Galeria',
    path: '/',
    icon: <Home className="w-5 h-5" />,
  },
  {
    name: 'Editor',
    path: '/editor',
    icon: <ImageIcon className="w-5 h-5" />,
  },
  {
    name: 'Pricing',
    path: '/pricing',
    icon: <CreditCard className="w-5 h-5" />,
  },
  {
    name: 'Configurações',
    path: '/settings',
    icon: <Settings className="w-5 h-5" />,
  },
];

/**
 * Layout principal do app com sidebar, header e área de conteúdo
 * Inclui navegação, user menu e controles de crédito
 */
export default function AppLayout({ children }: AppLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    // TODO: Implementar logout via Firebase Auth
    console.log('Logout clicked');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Header */}
      <header className="bg-white border-b border-[#ECECF0] sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Logo + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-[#FAFAFA] rounded-lg transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#030213]" />
              ) : (
                <Menu className="w-5 h-5 text-[#030213]" />
              )}
            </button>

            <Link to="/" className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-600" />
              <h1 className="text-xl font-bold text-[#030213]">Ktírio AI</h1>
            </Link>
          </div>

          {/* Credits + User Menu */}
          <div className="flex items-center gap-4">
            {/* Credits Badge */}
            <Badge
              variant="outline"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 border-purple-200 bg-purple-50 text-purple-700"
            >
              <Sparkles className="w-4 h-4" />
              <span className="font-semibold">150</span>
              <span className="text-xs">créditos</span>
            </Badge>

            {/* User Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="" alt="User" />
                    <AvatarFallback className="bg-purple-600 text-white text-sm">
                      U
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/settings')}>
                  <User className="w-4 h-4 mr-2" />
                  Perfil
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/settings?tab=billing')}>
                  <CreditCard className="w-4 h-4 mr-2" />
                  Plano e Cobrança
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#ECECF0] bg-white">
            <nav className="px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`
                    flex items-center gap-3 px-3 py-2 rounded-lg transition-colors
                    ${
                      isActive(item.path)
                        ? 'bg-purple-50 text-purple-600'
                        : 'text-[#717182] hover:bg-[#FAFAFA]'
                    }
                  `}
                >
                  {item.icon}
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <div className="flex">
        {/* Sidebar Desktop */}
        <aside className="hidden lg:block w-64 min-h-[calc(100vh-65px)] bg-white border-r border-[#ECECF0]">
          <nav className="p-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg transition-colors
                  ${
                    isActive(item.path)
                      ? 'bg-purple-50 text-purple-600'
                      : 'text-[#717182] hover:bg-[#FAFAFA]'
                  }
                `}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-[calc(100vh-65px)] overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
