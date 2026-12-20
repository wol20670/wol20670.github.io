import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' : 아티팩트·GitHub Pages(서브경로)·Vercel 어디서든 상대경로로 동작
export default defineConfig({ base: './', plugins: [react()] })
