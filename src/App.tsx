import './App.css'
import './styles/custom-tailwind.css'
import AppShell from './AppShell'
import MainPage from './pages/MainPage'

function App() {

  return (
    <>

      <AppShell>
        <MainPage />
      </AppShell>
    </>
  )
}

export default App
