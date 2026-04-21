"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import Image from "next/image"
import { ExternalLink, MapPin, Clock, Mountain, ArrowRight } from "lucide-react"


// Gallery images with proper URLs
const galleryImages = [
  {
    id: 1,
    title: "Misty Trail",
    description: "Golden morning fog through the forest",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/89c593a8-36e1-4c3f-a872-7057f2896d7a.jpeg",
  },
  {
    id: 2,
    title: "Forest Canopy",
    description: "Golden autumn light through the trees",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6d1f95b4-c885-46c8-9c2a-4789def81ec2.jpeg",
  },
  {
    id: 3,
    title: "Forest Floor",
    description: "Roots and fallen leaves on the trail",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/e1aeae53-153d-4b78-9529-4b8ca4807b22.jpeg",
  },
  {
    id: 4,
    title: "Misty Woods",
    description: "Ethereal blue morning in the forest",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/f8b698eb-de43-474a-92df-bfc0f546059f.jpeg",
  },
  {
    id: 5,
    title: "Granite Outcrop",
    description: "Ancient boulders at golden hour",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/eaca28f6-565a-4375-a10b-5e77d1042771.jpeg",
  },
  {
    id: 6,
    title: "Indian Seats",
    description: "The legendary summit formation",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/03cfdedf-b0e5-4ab5-9624-ae8a6a20e037.jpeg",
  },
  {
    id: 7,
    title: "Ridge View",
    description: "Panoramic sunset over the mountains",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/629ad6f4-fc01-4fed-93e5-d62844f4eb4c.jpeg",
  },
]

// Story sections data
const stories = [
  {
    id: "01",
    title: "Ancient Stone",
    content:
      "The granite outcrops of Sawnee Mountain formed over 300 million years ago. These weathered formations stand as silent witnesses to epochs of geological change, their surfaces smoothed by countless seasons of wind and rain.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/eaca28f6-565a-4375-a10b-5e77d1042771.jpeg",
  },
  {
    id: "02",
    title: "Cherokee Heritage",
    content:
      "Named after the Cherokee word \"Sawnutee,\" meaning \"the place where the drums sound,\" this summit served as a sacred gathering site. The Indian Seats — natural rock formations — were used for centuries by indigenous peoples as lookout points across the Piedmont.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/03cfdedf-b0e5-4ab5-9624-ae8a6a20e037.jpeg",
  },
  {
    id: "03",
    title: "The Ridgeline",
    content:
      "At 1,962 feet, the summit offers unobstructed views of the Blue Ridge Mountains to the north and the Atlanta skyline to the south. On clear days, visibility extends beyond 40 miles, revealing the layered silhouettes of distant peaks.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/629ad6f4-fc01-4fed-93e5-d62844f4eb4c.jpeg",
  },
]

// Info strip data
const infoData = [
  { label: "Elevation", value: "1,962 ft" },
  { label: "Location", value: "Cumming, GA" },
  { label: "Trail", value: "2.4 mi" },
  { label: "Type", value: "Out & Back" },
]

function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1])
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, 100])

  return (
    <section ref={containerRef} className="relative h-[200vh] bg-[#0b1410]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Video Background */}
        <motion.div style={{ scale }} className="absolute inset-0 w-full h-full">
          <div className="absolute inset-0 bg-[#0b1410] overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute w-full h-full object-cover"
              src="/drone_sawnee_mtn_vid.mp4"
            />
          </div>
          {/* Subtle gradient at bottom only for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0b1410] pointer-events-none" />
        </motion.div>

        {/* Hero Text */}
        <motion.div
          style={{ opacity, y: textY }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
            className="font-mono text-xs md:text-sm tracking-[0.3em] text-[#c8a96e] mb-4 uppercase"
          >
            34.3127° N, 84.1488° W
          </motion.p>
          <motion.h1
            className="font-serif text-5xl md:text-7xl lg:text-[120px] font-light text-[#e8e4dc] tracking-tight leading-[0.95] overflow-hidden"
          >
            <motion.span
              initial={{ opacity: 0, y: 100, rotateX: -40 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.7, duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="inline-block"
            >
              Where Georgia
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 100, rotateX: -40 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.9, duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="inline-block"
            >
              Meets the Sky
            </motion.span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 1.1, duration: 1, ease: "easeOut" }}
            className="mt-6 font-sans text-base md:text-lg text-[#8a8275] max-w-md"
          >
            Sawnee Mountain — Indian Seats
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="mt-12 flex flex-col items-center"
          >
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="text-xs text-[#8a8275] tracking-widest uppercase mb-2"
            >
              Scroll to Ascend
            </motion.span>
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1, y: [0, -8, 0] }}
              transition={{ 
                scaleY: { delay: 1.8, duration: 0.6, ease: "easeOut" },
                y: { delay: 2.4, repeat: Infinity, duration: 1.5 }
              }}
              className="w-px h-8 bg-gradient-to-t from-[#c8a96e] to-transparent origin-bottom"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function InfoStrip() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="bg-[#0b1410] py-8 md:py-12 border-y border-[#2a3830]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {infoData.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center"
            >
              <p className="font-mono text-xs tracking-widest text-[#8a8275] uppercase mb-1">
                {item.label}
              </p>
              <p className="font-serif text-xl md:text-2xl text-[#e8e4dc]">{item.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function StorySection() {
  return (
    <section className="bg-[#0b1410] py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {stories.map((story, index) => (
          <StoryCard key={story.id} story={story} index={index} />
        ))}
      </div>
    </section>
  )
}

