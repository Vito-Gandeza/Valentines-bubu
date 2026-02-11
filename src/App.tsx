import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Heart, ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'

// --- Types ---
interface Memory {
  title: string
  date: string
  text: string
  images: string[]
}

// --- Data (Re-Branded for Bubu & Dudu) ---
const memories: Memory[] = [
  {
    title: "Bubu & Dudu's First Date",
    date: "February 28, 2024",
    text: "Where it all started. Bubu cooked Tuscan chicken for Dudu, Bubu & Dudu acted silly at IKEA, had dinner, and bought treats for Chewy.",
    images: [
      "/images/01-First Date. She cooked Tuscan chicken.jpg",
      "/images/01-IKEA MOA. Trying chairs.jpg",
      "/images/01-First Date Dinner.jpg",
      "/images/01-Buying Toy for Chewy.jpg"
    ]
  },
  {
    title: "Bubu's Sleeping Moments",
    date: "March 2024",
    text: "Caught Bubu napping... Bubu looks so peaceful (and cute)!",
    images: [
      "/images/02-Sleeping Moments1.jpg",
      "/images/02-Sleeping Moments2.jpg",
      "/images/02-Sleeping Moments3.jpg",
      "/images/02-Sleeping Moments4.jpg",
      "/images/02-Sleeping Moments5.jpg"
    ]
  },
  {
    title: "Robinsons & The Cat Plushie",
    date: "March 2024",
    text: "That time Bubu & Dudu found this cat plushie Bubu loved.",
    images: ["/images/03-Robinsons Manila Plushie.jpg"]
  },
  {
    title: "Salcedo & Odd Cafe",
    date: "End of March 2024",
    text: "Bubu & Dudu's first spontaneous date in Makati. Recommended by Kuya, and the walk around Salcedo was perfect.",
    images: [
      "/images/04-Salcedo Date1.jpg",
      "/images/04-Salcedo Date2.jpg",
      "/images/04-Salcedo Date3.jpg",
      "/images/04-Salcedo Date 4.jpg"
    ]
  },
  {
    title: "BGC Date",
    date: "April 3, 2024",
    text: "Just Bubu & Dudu exploring BGC.",
    images: [
      "/images/05-BGC Date1.jpg",
      "/images/05-BGC Date2.jpg"
    ]
  },
  {
    title: "Parqal Photography",
    date: "May 5, 2024",
    text: "The venue was perfect for photos, but Bubu was the best subject.",
    images: [
      "/images/06-ParqalPhotoshootDate1.jpg",
      "/images/06-ParqalPhotoshootDate2.jpg",
      "/images/06-ParqalPhotoshootDate3.jpg",
      "/images/06-ParqalPhotoshootDate4.jpg"
    ]
  },
  {
    title: "UST España",
    date: "June 28, 2024",
    text: "Billiards and food court date!",
    images: [
      "/images/07-USTDate1.jpg",
      "/images/07-USTDate2.jpg"
    ]
  },
  {
    title: "Cleo & The Baby Carrier",
    date: "August 16, 2024",
    text: "Bubu carrying Cleo like a literal baby. Too cute.",
    images: ["/images/08-CleoBabyCarry.jpg"]
  },
  {
    title: "Animusika @ DLSU",
    date: "November 2024",
    text: "Bubu & Dudu dressed up for the event together.",
    images: [
      "/images/09-AnimusikaDate1.JPEG",
      "/images/09-AnimusikaDate2.JPEG",
      "/images/09-AnimusikaDate3.JPEG"
    ]
  },
  {
    title: "The Mind Museum",
    date: "December 11, 2024",
    text: "Exploring science and taking cool photos.",
    images: [
      "/images/10-MindMuseum1.JPEG",
      "/images/10-MindMuseum2.JPEG",
      "/images/10-MindMuseum3.JPEG",
      "/images/10-MindMuseum4.JPEG",
      "/images/10-MindMuseum5.JPEG"
    ]
  },
  {
    title: "Alabang Rock Climbing",
    date: "January 19, 2025",
    text: "Bubu & Dudu's journey there and trying something new!",
    images: [
      "/images/11-AlabangRockClimbing1.JPEG",
      "/images/11-AlabangRockClimbing2.JPEG",
      "/images/11-AlabangRockClimbing3.JPEG",
      "/images/11-AlabangRockClimbing4.JPEG",
      "/images/11-AlabangRockClimbing5.JPEG",
      "/images/11-AlabangRockClimbing6.JPEG"
    ]
  },
  {
    title: "Pre-Valentine's",
    date: "February 11, 2025",
    text: "Bubu's fresh haircut before Bubu & Dudu's big date.",
    images: ["/images/13-PreValentinesHairCut.JPEG"]
  },
  {
    title: "Rooftop Date",
    date: "February 15, 2025",
    text: "A beautiful dinner in Makati.",
    images: [
      "/images/14-ValentinesRooftopDate1.JPEG",
      "/images/14-ValentinesRooftopDate2.JPEG",
      "/images/14-ValentinesRooftopDate3.JPEG",
      "/images/14-ValentinesRooftopDate4.JPEG",
      "/images/14-ValentinesRooftopDate5.JPEG"
    ]
  },
  {
    title: "Japanese Bon Odori",
    date: "March 8, 2025",
    text: "Such a memorable event in BGC.",
    images: [
      "/images/15-BonOdori1.JPEG",
      "/images/15-BonOdori2.JPEG",
      "/images/15-BonOdori3.JPEG"
    ]
  },
  {
    title: "Dream Dog Spotting",
    date: "March 17, 2025",
    text: "At Canvas / Cartimar. Look how happy Bubu is!",
    images: [
      "/images/16-DreamPom1.JPEG",
      "/images/16-DreamPom2.JPEG",
      "/images/16-DreamPom3.JPEG"
    ]
  },
  {
    title: "Campus Cat",
    date: "March 20, 2025",
    text: "The cat chose Bubu.",
    images: [
      "/images/17-CatSit1.JPEG",
      "/images/17-CatSit2.JPEG"
    ]
  },
  {
    title: "The Big Stitch",
    date: "May 7, 2025",
    text: "Bubu wanted it, so Bubu & Dudu got it.",
    images: [
      "/images/18-StitchBig1.JPEG",
      "/images/18-StitchBig2.JPEG"
    ]
  },
  {
    title: "Dream Pom (Again!)",
    date: "May 15, 2025",
    text: "Manifesting this for Bubu & Dudu.",
    images: [
      "/images/19-DreamPomAgain1.JPEG",
      "/images/19-DreamPomAgain2.JPEG",
      "/images/19-DreamPomAgain3.JPEG"
    ]
  },
  {
    title: "Rectangle Pizza",
    date: "June 6, 2025",
    text: "Bubu really liked this one!",
    images: [
      "/images/20-PizzaRectangle1.JPEG",
      "/images/20-PizzaRectangle2.JPEG",
      "/images/20-PizzaRectangle3.JPEG"
    ]
  },
  {
    title: "Skullpanda Gift",
    date: "June 12, 2025",
    text: "The one Bubu was eyeing for so long.",
    images: [
      "/images/21-SkullpandaGift1.JPEG",
      "/images/21-SkullpandaGift2.JPEG"
    ]
  },
  {
    title: "Ocean Park",
    date: "July 4, 2025",
    text: "Under the sea date.",
    images: [
      "/images/22-OceanParkDate1.JPEG",
      "/images/22-OceanParkDate2.JPEG",
      "/images/22-OceanParkDate3.JPEG",
      "/images/22-OceanParkDate4.JPEG",
      "/images/22-OceanParkDate5.JPEG",
      "/images/22-OceanParkDate6.JPEG",
      "/images/22-OceanParkDate7.JPEG"
    ]
  },
  {
    title: "National GF Day",
    date: "August 1, 2025",
    text: "A little collage for Bubu.",
    images: ["/images/23-GFDay1.PNG"]
  },
  {
    title: "IKEA Dog Plush",
    date: "September 3, 2025",
    text: "Another plushie for the collection!",
    images: [
      "/images/24-IkeaDog1.JPEG",
      "/images/24-IkeaDog2.JPEG"
    ]
  },
  {
    title: "Chewy's Gala",
    date: "September 17, 2025",
    text: "Taking the baby out.",
    images: [
      "/images/25-ChewyGala1.jpg",
      "/images/25-ChewyGala2.jpg",
      "/images/25-ChewyGala3.jpg"
    ]
  }
];

