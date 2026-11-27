export interface MenuItem {
  label: string
  icon: string
  href?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const menuSections: MenuSection[] = [
  {
    title: 'Menu',
    items: [
      { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
    ],
  },
  {
    title: 'Clínica',
    items: [
      { label: 'Pets', icon: 'paw', href: '/pets' },
      { label: 'Tutores', icon: 'users', href: '/tutores' },
      { label: 'Consultas', icon: 'calendar', href: '/consultas' },
      { label: 'Vacinas', icon: 'shield', href: '/vacinas' },
      { label: 'Veterinários', icon: 'user', href: '/veterinarios' },
    ],
  },
  {
    title: 'Aplicações',
    items: [
      { label: 'Caixa de entrada', icon: 'mail', href: '/inbox', badge: '3' },
      { label: 'Arquivos', icon: 'package', href: '/files' },
      {
        label: 'Financeiro',
        icon: 'dollar',
        children: [
          { label: 'Faturas', icon: 'dollar', href: '/invoice' },
          { label: 'Cobrança', icon: 'tag', href: '/billing' },
        ],
      },
    ],
  },
  {
    title: 'Conta',
    items: [
      { label: 'Perfil', icon: 'user', href: '/profile' },
      { label: 'Configurações', icon: 'settings', href: '/settings' },
    ],
  },
]
