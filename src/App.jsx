import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button.jsx'
import { ExternalLink, Linkedin, Github, Mail, Play, Volume2, VolumeX, Scroll } from 'lucide-react' // Added Scroll icon
import './App.css'

// Import assets - Real photo
import heroVideo from './assets/doc-vid.mp4' // New Hero Video
import photoReal from './assets/p.jpg'
import tornUpVideo from './assets/torn-up.mp4'

// --- AVATAR IMPORTS ---
// Transparent PNGs (Used for main animated elements)
const avatarMain = '/avatars/01.png' // Main Hero / Act III - The Master
const avatarCoderEureka = '/avatars/02-excited-coder-eureka.png' // Act II - The Launchpad
const avatarPensive = '/avatars/03.png' // Act I - The Doubt
const avatarInstructor = '/avatars/04.png' // Act III - The Guide
const avatarEntrepreneur = '/avatars/05.png' // Act II - The Creation (Entrepreneur)
const avatarResearcher = '/avatars/06.png' // Act II - The Trials
const avatarGameDev = '/avatars/07.png' // Act II - The Creation (Game Dev)

// JPEGs with Backgrounds (Used for dramatic effect/context)
const avatarBgProfessional = '/avatars/08-bg-professional.jpeg' // Act III - The Architect (Final Frame)
const avatarBgBlueSmile = '/avatars/09-bg-blue-smile.jpeg' // Act I - The First Step (Failure)
const avatarBgGardenCasual = '/avatars/10-bg-garden-casual.jpeg' // Act I - The Cage (Old World)
const avatarBgBlueLanyard = '/avatars/11-bg-blue-lanyard.jpeg' // Act III - The Legacy (Mentorship)
const avatarBgGardenBike = '/avatars/12-bg-garden-bike.jpeg' // Final Scene

// Import audio assets
import narrativeOpening from './assets/audio/narrative_opening.wav' // Re-used for VO
import narrativeClosing from './assets/audio/narrative_closing.wav' // Re-used for VO
import cinematicMusic from './assets/audio/cinematic_music.mp3'
// Note: Typewriter SFX is removed to reduce audio elements, replaced with custom SFX logic

// Custom SFX placeholders (will be implemented visually/with existing audio)
const sfxPaperTear = narrativeOpening // Using an existing audio for a sharp sound effect
const sfxDing = narrativeClosing // Using an existing audio for a triumphant sound effect

// --- SCENE MAPPING ---
// Map the sections to an array for Cinema Mode
const SCENES = [
  'title', // 0: Title Card
  'act-1-cage', // 1: Scene 2: The Cage
  'act-1-pivot', // 2: Scene 3: The Breaking Point
  'act-2-launchpad', // 3: Scene 5: The Launchpad
  'act-2-trials', // 4: Scene 6: The Training Montage
  'act-2-creation', // 5: Scene 7: The Creation
  'act-3-return', // 6: Scene 8: The Return
  'act-3-mastery', // 7: Scene 9: The Mastery
  'act-3-architect', // 8: Scene 10: The Architect
  'final-scene', // 9: FINAL SCENE
]

const SCENE_DURATION = 7000 // 7 seconds per scene in Cinema Mode

