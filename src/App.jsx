import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button.jsx'
import { ExternalLink, Linkedin, Github, Mail, Play, Volume2, VolumeX } from 'lucide-react'
import './App.css'

// Import assets - Real photo
import photoReal from './assets/p.jpg'

// --- NEW AVATAR IMPORTS ---
// Transparent PNGs (Used for main animated elements)
const avatarMain = '/avatars/01.png' // Main Hero / Act V
const avatarCoderEureka = '/avatars/02-excited-coder-eureka.png' // Act II - Coder
const avatarPensive = '/avatars/03.png' // Act I - Pivot
const avatarInstructor = '/avatars/04.png' // Act IV - Instructor
const avatarEntrepreneur = '/avatars/05.png' // Act III - Entrepreneur
const avatarResearcher = '/avatars/06.png' // Act II - Researcher
const avatarGameDev = '/avatars/07.png' // Act III - Game Dev

// JPEGs with Backgrounds (Used for dramatic effect/context)
const avatarBgProfessional = '/avatars/08-bg-professional.jpeg' // Act V - Full Screen Scene
const avatarBgBlueSmile = '/avatars/09-bg-blue-smile.jpeg' // Act II - Evaluator
const avatarBgGardenCasual = '/avatars/10-bg-garden-casual.jpeg' // Act I - Veterinarian
const avatarBgBlueLanyard = '/avatars/11-bg-blue-lanyard.jpeg' // Act IV - Mentoring
const avatarBgGardenBike = '/avatars/12-bg-garden-bike.jpeg' // Final Frame

// Import audio assets
import narrativeOpening from './assets/audio/narrative_opening.wav'
import narrativeTitle from './assets/audio/narrative_title.wav'
import narrativeClosing from './assets/audio/narrative_closing.wav'
import cinematicMusic from './assets/audio/cinematic_music.mp3'
import typewriterSFX from './assets/audio/typewriter_sfx.mp3'

