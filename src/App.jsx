import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button.jsx'
import { ExternalLink, Linkedin, Github, Mail, Play } from 'lucide-react'
import './App.css'

// Import assets
import photoReal from './assets/p.jpg'
import avatarMain from './assets/images/avatar_main_mohammad.png'
import avatarDetective from './assets/images/avatar_detective.png'
import avatarBuilder from './assets/images/avatar_builder.png'
import avatarProfessor from './assets/images/avatar_professor.png'
import avatarFuturist from './assets/images/avatar_futurist.png'
import welcomeAudio from './assets/audio/welcome_intro.wav'

function App() {
  const [audioPlayed, setAudioPlayed] = useState(false)
  const { scrollYProgress } = useScroll()

  // Play welcome audio on mount
  useEffect(() => {
    if (!audioPlayed) {
      const audio = new Audio(welcomeAudio)
      audio.play().catch(e => console.log('Audio autoplay prevented:', e))
      setAudioPlayed(true)
    }
  }, [audioPlayed])

  // Scroll-driven transforms for parallax effects
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -100])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0])

  return (
    <div className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-x-hidden">
      {/* Film Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* ACT I: THE ORIGIN STORY */}
      <motion.section
        id="act-1"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20 animate-pulse-slow" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="mb-8"
          >
            <img
              src={photoReal}
              alt="Mohammad Allam"
              className="w-48 h-48 md:w-64 md:h-64 rounded-full mx-auto object-cover border-4 border-blue-500 shadow-2xl shadow-blue-500/50"
            />
          </motion.div>

          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
          >
            I'm Mohammad Allam
          </motion.h1>

          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-2xl md:text-3xl text-red-400 font-semibold mb-8"
          >
            WEB DEVELOPER & ONLINE EDUCATOR
          </motion.p>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex gap-4 justify-center mb-12"
          >
            <Button
              variant="outline"
              size="lg"
              className="bg-transparent border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white transition-all"
              asChild
            >
              <a href="https://www.linkedin.com/in/uodeeb/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-5 w-5" />
                LinkedIn
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-transparent border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white transition-all"
              asChild
            >
              <a href="https://github.com/uodeeb" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-5 w-5" />
                GitHub
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="animate-bounce"
          >
            <p className="text-sm text-gray-400 mb-2">DISCOVER ↓</p>
          </motion.div>
        </div>

        {/* Floating avatar */}
        <motion.img
          src={avatarMain}
          alt="Mohammad Avatar"
          className="absolute bottom-10 right-10 w-32 h-32 md:w-48 md:h-48"
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        />
      </motion.section>

      {/* Scene 2: The Hustle */}
      <section id="scene-2" className="relative min-h-screen py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex items-center gap-8 mb-12"
          >
            <img src={avatarDetective} alt="Detective Avatar" className="w-32 h-32 md:w-48 md:h-48" />
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">The Hustle: Mastering the Digital Ecosystem</h2>
              <p className="text-xl text-gray-300">The Side Quests That Built the Foundation</p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Software Tester", company: "uTest", years: "5+ years", skill: "QA & Debugging" },
              { title: "Social Media Evaluator", company: "Appen", years: "4+ years", skill: "Content Analysis" },
              { title: "Online Footprints Investigator", company: "Alyce", years: "1+ year", skill: "Deep Research" }
            ].map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
                className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-lg border border-blue-500/30"
              >
                <h3 className="text-2xl font-bold text-blue-400 mb-2">{job.title}</h3>
                <p className="text-gray-400 mb-1">{job.company}</p>
                <p className="text-sm text-gray-500 mb-3">{job.years}</p>
                <p className="text-purple-400 font-semibold">→ {job.skill}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT II: THE DUAL MISSION */}
      {/* Scene 3: The Code Whisperer */}
      <section id="scene-3" className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex items-center gap-8 mb-12"
          >
            <img src={avatarBuilder} alt="Builder Avatar" className="w-32 h-32 md:w-48 md:h-48" />
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">The Code Whisperer: From Pixels to Profit</h2>
              <p className="text-xl text-gray-300">Building Real-World Solutions</p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 p-8 rounded-xl border border-blue-500/50"
            >
              <h3 className="text-3xl font-bold text-blue-400 mb-4">Offerlna E-Commerce</h3>
              <p className="text-gray-300 mb-4">Founded and developed e-commerce platforms serving Egypt and Saudi Arabia markets, leveraging modern web technologies (React, Node.js) to create scalable, user-friendly shopping experiences.</p>
              <Button variant="outline" className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white" asChild>
                <a href="https://www.offerlna.com/" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Visit Store
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-8 rounded-xl border border-purple-500/50"
            >
              <h3 className="text-3xl font-bold text-purple-400 mb-4">Egyphs Entertainment</h3>
              <p className="text-gray-300 mb-4">Created and published multiple educational and entertainment games on Google Play, including "Better English: Language Quiz" and "Movie Challenge Quiz."</p>
              <Button variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white" asChild>
                <a href="https://play.google.com/store/apps/dev?id=5477578670606209861&hl=en" target="_blank" rel="noopener noreferrer">
                  <Play className="mr-2 h-4 w-4" />
                  View Games
                </a>
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-gray-400 mb-4">Featured Project:</p>
            <a
              href="https://uodeeb.github.io/Egyptourism-app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl font-bold text-pink-400 hover:text-pink-300 transition-colors"
            >
              Egyptourism App →
            </a>
          </motion.div>
        </div>
      </section>

      {/* Scene 4: The Learner Champion */}
      <section id="scene-4" className="relative min-h-screen py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, rotate: -10 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex items-center gap-8 mb-12"
          >
            <img src={avatarProfessor} alt="Professor Avatar" className="w-32 h-32 md:w-48 md:h-48" />
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">The Learner Champion: Transforming Lives Through Tech</h2>
              <p className="text-xl text-gray-300">Empowering the Next Generation</p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-green-500/50"
            >
              <h3 className="text-3xl font-bold text-green-400 mb-4">Information Technology Institute (ITI)</h3>
              <p className="text-gray-300 mb-4">Instructor since July 2020</p>
              <ul className="space-y-2 text-gray-300">
                <li>✓ 97% graduation rate</li>
                <li>✓ 4.8/5 student satisfaction score</li>
                <li>✓ Comprehensive web development curricula</li>
                <li>✓ Project-based learning approach</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-yellow-500/50"
            >
              <h3 className="text-3xl font-bold text-yellow-400 mb-4">Udacity</h3>
              <p className="text-gray-300 mb-4">Mentor & Project Reviewer since March 2019</p>
              <ul className="space-y-2 text-gray-300">
                <li>✓ Mentored 500+ students</li>
                <li>✓ 95% mentor quality score</li>
                <li>✓ Frontend Nanodegree program</li>
                <li>✓ Personalized feedback & guidance</li>
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-12 text-center bg-gradient-to-r from-blue-900/30 to-purple-900/30 p-8 rounded-xl border border-blue-500/50"
          >
            <h3 className="text-3xl font-bold text-blue-400 mb-4">Ready to Learn 1-on-1?</h3>
            <p className="text-gray-300 mb-6">Book a personalized web development session with me on Preply</p>
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
              <a href="https://preply.in/MOHAMMAD6EN27851427" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-5 w-5" />
                Book Session on Preply
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ACT III: THE NEXT FRONTIER */}
      {/* Scene 5: The AI Trainer */}
      <section id="scene-5" className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-slate-950 to-blue-950">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex items-center gap-8 mb-12"
          >
            <img src={avatarFuturist} alt="Futurist Avatar" className="w-32 h-32 md:w-48 md:h-48" />
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">The Future Script: Training the Next Generation of AI</h2>
              <p className="text-xl text-gray-300">Bridging Human Language & Machine Intelligence</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 p-12 rounded-xl border border-cyan-500/50 text-center"
          >
            <h3 className="text-3xl font-bold text-cyan-400 mb-6">AI Trainer at Remotasks</h3>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Creating culturally-nuanced prompts and responses in Arabic to train AI models, enabling human-like communication that understands the subtleties of Arabic language, colloquialisms, humor, and cultural references.
            </p>
            <div className="inline-block bg-cyan-500/20 px-6 py-3 rounded-full border border-cyan-500/50">
              <p className="text-cyan-400 font-semibold">Front-End Development + AI/Linguistics = Unique Value</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scene 6: The Finale */}
      <section id="scene-6" className="relative min-h-screen py-20 px-4 flex items-center justify-center">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={avatarMain}
              alt="Mohammad Allam"
              className="w-48 h-48 md:w-64 md:h-64 mx-auto mb-8"
            />
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Ready to Write Your Own Code?
            </h2>
            <p className="text-2xl text-gray-300 mb-12">Let's Connect and Build Something Amazing Together</p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                <a href="https://www.linkedin.com/in/uodeeb/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2 h-5 w-5" />
                  Connect on LinkedIn
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white" asChild>
                <a href="mailto:uodeeb@gmail.com">
                  <Mail className="mr-2 h-5 w-5" />
                  Email Me
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-white" asChild>
                <a href="https://github.com/uodeeb" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-5 w-5" />
                  View GitHub
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 border-t border-gray-800">
        <p>© 2025 Mohammad Allam. Built with React, Tailwind CSS, and Framer Motion.</p>
        <p className="text-sm mt-2">Crafted by Aegis AI Agent System</p>
      </footer>
    </div>
  )
}

export default App

