import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

type Theme = 'classic' | 'cyberpunk' | 'modern'

type ThemeContextType = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext({} as ThemeContextType)

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [theme, setThemeState] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('theme')

    return (savedTheme as Theme) || 'modern'
  })

  function setTheme(theme: Theme) {
    setThemeState(theme)

    localStorage.setItem('theme', theme)
  }

  useEffect(() => {
    document.body.classList.remove(
      'classic',
      'cyberpunk',
      'modern'
    )

    document.body.classList.add(theme)
  }, [theme])

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}