function App() {
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [musicMuted, setMusicMuted] = useState(false)
  const [isCinemaMode, setIsCinemaMode] = useState(false) // New state for Cinema Mode
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0) // New state for current scene
  const musicRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const mainContainerRef = useRef(null)

  // --- CINEMA MODE LOGIC ---
  useEffect(() => {
    let timer

    if (isCinemaMode) {
      // 1. Disable Scroll
      document.body.style.overflow = 'hidden'
      
      // 2. Auto-play logic
      if (currentSceneIndex < SCENES.length) {
        timer = setTimeout(() => {
          setCurrentSceneIndex(prev => prev + 1)
        }, SCENE_DURATION)
      } else {
        // End of movie, switch back to scroll mode
        setIsCinemaMode(false)
        setCurrentSceneIndex(0) // Reset for next time
      }

      // 3. Focus the current scene (for visual clarity, though scroll is disabled)
      const sceneId = SCENES[currentSceneIndex]
      const sceneElement = document.getElementById(sceneId)
      if (sceneElement) {
        sceneElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else {
      // Re-enable scroll
      document.body.style.overflow = 'auto'
    }

    return () => clearTimeout(timer)
  }, [isCinemaMode, currentSceneIndex])

  // Function to toggle the mode
  const toggleMode = () => {
    setIsCinemaMode(prev => {
      const newState = !prev
      if (newState) {
        setCurrentSceneIndex(0) // Start from the beginning
        // Ensure music is playing and not muted when starting cinema mode
        if (musicRef.current && musicRef.current.paused) {
          musicRef.current.play().catch(e => console.log('Music play failed:', e))
        }
        setMusicMuted(false)
      }
      return newState
    })
  }

  // --- AUDIO LOGIC (Modified for Cinema Mode) ---
  useEffect(() => {
    musicRef.current = new Audio(cinematicMusic)
    musicRef.current.loop = true
    musicRef.current.volume = 0.05 // REDUCED VOLUME for low, uneasy hum
    
    const playMusic = async () => {
      try {
        await musicRef.current.play()
        setMusicPlaying(true)
      } catch (e) {
        console.log('Music autoplay prevented:', e)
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
        musicRef.current.volume = 0.05 // Restore low volume
        setMusicMuted(false)
      } else {
        musicRef.current.volume = 0
        setMusicMuted(true)
      }
    }
  }

  // Play narrative audio at specific scroll positions (Only Opening/Closing VOs)
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (isCinemaMode) return // Disable scroll-based audio in Cinema Mode

      // Play opening narrative at the start (The Call VO)
      if (latest > 0.05 && latest < 0.1) {
        const audio = new Audio(narrativeOpening)
        audio.volume = 0.8 // High volume for VO
        audio.play().catch(e => console.log('Narrative autoplay prevented:', e))
      }
      
      // Play closing narrative at the end (The Blueprint VO)
      if (latest > 0.9) {
        const audio = new Audio(narrativeClosing)
        audio.volume = 0.8 // High volume for VO
        audio.play().catch(e => console.log('Narrative autoplay prevented:', e))
      }
    })

    return () => unsubscribe()
  }, [scrollYProgress, isCinemaMode])

  // Scroll-driven transforms for cinematic parallax effects (Only active in Scroll Mode)
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -150])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.2])

  // Helper component for advanced transitions
  const SceneWrapper = ({ id, index, children }) => {
    const isVisible = isCinemaMode ? index === currentSceneIndex : true
    const isExiting = isCinemaMode ? index === currentSceneIndex - 1 : false
    const isEntering = isCinemaMode ? index === currentSceneIndex : false
    
    const transitionVariants = {
      hidden: { opacity: 0, scale: 0.95 },
      visible: { opacity: 1, scale: 1, transition: { duration: 1.5, ease: "easeInOut" } },
      exit: { opacity: 0, scale: 1.05, transition: { duration: 1.5, ease: "easeInOut" } },
      
      // Advanced Transitions
      irisWipe: { clipPath: isEntering ? 'circle(0% at 50% 50%)' : 'circle(100% at 50% 50%)', transition: { duration: 1.5, ease: "easeInOut" } },
      flash: { filter: isEntering ? 'brightness(1)' : 'brightness(5)', transition: { duration: 0.5, ease: "easeOut" } },
    }

    // Apply specific transition logic
    let customVariants = {}
    if (isCinemaMode) {
      if (index === 1 && isEntering) { // Scene 1 -> Scene 2 (Iris Wipe)
        customVariants.initial = transitionVariants.irisWipe
        customVariants.animate = { clipPath: 'circle(100% at 50% 50%)', transition: { duration: 1.5, ease: "easeInOut" } }
      } else if (index === 2 && isEntering) { // Scene 2 -> Scene 3 (Flash)
        customVariants.initial = transitionVariants.flash
        customVariants.animate = { filter: 'brightness(1)', transition: { duration: 0.5, ease: "easeOut", delay: 0.5 } }
      } else {
        customVariants.initial = transitionVariants.hidden
        customVariants.animate = transitionVariants.visible
      }
    }

    return (
      <AnimatePresence>
        {(isVisible || isExiting) && (
          <motion.section
            id={id}
            key={id}
            initial={customVariants.initial || transitionVariants.hidden}
            animate={customVariants.animate || transitionVariants.visible}
            exit={transitionVariants.exit}
            className={`relative min-h-screen py-32 px-4 ${isCinemaMode ? 'fixed inset-0 w-full h-full' : ''}`}
            style={isCinemaMode ? { zIndex: isEntering ? 10 : 5 } : {}}
          >
            {children}
          </motion.section>
        )}
      </AnimatePresence>
    )
  }
  
  // --- MAIN RENDER ---
  return (
    <div ref={mainContainerRef} className={`relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white ${isCinemaMode ? 'overflow-hidden' : 'overflow-x-hidden'}`}>
      
      {/* Film Progress Bar (Only visible in Scroll Mode) */}
      {!isCinemaMode && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-600 via-yellow-400 to-blue-600 z-50 origin-left shadow-lg shadow-red-600/50"
          style={{ scaleX: scrollYProgress }}
        />
      )}

      {/* Control Buttons Container */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="fixed top-6 right-6 z-50 flex space-x-3"
      >
        {/* Mode Toggle Button */}
        <Button
          onClick={toggleMode}
          className={`bg-slate-800/80 backdrop-blur-sm p-3 rounded-full border hover:bg-slate-700 transition-all ${isCinemaMode ? 'border-yellow-400/80' : 'border-red-600/50'}`}
          title={isCinemaMode ? 'Switch to Scroll Mode' : 'Switch to Cinema Mode'}
        >
          {isCinemaMode ? <Scroll className="w-6 h-6 text-yellow-400" /> : <Play className="w-6 h-6 text-red-400" />}
        </Button>

        {/* Music Control Button */}
        <Button
          onClick={toggleMusic}
          className="bg-slate-800/80 backdrop-blur-sm p-3 rounded-full border border-red-600/50 hover:bg-slate-700 transition-all"
          title={musicMuted ? 'Unmute Music' : 'Mute Music'}
        >
          {musicMuted ? <VolumeX className="w-6 h-6 text-red-400" /> : <Volume2 className="w-6 h-6 text-red-400" />}
        </Button>
      </motion.div>

      {/* --- SCENE RENDERING --- */}
      {/* OPENING: THE CINEMATIC TITLE CARD */}
      <SceneWrapper id="title" index={0}>
        <motion.section
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
          style={!isCinemaMode ? { y: heroY, opacity: heroOpacity, scale: heroScale } : {}}
        >
          {/* Animated background with dramatic tint */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/30 via-slate-900/30 to-blue-900/30" />
          <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />
          
          <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
            {/* Main Avatar - Hero Shot */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, type: "spring", bounce: 0.4 }}
              className="mb-12"
            >
              <video
                src={heroVideo}
                alt="Mohammad Allam - The Architect"
                className="w-64 h-64 md:w-80 md:h-80 mx-auto drop-shadow-2xl object-cover rounded-full"
                autoPlay
                loop
                muted
                playsInline
              />
            </motion.div>

            {/* Cinematic Title with Lens Flare Effect */}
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
                className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-yellow-400 via-white to-red-400 bg-clip-text text-transparent drop-shadow-lg relative"
              >
                THE ARCHITECT OF CHANGE
                {/* Lens Flare Effect */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.5, duration: 0.5 }}
                  className="absolute inset-0 bg-yellow-300/50 blur-xl mix-blend-lighten"
                />
              </motion.h1>
              <motion.p
                variants={{
                  hidden: { y: 50, opacity: 0 },
                  visible: { y: 0, opacity: 1, transition: { duration: 0.8 } }
                }}
                className="text-2xl md:text-4xl text-gray-300 font-light mb-4 italic"
              >
                A Blueprint for a New Life
              </motion.p>
              <motion.p
                variants={{
                  hidden: { y: 50, opacity: 0 },
                  visible: { y: 0, opacity: 1, transition: { duration: 0.8 } }
              }}
                className="text-xl md:text-2xl text-red-400 font-semibold"
              >
                STARRING MOHAMMAD ALLAM
              </motion.p>
            </motion.div>

            {/* Scroll Indicator (Only visible in Scroll Mode) */}
            {!isCinemaMode && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="mt-16 animate-pulse"
              >
                <p className="text-sm text-gray-400 mb-2">SCROLL TO BEGIN ACT I ↓</p>
              </motion.div>
            )}
          </div>

          {/* Floating particles effect */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-red-400/30 rounded-full"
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
      </SceneWrapper>

      {/* ACT I: THE ORDINARY WORLD & THE CALL TO ADVENTURE */}
      <SceneWrapper id="act-1-cage" index={1}>
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-center mb-20 text-red-500/80"
          >
            ACT I: THE ORDINARY WORLD
          </motion.h2>

          {/* Scene 2: The Cage (Black & White, Film Jitter, Claustrophobic Zoom) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center gap-12 mb-32"
          >
            <motion.div
              className="w-full md:w-1/2 h-96 relative p-4 bg-black shadow-2xl rounded-lg overflow-hidden"
              // Film Jitter Effect
              animate={{ x: [0, 0.5, -0.5, 0], y: [0, -0.5, 0.5, 0] }}
              transition={{ repeat: Infinity, duration: 0.1, ease: "linear" }}
            >
              <motion.img
                src={avatarBgGardenCasual}
                alt="The Ordinary World"
                className="w-full h-full object-cover filter grayscale contrast-150"
                // Claustrophobic Zoom
                initial={{ scale: 1 }}
                whileInView={{ scale: 1.1 }}
                transition={{ duration: 10, ease: "linear" }}
              />
              {/* Heavy Vignette */}
              <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,1)] pointer-events-none" />
            </motion.div>
            <div className="w-full md:w-1/2">
              <h3 className="text-4xl font-bold mb-4 text-red-400">The Cage</h3>
              <p className="text-xl text-gray-300 leading-relaxed mb-4">
                From 2004 to 2015, I was committed to a life of dedication: Veterinarian, Pharma, Pharmacy Owner. A decade spent in a blueprint that was no longer mine.
              </p>
              <p className="text-lg text-gray-400 italic">
                <span className="italic text-gray-400">*Struggle: The slow, agonizing realization of a life unfulfilled.*</span>
              </p>
            </div>
          </motion.div>
        </div>
      </SceneWrapper>

      {/* Scene 3: The Breaking Point (Color Flash, Paper Tear) */}
      <SceneWrapper id="act-1-pivot" index={2}>
        <div className="absolute inset-0 overflow-hidden">
          <video
            src={tornUpVideo}
            className="w-full h-full object-cover opacity-20"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mt-20"
          >
            <motion.img
              src={avatarPensive}
              alt="The Doubt"
              className="w-48 h-48 mx-auto mb-6 drop-shadow-2xl"
              // Color Bleed/Flash Effect
              initial={{ filter: 'grayscale(100%)' }}
              whileInView={{ filter: 'grayscale(0%)' }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            <h3 className="text-4xl font-bold text-yellow-400 mb-6">The Breaking Point</h3>
            <p className="text-2xl text-gray-300 leading-relaxed mb-6">
              In late 2015, the decision was made. The comfort was gone. The blueprint was <span className="font-bold text-red-500">torn up</span>.
            </p>
            <p className="text-xl text-red-400 font-bold">
              The Call to Adventure: A new life must be built.
            </p>
          </motion.div>
        </div>
      </SceneWrapper>

      {/* ACT II: CONFRONTATION, TRIALS, AND TRIUMPH */}
      <SceneWrapper id="act-2-launchpad" index={3}>
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-center mb-20 text-yellow-400/80"
          >
            ACT II: CONFRONTATION & TRIUMPH
          </motion.h2>

          {/* Scene 5: The Launchpad (Spotlight, Eureka Jump) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-24 relative p-12 bg-slate-800/50 rounded-xl"
          >
            <motion.div
              className="absolute inset-0 bg-yellow-500/20 rounded-xl"
              initial={{ clipPath: 'circle(0% at 50% 50%)' }}
              whileInView={{ clipPath: 'circle(75% at 50% 50%)' }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
            <div className="relative z-10">
              <motion.img
                src={avatarCoderEureka}
                alt="The Launchpad"
                className="w-40 h-40 mx-auto mb-6 drop-shadow-2xl"
                // Eureka Jump
                whileInView={{ y: [0, -20, 0] }}
                transition={{ duration: 0.5, times: [0, 0.5, 1], ease: "easeOut", delay: 2 }}
              />
              <h3 className="text-4xl font-bold text-yellow-300 mb-4">The Launchpad</h3>
              <p className="text-xl text-gray-300 leading-relaxed mb-4">
                <span className="font-bold">2018:</span> Chosen for the <span className="font-bold text-yellow-300">Google Africa Developer Scholarship (GADS)</span>. Six months. Eight projects. The moment the true path was revealed.
              </p>
              <p className="text-lg text-yellow-500 font-bold">
                <span className="italic text-gray-400">*Success: The foundation is set. The ascent begins.*</span>
              </p>
            </div>
          </motion.div>
        </div>
      </SceneWrapper>

      {/* Scene 6: The Training Montage (Hustle Montage) */}
      <SceneWrapper id="act-2-trials" index={4}>
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-300">The Trials: The Relentless Pursuit of Skill</h3>
          <div className="grid md:grid-cols-3 gap-8 mb-24">
            {/* Card 1: Tester - Eureka Jump/Flash */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8, type: "spring" }}
              viewport={{ once: true }}
              className="bg-slate-800/70 p-8 rounded-2xl border border-blue-500/40 relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-blue-500/50"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: [0, 1, 0] }} // Triumphant Flash
                transition={{ duration: 0.5, delay: 1.5 }}
              />
              <img src={avatarCoderEureka} alt="Software Tester" className="w-32 h-32 mx-auto mb-6 drop-shadow-xl relative z-10" />
              <h4 className="text-2xl font-bold text-blue-400 mb-3">Software Tester (uTest)</h4>
              <p className="text-lg text-gray-400">QA & Debugging. Finding the flaws to build stronger systems.</p>
            </motion.div>

            {/* Card 2: Investigator - Matrix Code Rain */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
              viewport={{ once: true }}
              className="bg-slate-800/70 p-8 rounded-2xl border border-green-500/40 relative overflow-hidden"
            >
              <motion.div className="relative w-32 h-32 mx-auto mb-6 drop-shadow-xl">
                <img src={avatarResearcher} alt="Web Search Expert" className="w-full h-full" />
                {/* Matrix Code Rain Effect */}
                <motion.div
                  className="absolute inset-0 bg-green-400/50"
                  initial={{ clipPath: 'inset(100% 0 0 0)' }}
                  whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
                  transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
                />
              </motion.div>
              <h4 className="text-2xl font-bold text-green-400 mb-3">Web Search Expert (Alyce)</h4>
              <p className="text-lg text-gray-400">Deep Research. Sifting through the noise to find the signal.</p>
            </motion.div>

            {/* Card 3: Evaluator - Glitch Effect */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
              viewport={{ once: true }}
              className="bg-slate-800/70 p-8 rounded-2xl border border-purple-500/40 relative overflow-hidden"
            >
              <motion.div
                className="w-32 h-32 mx-auto mb-6 drop-shadow-xl relative overflow-hidden"
                // Glitch Effect
                animate={{ x: [0, 2, -2, 0], y: [0, -2, 2, 0] }}
                transition={{ repeat: 5, duration: 0.05, ease: "linear", delay: 1 }}
              >
                <img src={avatarBgBlueSmile} alt="Social Media Evaluator" className="w-full h-full object-cover" />
              </motion.div>
              <h4 className="text-2xl font-bold text-purple-400 mb-3">AI Trainer (Remotasks)</h4>
              <p className="text-lg text-gray-400">Training the future. Guiding the machine to see the world.</p>
            </motion.div>
          </div>
        </div>
      </SceneWrapper>

      {/* Scene 7: The Creation (Split Screen, Dual Rotation) */}
      <SceneWrapper id="act-2-creation" index={5}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-4xl font-bold text-red-400 mb-8">The Creation: I Didn't Wait to Build.</h3>
            <div className="flex justify-center gap-8">
              {/* Entrepreneur Side */}
              <motion.div
                className="w-1/2 p-6 bg-slate-700/50 rounded-xl"
                whileInView={{ rotateY: 0 }}
                initial={{ rotateY: -90 }}
                transition={{ duration: 1.5 }}
              >
                <motion.img
                  src={avatarEntrepreneur}
                  alt="E-commerce Founder"
                  className="w-40 h-40 mx-auto mb-4"
                  whileInView={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                <h4 className="text-2xl font-bold text-pink-400">E-COMMERCE PLATFORM</h4>
                <p className="text-lg text-gray-300">Founded and developed for Egyptian and Saudi markets.</p>
              </motion.div>
              {/* Game Dev Side */}
              <motion.div
                className="w-1/2 p-6 bg-slate-700/50 rounded-xl"
                whileInView={{ rotateY: 0 }}
                initial={{ rotateY: 90 }}
                transition={{ duration: 1.5 }}
              >
                <motion.img
                  src={avatarGameDev}
                  alt="Game Developer"
                  className="w-40 h-40 mx-auto mb-4"
                  whileInView={{ rotate: [0, -360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                <h4 className="text-2xl font-bold text-cyan-400">CREATIVE TECH</h4>
                <p className="text-lg text-gray-300">Android Games, Apps, and the **Egyphs** T-Shirt Brand.</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </SceneWrapper>

      {/* ACT III: THE RETURN & THE MASTERY */}
      <SceneWrapper id="act-3-return" index={6}>
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-center mb-20 text-cyan-400/80"
          >
            ACT III: THE RETURN & THE MASTERY
          </motion.h2>

          {/* Scene 8: The Return (Spotlight Entrance) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="text-center mb-24 relative p-12 bg-slate-800/50 rounded-xl"
          >
            <motion.div
              className="absolute inset-0 bg-cyan-500/20 rounded-xl"
              initial={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
              whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
            <div className="relative z-10">
              <motion.img
                src={avatarInstructor}
                alt="The Guide"
                className="w-40 h-40 mx-auto mb-6 drop-shadow-2xl"
                // Spotlight Entrance (Clip-Path is complex, using simple scale/opacity for dramatic effect)
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
              />
              <h3 className="text-4xl font-bold text-cyan-300 mb-4">The Voice: The Master Returns</h3>
              <p className="text-xl text-gray-300 leading-relaxed mb-4">
                The journey came full circle: Session Leader, Mentor, Instructor (Udacity, ITI). The passion to empower others.
              </p>
              <p className="text-lg text-cyan-500 font-bold">
                <span className="italic text-gray-400">*The Return: Guiding the next generation of architects.*</span>
              </p>
            </div>
          </motion.div>
        </div>
      </SceneWrapper>

      {/* Scene 9: The Mastery (Pulsing Focus) */}
      <SceneWrapper id="act-3-mastery" index={7}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-4xl font-bold text-yellow-400 mb-6">The Mastery: Ultimate Influence</h3>
            <div className="relative w-96 h-96 mx-auto mb-10">
              <motion.img
                src={photoReal}
                alt="The Mastery"
                className="w-full h-full object-cover rounded-full filter grayscale-0"
              />
              {/* Pulsing Focus Effect */}
              <motion.div
                className="absolute inset-0 rounded-full shadow-2xl"
                animate={{ boxShadow: ["0 0 0 0 rgba(255, 255, 0, 0.4)", "0 0 20px 10px rgba(255, 255, 0, 0.8)", "0 0 0 0 rgba(255, 255, 0, 0.4)"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <p className="text-xl text-gray-300 leading-relaxed mb-4">
              Project Reviewer, Interview Lead. Guiding the next generation of architects. The ultimate influence.
            </p>
          </motion.div>
        </div>
      </SceneWrapper>

      {/* Scene 10: The Architect (Ken Burns Effect, Final Climax) */}
      <SceneWrapper id="act-3-architect" index={8}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 2 }}
            viewport={{ once: true }}
            className="relative h-screen flex items-center justify-center overflow-hidden"
          >
            <motion.img
              src={avatarBgProfessional}
              alt="The Architect"
              className="absolute inset-0 w-full h-full object-cover"
              // Ken Burns Effect
              initial={{ scale: 1 }}
              whileInView={{ scale: 1.1 }}
              transition={{ duration: 15, ease: "linear" }}
            />
            {/* Dark Cinematic Overlay */}
            <div className="absolute inset-0 bg-black/70" />

            <div className="relative z-10 text-center">
              <h3 className="text-6xl md:text-8xl font-black text-white mb-6 drop-shadow-xl">THE ARCHITECT</h3>
              <p className="text-3xl md:text-5xl font-light text-yellow-400 italic mb-8">
                Today, I mentor, teach, speak, and build with <span className="font-bold">React and AI</span>.
              </p>
              <p className="text-xl text-red-400 font-bold">
                The Blueprint is Complete. The Foundation is Set.
              </p>
            </div>
          </motion.div>
        </div>
      </SceneWrapper>

      {/* FINAL SCENE: THE JOURNEY CONTINUES */}
      <SceneWrapper id="final-scene" index={9}>
        <section className="relative min-h-screen flex flex-col items-center justify-center bg-slate-950 px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-5xl font-black text-white mb-12">THE JOURNEY CONTINUES...</h2>
            
            <motion.img
              src={avatarBgGardenBike}
              alt="The Final Scene"
              className="w-64 h-64 md:w-96 md:h-96 mx-auto mb-10 drop-shadow-2xl"
              initial={{ scale: 0.8, rotate: -5 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
            />

            <p className="text-3xl font-light text-gray-300 mb-8">
              Now, let's build your next digital masterpiece.
            </p>

            <div className="flex justify-center gap-6">
              <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-6 py-3">
                <a href="https://www.linkedin.com/in/mohammad-allam" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2 h-5 w-5" /> Connect on LinkedIn
                </a>
              </Button>
              <Button asChild className="bg-red-600 hover:bg-red-700 text-white text-lg px-6 py-3">
                <a href="mailto:your.email@example.com">
                  <Mail className="mr-2 h-5 w-5" /> Send an Email
                </a>
              </Button>
            </div>
          </motion.div>
        </section>
      </SceneWrapper>

      {/* FOOTER */}
      <footer className="py-4 text-center text-sm text-gray-600 bg-slate-950 border-t border-slate-800">
        <p>Mohammad Allam Portfolio - Built with React & Framer Motion</p>
      </footer>
    </div>
  )
}

export default App