function App() {
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [musicMuted, setMusicMuted] = useState(false)
  const musicRef = useRef(null)
  const { scrollYProgress } = useScroll()

  // Initialize background music
  useEffect(() => {
    musicRef.current = new Audio(cinematicMusic)
    musicRef.current.loop = true
    musicRef.current.volume = 0.3
    
    // Attempt to play music (may be blocked by browser autoplay policy)
    const playMusic = async () => {
      try {
        await musicRef.current.play()
        setMusicPlaying(true)
      } catch (e) {
        console.log('Music autoplay prevented:', e)
        // User will need to click to start music
      }
    }
    
    playMusic()

    return () => {
      if (musicRef.current) {
        musicRef.current.pause()
        musicRef.current = null
      }
    }
  }, [])

  // Toggle music mute
  const toggleMusic = () => {
    if (musicRef.current) {
      if (musicMuted) {
        musicRef.current.volume = 0.3
        setMusicMuted(false)
      } else {
        musicRef.current.volume = 0
        setMusicMuted(true)
      }
    }
  }

  // Play narrative audio at specific scroll positions
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      // Play opening narrative at the start
      if (latest > 0.05 && latest < 0.1) {
        const audio = new Audio(narrativeOpening)
        audio.play().catch(e => console.log('Narrative autoplay prevented:', e))
      }
      
      // Play title narrative at 20% scroll
      if (latest > 0.2 && latest < 0.25) {
        const audio = new Audio(narrativeTitle)
        audio.play().catch(e => console.log('Narrative autoplay prevented:', e))
      }
      
      // Play closing narrative at 90% scroll
      if (latest > 0.9) {
        const audio = new Audio(narrativeClosing)
        audio.play().catch(e => console.log('Narrative autoplay prevented:', e))
      }
    })

    return () => unsubscribe()
  }, [scrollYProgress])

  // Scroll-driven transforms for cinematic parallax effects
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -150])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.2])

  return (
    <div className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-x-hidden">
      {/* Film Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 z-50 origin-left shadow-lg shadow-purple-500/50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Music Control Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 bg-slate-800/80 backdrop-blur-sm p-3 rounded-full border border-purple-500/50 hover:bg-slate-700 transition-all"
      >
        {musicMuted ? <VolumeX className="w-6 h-6 text-purple-400" /> : <Volume2 className="w-6 h-6 text-purple-400" />}
      </motion.button>

      {/* OPENING: THE CINEMATIC TITLE CARD */}
      <motion.section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
      >
        {/* Animated background with film grain effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-purple-900/30 to-pink-900/30" />
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          {/* Main Avatar - Pixar Style with 3D Tilt Effect */}
          <motion.div
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 1.5, type: "spring", bounce: 0.4 }}
            className="mb-12"
          >
            <img
              src={avatarMain}
              alt="Mohammad Allam - Pixar Avatar"
              className="w-64 h-64 md:w-80 md:h-80 mx-auto drop-shadow-2xl"
            />
          </motion.div>

          {/* Cinematic Title with Staggered Wipe */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.2, delayChildren: 0.8 } },
              hidden: {}
            }}
          >
            <motion.h1
              variants={{
                hidden: { y: 100, opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { type: "spring", duration: 1.2 } }
              }}
              className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-lg"
            >
              The Mohammad Allam Story
            </motion.h1>
            <motion.p
              variants={{
                hidden: { y: 50, opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { duration: 0.8 } }
              }}
              className="text-2xl md:text-4xl text-gray-300 font-light mb-4 italic"
            >
              A Cinematic Journey
            </motion.p>
            <motion.p
              variants={{
                hidden: { y: 50, opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { duration: 0.8 } }
              }}
              className="text-xl md:text-2xl text-red-400 font-semibold"
            >
              From Veterinarian to Code Architect
            </motion.p>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="mt-16 animate-bounce"
          >
            <p className="text-sm text-gray-400 mb-2">BEGIN THE JOURNEY ↓</p>
          </motion.div>
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-blue-400/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </motion.section>

      {/* ACT I: THE ORIGIN - FROM STETHOSCOPE TO CODE */}
      <section id="act-1" className="relative min-h-screen py-32 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Veterinarian Scene (Image 10 - Background Image as Faded Photo) */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, type: "spring" }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center gap-12 mb-20"
          >
            <motion.div
              className="w-64 h-64 md:w-80 md:h-80 relative p-4 bg-white/10 shadow-2xl rounded-lg"
              whileInView={{ rotate: [0, 1, -1, 0] }}
              transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            >
              <img
                src={avatarBgGardenCasual}
                alt="Veterinarian Avatar (Faded Photo)"
                className="w-full h-full object-cover rounded-md filter grayscale sepia brightness-110 contrast-120"
              />
              <p className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-black/70 font-serif italic">The Past</p>
            </motion.div>
            <div className="flex-1">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                viewport={{ once: true }}
                className="text-5xl md:text-6xl font-bold mb-6 text-blue-400"
              >
                Act I: The Origin
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                viewport={{ once: true }}
                className="text-2xl md:text-3xl text-gray-300 leading-relaxed"
              >
                My journey didn't start with code... It started with a <span className="text-red-400 font-bold">stethoscope</span>.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                viewport={{ once: true }}
                className="text-xl text-gray-400 mt-4"
              >
                Bachelor of Veterinary Medicine (2007-2012) • Suez Canal University
              </motion.p>
            </div>
          </motion.div>

          {/* The Pivot Story (Image 3 - Pensive Avatar with Focus Pull) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-20"
          >
            <motion.img
              src={avatarPensive}
              alt="Pensive Avatar"
              className="w-48 h-48 mx-auto mb-6 drop-shadow-2xl"
              initial={{ filter: 'blur(10px)', scale: 0.8 }}
              whileInView={{ filter: 'blur(0px)', scale: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
              animate={{ scale: [1, 1.01, 1], transition: { repeat: Infinity, duration: 3, ease: "easeInOut", delay: 2 } }}
              viewport={{ once: true }}
              // Subtle "heartbeat" pulse
            />
            <h3 className="text-3xl font-bold text-purple-400 mb-6">The Pivot</h3>
            <p className="text-xl text-gray-300 leading-relaxed mb-6">
              But life had other plans. When the traditional path closed, I discovered a new passion: <span className="text-blue-400 font-bold">building digital experiences</span>.
            </p>
            <p className="text-xl text-gray-300 leading-relaxed">
              From healing animals to crafting code, I learned that both require <span className="text-pink-400 font-bold">precision, empathy, and problem-solving</span>.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ACT II: THE HUSTLE - MASTERING THE DIGITAL ECOSYSTEM */}
      <section id="act-2" className="relative min-h-screen py-32 px-4 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-purple-400">
              Act II: The Hustle
            </h2>
            <p className="text-2xl text-gray-300">
              The Side Quests That Built the Foundation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Software Tester (Image 2 - Eureka Jump) */}
            <motion.div
              initial={{ opacity: 0, y: 100, rotateY: -90 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ delay: 0 * 0.2, duration: 0.8, type: "spring" }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                boxShadow: `0 30px 60px rgba(59, 130, 246, 0.4)` 
              }}
              className={`bg-gradient-to-br from-slate-800/70 to-slate-900/70 backdrop-blur-sm p-8 rounded-2xl border border-blue-500/40 relative overflow-hidden`}
            >
              <motion.img 
                src={avatarCoderEureka} 
                alt="Software Tester"
                className="w-32 h-32 mx-auto mb-6 drop-shadow-xl"
                whileInView={{ y: [0, -20, 0] }}
                transition={{ duration: 0.5, times: [0, 0.5, 1], ease: "easeOut" }}
                viewport={{ once: true }}
              />
              <h3 className={`text-2xl font-bold text-blue-400 mb-3`}>Software Tester</h3>
              <p className="text-gray-400 mb-2 text-lg">uTest</p>
              <p className="text-sm text-gray-500 mb-4">5+ years</p>
              <p className={`text-blue-400 font-semibold text-lg`}>→ QA & Debugging</p>
            </motion.div>

            {/* Social Media Evaluator (Image 9 - Background Image in Stylized Screen) */}
            <motion.div
              initial={{ opacity: 0, y: 100, rotateY: -90 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ delay: 1 * 0.2, duration: 0.8, type: "spring" }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                boxShadow: `0 30px 60px rgba(168, 85, 247, 0.4)` 
              }}
              className={`bg-gradient-to-br from-slate-800/70 to-slate-900/70 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/40 relative overflow-hidden`}
            >
              <motion.div
                className="w-32 h-32 mx-auto mb-6 drop-shadow-xl border border-white/20 rounded-lg overflow-hidden relative"
                animate={{ y: [0, 0.5, 0], x: [0, 0.5, 0] }} // Subtle jitter
                transition={{ repeat: Infinity, duration: 0.1, ease: "linear" }}
              >
                <img 
                  src={avatarBgBlueSmile} 
                  alt="Social Media Evaluator"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/10 pointer-events-none" style={{ background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.1) 0px, rgba(0,0,0,0.1) 1px, transparent 1px, transparent 2px)' }} />
              </motion.div>
              <h3 className={`text-2xl font-bold text-purple-400 mb-3`}>Social Media Evaluator</h3>
              <p className="text-gray-400 mb-2 text-lg">Appen</p>
              <p className="text-sm text-gray-500 mb-4">4+ years</p>
              <p className={`text-purple-400 font-semibold text-lg`}>→ Content Analysis</p>
            </motion.div>

            {/* Online Footprints Investigator (Image 6 - Data Stream Effect) */}
            <motion.div
              initial={{ opacity: 0, y: 100, rotateY: -90 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ delay: 2 * 0.2, duration: 0.8, type: "spring" }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                boxShadow: `0 30px 60px rgba(236, 72, 153, 0.4)` 
              }}
              className={`bg-gradient-to-br from-slate-800/70 to-slate-900/70 backdrop-blur-sm p-8 rounded-2xl border border-pink-500/40 relative overflow-hidden`}
            >
              <motion.div className="relative w-32 h-32 mx-auto mb-6 drop-shadow-xl">
                <img 
                  src={avatarResearcher} 
                  alt="Online Footprints Investigator"
                  className="w-full h-full"
                />
                {/* Data Stream Effect Overlay */}
                <motion.div
                  className="absolute inset-0 bg-green-400/50"
                  initial={{ clipPath: 'inset(100% 0 0 0)' }}
                  whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
                  transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
                />
                <motion.div
                  className="absolute inset-0 flex flex-col justify-center items-center text-xs font-mono text-white"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.3 }}
                >
                  <p>SEARCHING...</p>
                  <p>MATCH FOUND</p>
                </motion.div>
              </motion.div>
              <h3 className={`text-2xl font-bold text-pink-400 mb-3`}>Online Footprints Investigator</h3>
              <p className="text-gray-400 mb-2 text-lg">Alyce</p>
              <p className="text-sm text-gray-500 mb-4">1+ year</p>
              <p className={`text-pink-400 font-semibold text-lg`}>→ Deep Research</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ACT III: THE CODE WHISPERER - BUILDING REAL PRODUCTS */}
      <section id="act-3" className="relative min-h-screen py-32 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Entrepreneur Scene (Image 5 - CEO Power Stance) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center gap-12 mb-20"
          >
            <motion.img
              src={avatarEntrepreneur}
              alt="Entrepreneur Avatar"
              className="w-64 h-64 md:w-80 md:h-80 drop-shadow-2xl"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, type: "spring", stiffness: 50 }}
            />
            <div className="flex-1">
              <h2 className="text-5xl md:text-6xl font-bold mb-6 text-pink-400">
                Act III: The Code Whisperer
              </h2>
              <p className="text-2xl text-gray-300">
                From Pixels to Profit: Building Real-World Solutions
              </p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, rotateY: 5 }}
              className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 p-10 rounded-3xl border border-blue-500/50 shadow-2xl"
            >
              <h3 className="text-4xl font-bold text-blue-400 mb-6">Offerlna E-Commerce</h3>
              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                Founded and developed e-commerce platforms serving Egypt and Saudi Arabia markets, leveraging modern web technologies (React, Node.js) to create scalable, user-friendly shopping experiences.
              </p>
              <Button 
                variant="outline" 
                size="lg"
                className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white transition-all" 
                asChild
              >
                <a href="https://www.offerlna.com/" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  Visit Store
                </a>
              </Button>
            </motion.div>

            {/* Game Dev (Image 7 - Level Up Effect) */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, rotateY: -5 }}
              className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 p-10 rounded-3xl border border-purple-500/50 shadow-2xl relative overflow-hidden"
            >
              <motion.img 
                src={avatarGameDev} 
                alt="Game Developer Avatar"
                className="w-32 h-32 mx-auto mb-6 drop-shadow-xl"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1, rotate: [0, 360] }}
                transition={{ duration: 0.5, type: "spring", stiffness: 100, delay: 0.5 }}
                viewport={{ once: true }}
              />
              <h3 className="text-4xl font-bold text-purple-400 mb-6">Egyphs Entertainment</h3>
              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                Created and published multiple educational and entertainment games on Google Play, including "Better English: Language Quiz" and "Movie Challenge Quiz."
              </p>
              <Button 
                variant="outline" 
                size="lg"
                className="border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white transition-all" 
                asChild
              >
                <a href="https://play.google.com/store/apps/dev?id=5477578670606209861&hl=en" target="_blank" rel="noopener noreferrer">
                  <Play className="mr-2 h-5 w-5" />
                  View Games
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Featured Project */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center bg-gradient-to-r from-pink-900/30 to-red-900/30 p-12 rounded-3xl border border-pink-500/50"
          >
            <p className="text-gray-400 mb-4 text-xl">Featured Project:</p>
            <a
              href="https://uodeeb.github.io/Egyptourism-app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-4xl font-bold text-pink-400 hover:text-pink-300 transition-colors inline-block hover:scale-105 transform"
            >
              Egyptourism App →
            </a>
          </motion.div>
        </div>
      </section>

      {/* ACT IV: THE LEARNER CHAMPION - TEACHING & MENTORING */}
      <section id="act-4" className="relative min-h-screen py-32 px-4 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            {/* Instructor Avatar (Image 4 - Spotlight Entrance) */}
            <motion.div
              className="w-80 h-80 mx-auto mb-12 drop-shadow-2xl relative overflow-hidden"
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              viewport={{ once: true }}
            >
              <img 
                src={avatarInstructor} 
                alt="Teacher Avatar"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-green-400">
              Act IV: The Learner Champion
            </h2>
            <p className="text-2xl text-gray-300">
              Empowering the Next Generation of Developers
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-green-900/40 to-teal-900/40 p-10 rounded-3xl border border-green-500/50 shadow-2xl"
            >
              <h3 className="text-3xl font-bold text-green-400 mb-6">Frontend Development Instructor</h3>
              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                Teaching HTML, CSS, JavaScript, React, and modern web development best practices to aspiring developers at Techfuze Academy and Almdrasa.com.
              </p>
              <ul className="text-lg text-gray-400 space-y-3">
                <li>✓ 500+ students trained</li>
                <li>✓ 4.8/5 average rating</li>
                <li>✓ Hands-on project-based learning</li>
              </ul>
            </motion.div>

            {/* Mentoring (Image 11 - Background Image in Pulsing Circle) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-teal-900/40 to-cyan-900/40 p-10 rounded-3xl border border-teal-500/50 shadow-2xl relative"
            >
              <motion.div
                className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden border-4 border-teal-400/50 relative"
                animate={{ boxShadow: ["0 0 0 0 rgba(52, 211, 153, 0.4)", "0 0 0 10px rgba(52, 211, 153, 0)", "0 0 0 0 rgba(52, 211, 153, 0.4)"] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              >
                <img 
                  src={avatarBgBlueLanyard} 
                  alt="Mentoring Avatar"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <h3 className="text-3xl font-bold text-teal-400 mb-6">1-on-1 Mentoring</h3>
              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                Personalized coaching sessions on Preply, helping students master frontend development, career guidance, and portfolio building.
              </p>
              <Button 
                variant="outline" 
                size="lg"
                className="border-teal-500 text-teal-400 hover:bg-teal-500 hover:text-white transition-all" 
                asChild
              >
                <a href="https://preply.com/en/tutor/mohammad-allam" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  Book a Session
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ACT V: THE LEGACY - THE NEXT FRAME */}
      <motion.section 
        id="act-5" 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
      >
        {/* Full-Screen Scene (Image 8 - Ken Burns Effect) */}
        <motion.img
          src={avatarBgProfessional}
          alt="Mohammad Allam - Professional Avatar"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1 }}
          whileInView={{ scale: 1.05 }}
          transition={{ duration: 10, ease: "linear" }}
          viewport={{ once: true }}
        />
        {/* Cinematic Overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h2 className="text-6xl md:text-8xl font-bold mb-6 text-yellow-400 drop-shadow-lg">
            Act V: The Legacy
          </h2>
          <p className="text-3xl md:text-5xl text-white font-light mb-8 italic">
            The Next Frame is Yours to Build
          </p>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            My journey has been about transformation and building. Now, let's connect and build your next digital masterpiece.
          </p>
          
          <div className="mt-12 flex justify-center space-x-6">
            <Button 
              variant="default" 
              size="lg"
              className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold transition-all transform hover:scale-105" 
              asChild
            >
              <a href="https://www.linkedin.com/in/mohammad-allam/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-5 w-5" />
                Connect on LinkedIn
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-yellow-500 text-yellow-400 hover:bg-yellow-500/20 transition-all transform hover:scale-105" 
              asChild
            >
              <a href="mailto:mohammad.allam@example.com">
                <Mail className="mr-2 h-5 w-5" />
                Email Me
              </a>
            </Button>
          </div>
        </div>
      </motion.section>

      {/* FINAL FRAME: Conclusion */}
      <section className="py-20 px-4 bg-slate-950 text-center">
        <h3 className="text-4xl font-bold text-gray-400 mb-10">The Director's Cut</h3>
        <img
          src={avatarBgGardenBike}
          alt="Mohammad Allam - Final Frame"
          className="w-full max-w-4xl mx-auto rounded-xl shadow-2xl border border-white/10"
        />
        <p className="text-xl text-gray-500 mt-10">
          Thank you for watching.
        </p>
      </section>
    </div>
  )
}

export default App
