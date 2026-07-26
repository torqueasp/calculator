import { Calculator } from './components/Calculator'

function App() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-3 py-8 sm:px-6">
      <header className="mb-6 w-full text-center md:w-[90%] lg:w-full lg:max-w-[420px]">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-teal-700">
          Web Calculator
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900">
          Calculate with clarity
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Basic arithmetic for desktop and mobile — built to learn the full
          software lifecycle.
        </p>
      </header>

      <main className="w-full md:w-[90%] lg:w-full lg:max-w-[420px]">
        <Calculator />
      </main>
    </div>
  )
}

export default App