function StoryCard({ story, index }: { story: typeof stories[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-8 md:gap-16 mb-24 md:mb-40 last:mb-0`}
    >
      {/* Image */}
      <div className="w-full md:w-1/2 relative aspect-[4/3] overflow-hidden rounded-lg">
        <Image
          src={story.image}
          alt={story.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1410]/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="w-full md:w-1/2 flex flex-col justify-center">
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
          className="font-mono text-xs tracking-widest text-[#c8a96e] mb-3"
        >
          {story.id}
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          className="font-serif text-3xl md:text-4xl text-[#e8e4dc] mb-6"
        >
          {story.title}
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
          className="font-sans text-base md:text-lg text-[#8a8275] leading-relaxed"
        >
          {story.content}
        </motion.p>
      </div>
    </motion.div>
  )
}

// Interactive Forest Element
function ForestInteractive() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: (e.clientX - rect.left - rect.width / 2) / 25,
      y: (e.clientY - rect.top - rect.height / 2) / 25,
    })
  }

  const [trees, setTrees] = useState<any[]>([])

  useEffect(() => {
    // Generate random trees only on the client to avoid hydration mismatch
    const generatedTrees = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      height: 40 + Math.random() * 60,
      delay: Math.random() * 0.5,
      parallax: 0.5 + Math.random() * 1.5,
    }))
    setTrees(generatedTrees)
  }, [])

  return (
    <section 
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative bg-[#0b1410] py-32 md:py-48 overflow-hidden cursor-crosshair"
    >
      {/* Fireflies */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#c8a96e]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
              x: [0, Math.random() * 40 - 20, 0],
              y: [0, Math.random() * 40 - 20, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Parallax Trees */}
      <div className="absolute inset-0 flex items-end justify-center overflow-hidden">
        {trees.map((tree) => (
          <motion.div
            key={tree.id}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { 
              opacity: 0.15 + Math.random() * 0.15, 
              y: 0,
              x: mousePosition.x * tree.parallax,
            } : {}}
            transition={{ 
              opacity: { delay: tree.delay, duration: 1 },
              y: { delay: tree.delay, duration: 1 },
              x: { duration: 0.3, ease: "easeOut" }
            }}
            className="absolute bottom-0"
            style={{ left: `${tree.x}%` }}
          >
            {/* Tree trunk */}
            <div 
              className="w-1 md:w-1.5 bg-[#2a3830] mx-auto"
              style={{ height: `${tree.height * 0.3}px` }}
            />
            {/* Tree crown */}
            <div 
              className="relative"
              style={{ 
                width: 0,
                height: 0,
                borderLeft: `${8 + tree.height * 0.15}px solid transparent`,
                borderRight: `${8 + tree.height * 0.15}px solid transparent`,
                borderBottom: `${tree.height}px solid #1a2820`,
                transform: 'rotate(180deg)',
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Quote */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ delay: 0.3, duration: 1 }}
            className="font-serif text-2xl md:text-4xl lg:text-5xl text-[#e8e4dc] italic leading-relaxed mb-8"
          >
            &ldquo;The mountains are calling, and I must go.&rdquo;
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-mono text-xs tracking-[0.3em] text-[#c8a96e] uppercase"
          >
            — John Muir
          </motion.p>
        </motion.div>
      </div>

      {/* Mist effect at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0b1410] to-transparent pointer-events-none" />
    </section>
  )
}

function GallerySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll effect
  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let animationId: number
    let scrollPosition = 0
    const scrollSpeed = 0.5

    const animate = () => {
      scrollPosition += scrollSpeed
      if (scrollPosition >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
        scrollPosition = 0
      }
      scrollContainer.scrollLeft = scrollPosition
      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    // Pause on hover
    const handleMouseEnter = () => cancelAnimationFrame(animationId)
    const handleMouseLeave = () => {
      animationId = requestAnimationFrame(animate)
    }

    scrollContainer.addEventListener('mouseenter', handleMouseEnter)
    scrollContainer.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      cancelAnimationFrame(animationId)
      scrollContainer.removeEventListener('mouseenter', handleMouseEnter)
      scrollContainer.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <section ref={ref} className="bg-[#0b1410] py-20 md:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
            className="font-mono text-xs tracking-widest text-[#c8a96e] uppercase inline-block"
          >
            Visual Journey
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="font-serif text-3xl md:text-5xl text-[#e8e4dc] mt-3"
          >
            Through the Trail
          </motion.h2>
        </motion.div>
      </div>

      {/* Auto-scrolling gallery */}
      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-4 md:gap-6 overflow-x-auto hide-scrollbar px-6"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex-shrink-0 w-[280px] md:w-[400px]"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg group">
                <Image
                  src={image.src}
                  alt={image.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 280px, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1410] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <h3 className="font-serif text-lg md:text-xl text-[#e8e4dc] mb-1">
                    {image.title}
                  </h3>
                  <p className="font-sans text-sm text-[#8a8275]">{image.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fade edges */}
        <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#0b1410] to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#0b1410] to-transparent pointer-events-none z-10" />
      </div>
    </section>
  )
}