// --- Sub Components ---

const UnlockGame = ({ onUnlock }: { onUnlock: () => void }) => {
  const [keysCollected, setKeysCollected] = useState(0)
  const [positions, setPositions] = useState<{top: string, left: string}[]>([])

  useEffect(() => {
    // Generate 5 random positions
    const newPositions = Array.from({ length: 5 }).map(() => ({
      top: `${Math.random() * 80 + 10}%`,
      left: `${Math.random() * 80 + 10}%`
    }))
    setPositions(newPositions)
  }, [])

  const handleKeyClick = (index: number) => {
    setKeysCollected(prev => {
      const newVal = prev + 1
      if (newVal === 5) {
        setTimeout(onUnlock, 500)
      }
      return newVal
    })
    
    // Remove clicked key visually
    setPositions(prev => prev.map((pos, i) => i === index ? { ...pos, display: 'none' } : pos) as any)
  }

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[200] bg-softPink flex flex-col items-center justify-center p-4 overflow-hidden"
    >
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-center mb-12"
      >
        <h1 className="font-handwriting text-5xl md:text-7xl text-deepRed mb-4 drop-shadow-sm">
          Locked!
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 font-light">
          Help <span className="font-bold text-deepRed">Dudu</span> find the keys to <span className="font-bold text-deepRed">Bubu's</span> heart!
        </p>
        <p className="mt-4 text-gray-400 text-sm tracking-widest uppercase">
          Collect all 5 hearts to enter
        </p>
        
        {/* Progress Dots */}
        <div className="flex gap-2 justify-center mt-6">
           {[...Array(5)].map((_, i) => (
             <div 
               key={i} 
               className={`w-4 h-4 rounded-full transition-all duration-300 ${i < keysCollected ? 'bg-deepRed scale-125' : 'bg-pink-200'}`}
             ></div>
           ))}
        </div>
      </motion.div>

      {/* Floating Keys (Hearts) */}
      {positions.map((pos, i) => (
         <motion.button
            key={i}
            initial={{ scale: 0 }}
            animate={{ 
              scale: 1, 
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0]
            }}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}
            transition={{ 
              scale: { duration: 0.5 },
              y: { repeat: Infinity, duration: 2 + Math.random(), delay: Math.random() },
              rotate: { repeat: Infinity, duration: 3 + Math.random() }
            }}
            onClick={() => handleKeyClick(i)}
            style={{ 
              position: 'absolute', 
              top: pos.top, 
              left: pos.left,
              display: (pos as any).display 
            }}
            className="text-deepRed drop-shadow-lg cursor-pointer p-4"
         >
            <Heart size={48} fill="#c9184a" />
         </motion.button>
      ))}
    </motion.div>
  )
}

