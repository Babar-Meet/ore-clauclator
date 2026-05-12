import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { CalculatorLayout } from '@/components/CalculatorLayout'
import { HomePage } from '@/pages/HomePage'
import { AllEquipmentPage } from '@/pages/AllEquipmentPage'
import { SingleEquipmentPage } from '@/pages/SingleEquipmentPage'
import { GainPage } from '@/pages/GainPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route element={<CalculatorLayout />}>
          <Route path="/all" element={<AllEquipmentPage />} />
          <Route path="/single" element={<SingleEquipmentPage />} />
          <Route path="/gain" element={<GainPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