function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="bg-[#0b1410] py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ delay: 0.1, duration: 0.9, ease: "easeOut" }}
            className="font-serif text-3xl md:text-5xl lg:text-6xl text-[#e8e4dc] mb-8 text-balance"
          >
            Plan Your Visit
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
            <div className="flex flex-col items-center p-6 rounded-lg bg-[#0f1a14] border border-[#2a3830]">
              <MapPin className="w-6 h-6 text-[#c8a96e] mb-3" />
              <p className="font-mono text-xs tracking-widest text-[#8a8275] uppercase mb-1">
                Address
              </p>
              <p className="font-sans text-sm text-[#e8e4dc] text-center">
                4075 Spot Rd
                <br />
                Cumming, GA 30040
              </p>
            </div>

            <div className="flex flex-col items-center p-6 rounded-lg bg-[#0f1a14] border border-[#2a3830]">
              <Clock className="w-6 h-6 text-[#c8a96e] mb-3" />
              <p className="font-mono text-xs tracking-widest text-[#8a8275] uppercase mb-1">
                Hours
              </p>
              <p className="font-sans text-sm text-[#e8e4dc] text-center">
                Dawn to Dusk
                <br />
                Year-round
              </p>
            </div>

            <div className="flex flex-col items-center p-6 rounded-lg bg-[#0f1a14] border border-[#2a3830]">
              <Mountain className="w-6 h-6 text-[#c8a96e] mb-3" />
              <p className="font-mono text-xs tracking-widest text-[#8a8275] uppercase mb-1">
                Difficulty
              </p>
              <p className="font-sans text-sm text-[#e8e4dc] text-center">
                Moderate
                <br />
                ~500 ft gain
              </p>
            </div>
          </div>

          <motion.a
            href="https://www.forsythco.com/Departments-Offices/Parks-Recreation/Parks/Sawnee-Mountain-Preserve"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#c8a96e] text-[#0b1410] font-mono text-sm tracking-widest uppercase rounded-sm hover:bg-[#d4b87a] transition-colors"
          >
            Sawnee Mountain Preserve
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <footer ref={ref} className="bg-[#0b1410] py-16 border-t border-[#2a3830]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-serif text-2xl md:text-3xl text-[#e8e4dc] mb-4"
        >
          Sawnee Mountain
        </motion.p>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="font-mono text-xs tracking-[0.3em] text-[#8a8275]"
        >
          34.3127° N, 84.1488° W
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          className="mt-8 pt-8 border-t border-[#2a3830]"
        >
          <p className="font-sans text-xs text-[#8a8275]">
            Forsyth County, Georgia
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default function SawneeMountainPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#0b1410] flex items-center justify-center">
        <div className="text-center">
          <p className="font-mono text-xs tracking-widest text-[#c8a96e] uppercase">
            Loading
          </p>
        </div>
      </div>
    )
  }

  return (
    <main className="bg-[#0b1410] min-h-screen">
      <HeroSection />
      <InfoStrip />
      <StorySection />
      <ForestInteractive />
      <GallerySection />
      <CTASection />
      <Footer />
    </main>
  )
}