const FloatingParticles = () => {
  const [particles, setParticles] = useState<Array<{ id: number, x: number, duration: number, delay: number }>>([])

  useEffect(() => {
    const newParticles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      duration: 15 + Math.random() * 20,
      delay: Math.random() * -20
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: "110vh", opacity: 0 }}
          animate={{ y: "-10vh", opacity: [0, 0.4, 0] }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear"
          }}
          className="absolute"
          style={{ left: `${p.x}%` }}
        >
          <Heart className="text-pink-200 fill-pink-200 w-8 h-8 md:w-12 md:h-12" />
        </motion.div>
      ))}
    </div>
  )
}

const Lightbox = ({ 
    images, 
    initialIndex, 
    onClose 
}: { 
    images: string[], 
    initialIndex: number, 
    onClose: () => void 
}) => {
    const [currentIndex, setCurrentIndex] = useState(initialIndex)

    const nextImage = useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation()
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
    }, [images.length])

    const prevImage = useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation()
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
    }, [images.length])

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
            if (e.key === 'ArrowRight') nextImage()
            if (e.key === 'ArrowLeft') prevImage()
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [nextImage, prevImage, onClose])

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
        >
            <button 
                onClick={onClose} 
                className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors p-2 z-[110]"
            >
                <X size={40} />
            </button>

            <div 
                className="relative w-full h-full max-w-7xl max-h-screen flex items-center justify-center"
                onClick={(e) => e.stopPropagation()} 
            >
                 <AnimatePresence mode='wait'>
                    <motion.img 
                        key={currentIndex}
                        src={images[currentIndex]}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="max-h-[90vh] max-w-full object-contain rounded-lg shadow-2xl"
                        alt="Memory"
                    />
                </AnimatePresence>

                {images.length > 1 && (
                    <>
                        <button 
                            onClick={prevImage}
                            className="absolute left-2 md:left-10 text-white/50 hover:text-white transition-all hover:scale-110 bg-black/20 p-3 rounded-full backdrop-blur-md"
                        >
                            <ChevronLeft size={48} />
                        </button>
                        <button 
                            onClick={nextImage}
                            className="absolute right-2 md:right-10 text-white/50 hover:text-white transition-all hover:scale-110 bg-black/20 p-3 rounded-full backdrop-blur-md"
                        >
                            <ChevronRight size={48} />
                        </button>
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 font-light tracking-widest bg-black/30 px-4 py-1 rounded-full backdrop-blur-sm">
                            {currentIndex + 1} / {images.length}
                        </div>
                    </>
                )}
            </div>
        </motion.div>
    )
}

