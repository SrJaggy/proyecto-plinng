import { BrowserRouter, Routes, Route } from 'react-router-dom'
import IndexPage from '../pages/IndexPage'
import HowItWorks from '../pages/HowItWorks'
import VirtualAssistants from '../pages/VirtualAssistants'
import Pricing from '../pages/Pricing'
import OurDNA from '../pages/OurDNA'
import Layout from '../layouts/Layout'


export default function AppRouter() {
  return (
    
    <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route  path='/' element={<IndexPage />}/>
            <Route  path='/how-it-works' element={<HowItWorks />}/>
            <Route  path='/ai-virtual-assistant' element={<VirtualAssistants />} />
            <Route  path='/pricing' element={<Pricing />}/>
            <Route  path='/our-dna' element={<OurDNA />}/>
            <Route  path='/' element={<IndexPage />}/>
            <Route  path='/' element={<IndexPage />}/>
          </Route>
            
        </Routes>
    </BrowserRouter>
  )
}