const ImageSlider = ({ 
    images, 
    rotate, 
    onImageClick 
}: { 
    images: string[], 
    rotate: number, 
    onImageClick: (index: number) => void 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation()
    const isFirstSlide = currentIndex === 0
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1
    setCurrentIndex(newIndex)
  }

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation()
    const isLastSlide = currentIndex === images.length - 1
    const newIndex = isLastSlide ? 0 : currentIndex + 1
    setCurrentIndex(newIndex)
  }

  if (images.length === 0) return null

  return (
    <motion.div 
      className='relative w-full max-w-sm mx-auto'
      style={{ rotate: rotate }}
      whileHover={{ scale: 1.02, rotate: 0, transition: { duration: 0.3 } }}
    >
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-8 bg-white/40 backdrop-blur-sm z-20 transform -rotate-2 shadow-sm border-l border-r border-white/60"></div>

      <div className='relative aspect-[3/4] w-full group shadow-2xl bg-white p-3 rounded-lg'>
        <div 
          onClick={() => onImageClick(currentIndex)}
          className='w-full h-full relative overflow-hidden rounded-sm cursor-zoom-in group/image'
        >
             <img 
                src={images[currentIndex]} 
                alt="Memory Slide"
                className="w-full h-full object-cover transition-transform duration-700 group-hover/image:scale-105"
             />
             <div className="absolute inset-0 bg-black/0 group-hover/image:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover/image:opacity-100">
                <ZoomIn className="text-white drop-shadow-lg w-10 h-10" />
             </div>
        </div>
        
        {images.length > 1 && (
          <>
            <div className='absolute top-[50%] -translate-x-0 translate-y-[-50%] left-4 z-30'>
                <button onClick={prevSlide} className="text-2xl rounded-full p-2 bg-black/20 text-white hover:bg-black/40 transition-all opacity-0 group-hover:opacity-100">
                    <ChevronLeft size={20} />
                </button>
            </div>
            <div className='absolute top-[50%] -translate-x-0 translate-y-[-50%] right-4 z-30'>
                <button onClick={nextSlide} className="text-2xl rounded-full p-2 bg-black/20 text-white hover:bg-black/40 transition-all opacity-0 group-hover:opacity-100">
                    <ChevronRight size={20} />
                </button>
            </div>
            
            <div className='flex absolute bottom-6 left-0 right-0 justify-center py-2 gap-2 z-30'>
              {images.map((_, slideIndex) => (
                <div
                  key={slideIndex}
                  onClick={(e) => { e.stopPropagation(); setCurrentIndex(slideIndex); }}
                  className={`cursor-pointer w-2 h-2 rounded-full transition-all shadow-sm ${
                    currentIndex === slideIndex ? 'bg-white scale-125' : 'bg-white/50'
                  }`}
                ></div>
              ))}
            </div>
          </>
        )}
      </div>
    </motion.div>
  )
}

const MemoryCard = ({ 
    memory, 
    index, 
    onOpenLightbox 
}: { 
    memory: Memory; 
    index: number; 
    onOpenLightbox: (imgIndex: number) => void 
}) => {
  const isEven = index % 2 === 0
  const rotation = (index % 5 - 2) * 1.5 

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-16 mb-24 md:mb-32 relative`}
    >
      <div className="flex-1 text-center md:text-left relative z-10">
        <div className="relative">
            <span className="absolute -top-12 -left-4 md:-left-8 text-8xl md:text-9xl font-bold text-deepRed opacity-[0.03] select-none whitespace-nowrap font-serif pointer-events-none">
              {memory.date.split(',')[0]}
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-deepRed mb-2 relative">{memory.title}</h3>
            <span className="inline-block px-3 py-1 bg-pink-100 text-deepRed rounded-full text-sm font-medium mb-4">{memory.date}</span>
        </div>
        <p className="text-lg text-gray-700 font-light leading-relaxed relative bg-white/60 p-4 rounded-xl backdrop-blur-sm shadow-sm border border-pink-50">
          {memory.text}
        </p>
      </div>
      
      <div className="flex-1 w-full relative z-10">
         <ImageSlider 
            images={memory.images} 
            rotate={rotation} 
            onImageClick={onOpenLightbox} 
        />
      </div>
    </motion.div>
  )
}

// --- Main App Component ---

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [yesPressed, setYesPressed] = useState(false)
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 })
  const [lightboxState, setLightboxState] = useState<{ memoryIndex: number; imageIndex: number } | null>(null)
  
  const noBtnRef = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8])

  const handleUnlock = () => {
    setIsUnlocked(true)
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#ff0000', '#ffa500', '#ffff00', '#008000', '#0000ff', '#4b0082', '#ee82ee']
    })
  }

  const handleYesClick = () => {
    setYesPressed(true)
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ffa500', '#ffff00', '#008000', '#0000ff', '#4b0082', '#ee82ee']
    })
  }

  const handleNoHover = () => {
    const x = Math.random() * 200 - 100 
    const y = Math.random() * 200 - 100
    setNoPosition({ x, y })
  }

  return (
    <div className={`min-h-screen font-sans text-gray-800 bg-softPink relative ${!isUnlocked ? 'overflow-hidden h-screen' : 'overflow-x-hidden'}`}>
      
      <AnimatePresence>
        {!isUnlocked && <UnlockGame onUnlock={handleUnlock} />}
      </AnimatePresence>

      <FloatingParticles />
      
      <AnimatePresence>
        {lightboxState && (
            <Lightbox 
                images={memories[lightboxState.memoryIndex].images}
                initialIndex={lightboxState.imageIndex}
                onClose={() => setLightboxState(null)}
            />
        )}
      </AnimatePresence>

      {/* Hero / Header */}
      <motion.header 
        style={{ opacity, scale }}
        className="h-screen flex flex-col justify-center items-center text-center sticky top-0 z-0"
      >
        <Heart className="w-24 h-24 text-deepRed mb-6 fill-deepRed animate-pulse filter drop-shadow-lg" />
        <h1 className="font-handwriting text-6xl md:text-8xl text-deepRed mb-4 drop-shadow-sm px-4">
          Bubu & Dudu's Journey
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 font-light tracking-widest uppercase bg-white/40 px-6 py-2 rounded-full backdrop-blur-sm mx-4">
          Every moment with Bubu is a treasure
        </p>
        <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-10 text-gray-400"
        >
            Scroll to begin
        </motion.div>
      </motion.header>

      <div className="h-[50vh]"></div>

      <main className="max-w-5xl mx-auto px-6 relative z-10 pb-32">
        {memories.map((memory, index) => (
          <MemoryCard 
            key={index} 
            memory={memory} 
            index={index} 
            onOpenLightbox={(imgIndex) => setLightboxState({ memoryIndex: index, imageIndex: imgIndex })}
          />
        ))}
      </main>

      {/* Proposal Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center relative z-20 bg-gradient-to-t from-pink-100 to-transparent">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-white/80 backdrop-blur-md p-10 md:p-16 rounded-[3rem] shadow-2xl border-4 border-white max-w-xl mx-4"
        >
          <h2 className="font-handwriting text-5xl md:text-7xl text-deepRed mb-10 leading-tight">
            {yesPressed ? "Dudu Loves Bubu! 💖" : "Will Bubu be Dudu's Valentine?"}
          </h2>

          {!yesPressed ? (
            <div className="flex flex-col md:flex-row justify-center gap-6 items-center relative h-32">
              <button
                onClick={handleYesClick}
                className="bg-deepRed text-white px-10 py-4 rounded-full font-bold text-2xl hover:bg-pink-700 hover:scale-110 transition-all shadow-xl active:scale-95 border-4 border-pink-200"
              >
                Yes
              </button>

              <motion.button
                ref={noBtnRef}
                onHoverStart={handleNoHover}
                onClick={handleNoHover}
                animate={noPosition}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-gray-200 text-gray-500 px-10 py-4 rounded-full font-bold text-2xl hover:bg-gray-300 absolute md:static"
              >
                No
              </motion.button>
            </div>
          ) : (
             <motion.div
               initial={{ scale: 0 }}
               animate={{ scale: 1 }}
               className="text-center"
             >
                <img 
                  src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3R4YjZ1bmV5YmE4eXJ5YjZ1bmV5YmE4eXJ5YjZ1bmV5YmE4eXJ5JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/MDJ9IbxxvDUQM/giphy.gif" 
                  alt="Cute Cat" 
                  className="mx-auto w-64 rounded-xl shadow-lg mb-6 border-4 border-pink-200"
                />
                <p className="text-2xl text-gray-600 font-serif italic">Best decision ever! See Bubu soon! 😘</p>
             </motion.div>
          )}
        </motion.div>
        
        <footer className="absolute bottom-4 text-center text-gray-400 text-sm font-light">
            Made with ❤️ for Bubu
        </footer>
      </section>
    </div>
  )
}
