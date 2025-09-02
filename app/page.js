"use client"
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";


import {
  ChevronDown,
  Play,
  Star,
  ChevronLeft,
  ChevronRight,
  Plus,
  MapPin,
  Phone,
  Instagram,
  Facebook,
  Linkedin,
} from "lucide-react"


import {
  Card,

  CardContent,

} from "@/components/ui/card"



export default function Home() {
  return (
    <>
  
      <section
        id="Home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
      >
    
        <img
          src="hero-bg.jpg"
          alt="Hero Background"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

     
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-purple-900/30 to-black"></div>
        <div className="absolute inset-0">
          <div className="w-full h-full bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-cyan-600/20 animate-pulse"></div>
        </div>

 
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -z-10">
          <div className="w-[28rem] h-[28rem] bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-full blur-3xl animate-pulse"></div>
        </div>

    
        <div className="relative z-10 text-center max-w-4xl px-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
            <span className="block text-white">Shape Your Business With</span>
            <span className="block bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              AI Agents & Automation
            </span>
          </h1>

          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            Empower your growth with next-gen AI solutions that bring automation,
            efficiency, and innovation to your business.
          </p>

        
          <div className="mt-10 flex justify-center gap-4">
            <Button className="px-6 py-3 text-lg rounded-full bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-500/30 transition">
              Get Started
            </Button>
            <Button
              variant="outline"
              className="px-6 py-3 text-lg rounded-full border border-gray-500 text-slate-900 hover:bg-white/10"
            >
              Learn More
            </Button>
          </div>
        </div>

      
        <div className="fixed z-20 bottom-8 right-8">
          <Button
            size="icon"
            className="bg-purple-600 hover:bg-purple-700 rounded-full w-12 h-12 shadow-lg shadow-purple-500/30 transition"
          >
            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
            </div>
          </Button>
        </div>
      </section>





      <section  className="py-24">
        <div className="container mx-auto px-4">


        
<div className="container mx-auto px-4 py-16">
  <div className="relative flex flex-col md:flex-row items-center justify-between gap-10 md:gap-0">


    <div className="text-center relative z-10">
  


      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 rounded-full"
        style={{ width: "280px", height: "280px", background: "rgba(168, 85, 247, 0.4)", filter: "blur(80px)" }}
      ></div>

  
      <div className="relative w-24 h-24 mx-auto mb-4 flex items-center justify-center rounded-2xl bg-white z-10">
        <img src="/idea.png" alt="Idea Icon" className="w-12 h-12 object-contain" />
      </div>

   
      <h3 className="text-base font-bold text-sky-500 mb-2 relative z-10">Define Your Ideas</h3>

 
      <p className="text-gray-500 text-sm max-w-xs mx-auto relative z-10">
        Share ideas of how you would like your project to perform to achieve goals.
      </p>
    </div>

    
    <div className="flex relative bottom-8 justify-between items-center px-6 mt-6 mb-12 space-x-3">
      <div className="bg-gray-300 rounded-full w-1 h-1"></div>
      <div className="bg-gray-300 rounded-full w-1.5 h-1.5"></div>
      <div className="bg-gray-300 rounded-full w-2 h-2"></div>
      <div className="bg-gray-300 rounded-full w-2.5 h-2.5"></div>
      <div className="bg-gray-300 rounded-full w-2 h-2"></div>
      <div className="bg-gray-300 rounded-full w-1.5 h-1.5"></div>
      <div className="bg-gray-300 rounded-full w-1 h-1"></div>
    </div>


    <div className="text-center relative z-10">
      <div
        className="w-24 h-24 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-white"
        style={{ boxShadow: "0 0 12px rgba(168, 85, 247, 0.15), 0 0 24px rgba(168, 85, 247, 0.1)" }}
      >
        <img src="/people.png" alt="Design Icon" className="w-12 h-12 object-contain" />
      </div>
      <h3 className="text-base font-bold text-sky-500 mb-2">Work on Designs</h3>
      <p className="text-gray-500 text-sm max-w-xs mx-auto">
        After getting your brief, our experts work on crafting the final designs.
      </p>
    </div>

  
    <div className="flex relative bottom-8 justify-between items-center px-6 mt-6 mb-12 space-x-3">
      <div className="bg-gray-300 rounded-full w-1 h-1"></div>
      <div className="bg-gray-300 rounded-full w-1.5 h-1.5"></div>
      <div className="bg-gray-300 rounded-full w-2 h-2"></div>
      <div className="bg-gray-300 rounded-full w-2.5 h-2.5"></div>
      <div className="bg-gray-300 rounded-full w-2 h-2"></div>
      <div className="bg-gray-300 rounded-full w-1.5 h-1.5"></div>
      <div className="bg-gray-300 rounded-full w-1 h-1"></div>
    </div>

 
    <div className="text-center relative z-10">
      <div
        className="w-24 h-24 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-white"
        style={{ boxShadow: "0 0 12px rgba(168, 85, 247, 0.15), 0 0 24px rgba(168, 85, 247, 0.1)" }}
      >
        <img src="/code.png" alt="Code Icon" className="w-12 h-12 object-contain" />
      </div>
      <h3 className="text-base font-bold text-sky-500 mb-2">Coding &amp; Review</h3>
      <p className="text-gray-500 text-sm max-w-xs mx-auto">
        The final product is obtained from meticulous coding and review.
      </p>
    </div>

  </div>
</div>


          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <Badge className="bg-blue-600/90 text-white px-4 py-1.5 rounded-full text-xs tracking-wide uppercase shadow-md mb-6">
                Get to Know Us
              </Badge>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                Digital Maestro
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  For Advanced Tech Solutions
                </span>
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                Welcome to <span className="text-white font-semibold">Armovated AI</span> — a forward-thinking tech company at the forefront of digital innovation.
                We specialize in delivering intelligent solutions through Artificial Intelligence,
                high-performance websites and mobile apps, and smart automation tools.
                From developing custom Discord bots and WhatsApp integrations to building advanced AI automation systems,
                we help businesses streamline operations, enhance user experiences, and stay ahead in a rapidly evolving digital world.
              </p>
            </div>

            {/* Right Content */}
            <div className="relative">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-1 shadow-xl">
                <div className="bg-black rounded-2xl p-6 relative">
               




                  <div className="aspect-video relative overflow-hidden rounded-xl">
                    <Image
                      src="/advancedTech.png"
                      alt="Advanced Tech"
                      layout="fill"
                      objectFit="cover"
                      className="rounded-xl"
                    />
                   


                    <div className="absolute inset-0 flex items-center justify-center">
                      <Button
                        size="icon"
                        className="bg-white hover:bg-gray-100 rounded-full w-16 h-16 shadow-lg hover:scale-110 hover:shadow-2xl transition-transform duration-300"
                      >
                        <Play className="w-8 h-8 text-black ml-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>






      {/* Stats Section */}
      <section id="Services" className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-[#7300f5] to-[#30008f] rounded-xl py-6 px-8 mb-20 shadow-md text-white text-center flex flex-col md:flex-row items-center justify-between gap-6">
        



            <div className="text-3xl flex flex-col font-extrabold">
              <h1 className="text-5xl text-[#8d94fb]">8K+</h1>
              <p className="text-4xl tracking-wide">HAPPY CLIENTS</p>
            </div>

       


            <div className="text-2xl  bg-gradient-to-r from-[#7500f9] to-[#30008f] py-2 rounded-md px-4 font-bold tracking-wide">
              25K+ PROJECTS COMPLETED ACROSS THE WORLD
            </div>
          </div>


          <div className="grid gap-8 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
            <Card className="bg-white dark:bg-gray-950 rounded-xl shadow-xl overflow-hidden px-5 pt-6 pb-12 text-center hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-800 relative w-full">
              <CardContent className="flex flex-col items-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center">
                    <img src="/ml.png" alt="Machine Learning Mastery" className="w-16 h-16" />
                  </div>
                </div>
                <h4 className="font-bold text-gray-800 dark:text-white text-lg mb-2 h-[48px] flex items-center justify-center">
                  Machine Learning Mastery
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed pt-2 pb-4 h-[74px] flex items-start justify-center text-center">
                  Specializing in developing intelligent algorithms for enhanced business decision making.
                </p>
                <img className="absolute bottom-0 transform -translate-x-1/2 left-1/2 w-50 h-5" src="/cardbottomdesign.png" alt="design" />
              </CardContent>
            </Card>





            <Card className="bg-white dark:bg-gray-950 rounded-xl shadow-xl overflow-hidden px-5 pt-6 pb-12 text-center hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-800 relative w-full">
              <CardContent className="flex flex-col items-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center">
                    <img src="/nlp.png" alt="Natural Language Processing" className="w-16 h-16" />
                  </div>
                </div>
                <h4 className="font-bold text-gray-800 dark:text-white text-lg mb-2 h-[48px] flex items-center justify-center">
                  Natural Language Processing
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed pt-2 pb-4 h-[74px] flex items-start justify-center text-center">
                  From sentiment analysis to language translation, our NLP solutions unlock language insights.
                </p>
                <img className="absolute bottom-0 transform -translate-x-1/2 left-1/2 w-50 h-5" src="/cardbottomdesign.png" alt="design" />
              </CardContent>
            </Card>





            <Card className="bg-white dark:bg-gray-950 rounded-xl shadow-xl overflow-hidden px-5 pt-6 pb-12 text-center hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-800 relative w-full">
              <CardContent className="flex flex-col items-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center">
                    <img src="/nn.png" alt="Neural Networks Expertise" className="w-16 h-16" />
                  </div>
                </div>
                <h4 className="font-bold text-gray-800 dark:text-white text-lg mb-2 h-[48px] flex items-center justify-center">
                  Neural Networks Expertise
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed pt-2 pb-4 h-[74px] flex items-start justify-center text-center">
                  With neural networks, we enable machines to learn and make informed decisions.
                </p>
                <img className="absolute bottom-0 transform -translate-x-1/2 left-1/2 w-50 h-5" src="/cardbottomdesign.png" alt="design" />
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-gray-950 rounded-xl shadow-xl overflow-hidden px-5 pt-6 pb-12 text-center hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-800 relative w-full">
              <CardContent className="flex flex-col items-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center">
                    <img src="/ethicalIntelligence.png" alt="Ethical Intelligence" className="w-16 h-16" />
                  </div>
                </div>
                <h4 className="font-bold text-gray-800 dark:text-white text-lg mb-2 h-[48px] flex items-center justify-center">
                  Ethical Intelligence
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed pt-2 pb-4 h-[74px] flex items-start justify-center text-center">
                  We build AI systems that are not only smart but also responsible and ethical.
                </p>
                <img className="absolute bottom-0 transform -translate-x-1/2 left-1/2 w-50 h-5" src="/cardbottomdesign.png" alt="design" />
              </CardContent>
            </Card>
          </div>

        </div>
      </section>





   
<section id="services" className="py-20 bg-white">
  <div className="container mx-auto px-4">
  





    <div className="text-center mb-16 relative z-10">
  



      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
        <span className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl inline-block transform scale-y-125 font-extrabold text-blue-300 opacity-20 tracking-wider whitespace-nowrap">
          AI INNOVATIONS
        </span>
      </div>

      <div className="relative z-20 pt-7">
        



        <div className="flex items-center flex-col gap-8 justify-center space-x-4">
          <div className="flex space-x-1 mx-10">
            <div className="h-2 w-14 bg-[#7800fd] rounded-md"></div>
            <div className="h-2 w-8 bg-[#7800fd] rounded-md"></div>
            <div className="h-2 w-4 bg-[#7800fd] rounded-md"></div>
          </div>

      
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black relative inline-block">
            Services We{" "}
            <span className="ml-1 md:ml-2 relative inline-flex items-center justify-center px-2 sm:px-3 md:px-4 py-1 rounded-full font-semibold text-white bg-[#BC68FD] shadow-inner transition-all duration-300">
              <div className="absolute -inset-2.5 rounded-full bg-[#ecc9fe] blur-[16px] z-0 pointer-events-none"></div>
              <div className="absolute -inset-1.5 rounded-full border-[2px] border-purple-400 shadow-[0_0_0_4px_rgba(200,150,255,0.5)] z-0 pointer-events-none"></div>
              <span className="relative z-10 font-bold text-black">Provide In AI</span>
            </span>
          </h2>

          <div className="flex space-x-1 mx-10 py-">
            <div className="h-2 w-14 bg-[#7800fd] rounded-md"></div>
            <div className="h-2 w-8 bg-[#7800fd] rounded-md"></div>
            <div className="h-2 w-4 bg-[#7800fd] rounded-md"></div>
          </div>
        </div>
      </div>
    </div>

    
    <div className="relative mb-16">
      <div className="absolute inset-0 rounded-3xl bg-[#9600FF1A] z-0"></div>
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6 sm:p-8">
        {[
          { title: "CUSTOM AI AGENTS", icon: "/icon/customAgent.png" },
          { title: "AI VOICE ASSISTANT", icon: "/icon/voice.png" },
          { title: "AI CHAT ASSISTANT & CHAT BOTS", icon: "/icon/chatbot.png" },
          { title: "AI IMAGE GENERATION", icon: "/icon/image.png" },
          { title: "AI PREDICTOR", icon: "/icon/predictor.png" },
          { title: "AI RESUME BUILDER", icon: "/icon/resume.png" },
          { title: "AI VISUALIZATION", icon: "/icon/virtualization.png" },
          { title: "AI DATA EXTRACTION ENGINE", icon: "/icon/dataEngine.png" },
          { title: "AI AUTOMATION", icon: "/icon/automation.png" },
          { title: "AI DIALLER", icon: "/icon/dailer.png" },
        ].map((service, index) => (
          <div
            key={index}
            className="text-card-foreground flex flex-col gap-6 border py-6 bg-white rounded-xl text-center hover:bg-gray-100 transition-colors cursor-pointer shadow-lg h-full"
          >
            <div className="space-y-4 p-4 sm:p-6 flex flex-col items-center">
              <div className="flex justify-center">
                <img src={service.icon} alt={service.title} className="w-20 h-20 object-contain" />
              </div>
              <h4 className="font-bold text-sm sm:text-base text-gray-800 w-full h-[48px] flex items-center justify-center text-center px-2">
                {service.title}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </div>



    <div className="flex flex-col items-center justify-center gap-8 py-12">


  <div className="flex space-x-1">
    <div className="h-2 w-14 bg-[#7800fd] rounded-md"></div>
    <div className="h-2 w-8 bg-[#7800fd] rounded-md"></div>
    <div className="h-2 w-4 bg-[#7800fd] rounded-md"></div>
  </div>

 
  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black relative inline-block text-center">
    Services We{" "}
    <span className="relative inline-flex items-center justify-center md:px-4 px-3 py-1 rounded-full font-semibold text-white bg-gradient-to-r from-[#BC68FD] to-[#8D94FB] shadow-inner transition-all duration-300 hover:scale-105">
 
      <div className="absolute -inset-2.5 rounded-full bg-[#ecc9fe] blur-[16px] z-0 pointer-events-none"></div>
   

      <div className="absolute -inset-1.5 rounded-full border-[2px] border-purple-400 shadow-[0_0_0_4px_rgba(200,150,255,0.5)] z-0 pointer-events-none"></div>
      <span className="relative z-10 font-bold text-black">Provide</span>
    </span>
  </h2>

 
  <div className="flex space-x-1">
    <div className="h-2 w-14 bg-[#7800fd] rounded-md"></div>
    <div className="h-2 w-8 bg-[#7800fd] rounded-md"></div>
    <div className="h-2 w-4 bg-[#7800fd] rounded-md"></div>
  </div>
</div>


    
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 overflow-hidden">



      {[
        {
          title: "WEB DEVELOPMENT",
          icon: "/web.png",
          desc: "Create intelligent, dynamic websites powered by AI — from personalized user experiences to smart content management systems and automated workflows that drive performance.",
        },
        {
          title: "WORDPRESS/ SHOPIFY",
          icon: "/wpress.png",
          desc: "Enhance your WordPress/Shopify platforms with AI-driven features like content recommendations, SEO optimization, product suggestions, customer insights, and dynamic personalization to boost engagement and drive conversions.",
        },
        {
          title: "WPA",
          icon: "/wpa.png",
          desc: "Deliver powerful AI-enabled web apps with offline capabilities, voice search, and intelligent notifications, combining native app feel with modern smart features.",
        },
        {
          title: "CUSTOM REACT JS/ NEXT JS",
          icon: "/react.png",
          desc: "Build lightning-fast, scalable applications using React or Next.js. Integrate smart search, predictive UI, real-time analytics, and seamless user interactions.",
        },
      ].map((service, index) => (
        <div
          key={index}
          className="text-card-foreground flex flex-col gap-6 py-6 bg-white border border-gray-200 rounded-xl h-[350px] shadow-[0_10px_30px_#cfc2e6] transition-all duration-300"
        >
          <div className="px-6 flex flex-col items-center space-y-4 bg-white">
            <div className="w-16 h-16 m-3 rounded-full flex items-center justify-center bg-gradient-to-br from-[#7700fd] to-[#4d00d3] shadow-[0_0_20px_#d5acfa]">
              <img className="w-8 h-8 text-white" src={service.icon} alt={service.title} />
            </div>
            <h4 className="font-bold text-gray-800 text-center mt-1 text-xl overflow-hidden w-full h-[50px] flex items-center justify-center">
              {service.title}
            </h4>
            <p className="text-gray-600 p-4 md:p-0 xl:p-4 text-xs text-center h-[64px] flex items-start justify-center">
              {service.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


 
<section
  id="Projects"
  className="py-20 bg-cover bg-center bg-no-repeat relative overflow-hidden"
  style={{ backgroundImage: "url('/pbg.jpg')" }}
>
  <div className="container mx-auto px-4 relative z-10">




    <div className="flex items-center md:relative md:left-20 md:bottom-7">
      <Badge className="bg-[#a400fc] text-white text-2xl sm:text-3xl md:text-4xl font-bold md:font-extrabold py-3 px-8 rounded-full tracking-normal md:tracking-widest">
        AI PROJECTS
      </Badge>
    </div>

   


    <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-6 px-2 sm:px-3 md:px-4 py-10">


      <div className="cursor-pointer relative z-10">
        <img className="w-10 h-10 sm:w-12 sm:h-12" src="/wleft.png" alt="Left Arrow" />
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10 max-w-screen-xl w-full">
     
        <div className="text-center lg:text-left max-w-2xl flex-1 px-4">
          <h2 className="text-white font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight">
            <span className="text-[#a400fc]">
              1<span className="text-white">#</span>
            </span>
            <br />
            RAG<span className="text-[#a400fc]"></span> <span className="text-[#a400fc]">G</span>PT
          </h2>
          <p className="text-gray-300 text-base sm:text-lg mt-4">
            Its one of our top projets in the domain of artificial Intelligence. The user just have to upload his file and then can ask questions from our Rag GPT
          </p>
        </div>

     
        <div className="relative flex-1 w-full px-4">
          <div className="relative z-10 shadow-2xl rounded-xl overflow-hidden">
            <img
              src="/project-card.png"
              alt="Project"
              className="w-full h-auto rounded-xl transition-all duration-500"
            />
          </div>
        </div>
      </div>


      <div className="cursor-pointer relative z-10">
        <img className="w-10 h-10 sm:w-12 sm:h-12" src="/wright.png" alt="Right Arrow" />
      </div>
    </div>


    <div className="absolute inset-0 bg-[url('/projects-bg.jpg')] bg-repeat opacity-10 blur-sm z-0"></div>
  </div>
</section>






<section className="py-20 bg-gray-50 text-black relative overflow-hidden">
  <div className="container mx-auto px-4 relative z-10">

    <h2 className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-center mb-16 tracking-wide">
      TESTIM<span className="text-purple-600">O</span>NIALS
    </h2>

   
    <div className="grid md:grid-cols-2 gap-8 px-4 sm:px-10 mb-10">
   
      <Card className="bg-white text-black gap-6 rounded-xl border p-6 md:p-8 shadow-lg h-full flex flex-col justify-between">
        <CardContent className="px-6 space-y-4 flex flex-col h-full justify-between">




          <div className="flex space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
       



          <p className="text-gray-600 leading-relaxed text-sm sm:text-base flex-1">
            Armovated AI helped us automate repetitive tasks that were slowing our team down. Their custom AI solutions not only sped up hours every week but also improved accuracy across multiple business processes. Highly recommend their services!
          </p>
          {/* Author */}
          <div className="flex items-center gap-4 pt-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-sm">AR</span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full gap-2 sm:gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 font-semibold text-sm sm:text-base">
                <p>Amina Rauf,</p>
                <p className="text-gray-500">Operations Manager</p>
              </div>
              <div className="flex items-center gap-2 mt-1 sm:mt-0">
                <img src="/vector2.png" alt="vector2" className="w-4 sm:w-6" />
                <img src="/vector.png" alt="vector" className="w-4 sm:w-6" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

  
      <Card className="bg-white text-black gap-6 rounded-xl border p-6 md:p-8 shadow-lg h-full flex flex-col justify-between">
        <CardContent className="px-6 space-y-4 flex flex-col h-full justify-between">
       



          <div className="flex space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            ))}
          </div>


          <p className="text-gray-600 leading-relaxed text-sm sm:text-base flex-1">
            We integrated Armovated AI's smart features into our platform — from chatbots to predictive analytics. The result? Faster support, smarter decisions, and a noticeable boost in user satisfaction. Exceptional work!
          </p>
        


          <div className="flex items-center gap-4 pt-4">


            <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-sm">HT</span>
            </div>



            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full gap-2 sm:gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 font-semibold text-sm sm:text-base">
                <p>Hassan Tariq,</p>
                <p className="text-gray-500">Project Lead</p>
              </div>
              <div className="flex items-center gap-2 mt-1 sm:mt-0">
                <img src="/vector2.png" alt="vector2" className="w-4 sm:w-6" />
                <img src="/vector.png" alt="vector" className="w-4 sm:w-6" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

 
    <div className="flex justify-center space-x-2">
      <button className="w-4 h-4 rounded-full transition-colors duration-300 bg-[#00adff]"></button>

      <button className="w-4 h-4 rounded-full transition-colors duration-300 bg-[#a0e7ff]"></button>

      <button className="w-4 h-4 rounded-full transition-colors duration-300 bg-[#a0e7ff]"></button>
    </div>


    <div className="absolute inset-0 bg-[url('/testimonials-bg.jpg')] bg-repeat opacity-10 blur-sm z-0"></div>
  </div>
</section>



  
<section className="py-20 bg-white text-black relative">
  <div className="container mx-auto px-4">
   


    <div className="text-center mb-16 relative z-10">

      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">

        <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl inline-block transform scale-y-125 font-extrabold text-blue-300 opacity-20 tracking-wider whitespace-nowrap">
          BLOGS
        </span>
      </div>
      <div className="flex items-center flex-col gap-8 justify-center">

        <h2 className="text-2xl sm:text-3xl md:text-4xl mt-3 font-bold text-black relative inline-block">

          <span className="ml-1 relative inline-flex items-center justify-center sm:px-3 px-2 md:px-4 py-1 rounded-full font-semibold text-white bg-[#BC68FD] shadow-inner transition-all duration-300">

            <div className="absolute -inset-2.5 rounded-full bg-[#ecc9fe] blur-[16px] z-0 pointer-events-none"></div>

            <div className="absolute -inset-1.5 rounded-full border-[2px] border-purple-400 shadow-[0_0_0_4px_rgba(200,150,255,0.5)] z-0 pointer-events-none"></div>


            <span className="relative z-10 font-bold text-black">BLOGS</span>


          </span>
        </h2>
      </div>
    </div>


    <div className="relative flex items-center justify-between gap-4 mb-12">
      {/* Left Arrow */}
      <div className="transition-opacity duration-300 opacity-30 cursor-not-allowed">
        <img src="/left.png" alt="left arrow" className="w-12 h-12 object-cover hover:scale-110 transition-transform" />
      </div>

      {/* Blog Cards */}
      <div className="flex-1 mt-20">
        <div className="grid gap-8" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
          {[
            {
              img: "/blog1.png",
              title: "Mastering The Machine Learning Pipeline",
              desc: "Discover how to build robust machine learning pipelines that can scale with your business needs and deliver consistent results.",
              author: "Dan Goel",
              time: "06:30 PM",
              date: "16, October",
            },
            {
              img: "/blog2.png",
              title: "Beyond Boundaries : AI Revolutionizing Human Potential",
              desc: "Explore how AI is breaking traditional barriers and unlocking new possibilities for human achievement and creativity.",
              author: "Dan Goel",
              time: "06:30 PM",
              date: "16, October",
            },
            {
              img: "/blog3.png",
              title: "Octaloop Technologies : Unlocking The Power...",
              desc: "Innovative approaches in digital transformation.",
              author: "Dan Goel",
              time: "06:30 PM",
              date: "16, October",
            },
          ].map((blog, idx) => (
            <div key={idx} className="relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer overflow-visible pt-20 h-full">
              {/* Top Image */}
              <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 w-[90%] h-40 rounded-xl overflow-hidden shadow-md z-10">
                <img src={blog.img} alt={blog.title} className="w-full h-full object-cover" />
              </div>

              {/* Card Content */}
              <div className="flex flex-col justify-between h-full px-3 md:px-6 md:pt-10 pb-6 text-center">
                <div className="space-y-2 min-h-[130px] flex flex-col justify-start">
                  <h3 className="font-bold text-left text-lg text-gray-800 leading-snug min-h-[48px] line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-left text-gray-600 leading-relaxed min-h-[60px] line-clamp-3">
                    {blog.desc}
                  </p>
                </div>

                <div>
                  <hr className="border-t border-gray-200 mb-3" />
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <div className="flex items-center space-x-1 md:space-x-2">
                      <span className="font-bold">By:</span>
                      <span className="text-[12px] md:text-xs">{blog.author}</span>
                    </div>
                    <div className="h-4 w-px bg-gray-300 mx-2"></div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <img src="/calender.png" alt="calendar" className="w-4 md:w-5 h-4 md:h-5 object-cover" />
                      <div className="text-[10px] max-[360px]:text-[7px] md:text-xs text-left font-semibold">
                        <span>{blog.time}</span>
                        <p>{blog.date}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    


      <div className="transition-opacity duration-300 opacity-100 cursor-pointer">
        <img src="/right.png" alt="right arrow" className="w-12 h-12 object-cover hover:scale-110 transition-transform" />
      </div>
    </div>
  </div>
</section>



<section className="py-20 bg-[#f9f9f9] text-black">


  <div className="container mx-auto px-8">

    <div className="grid space-y-20 sm:space-y-30 md:space-y-0 md:grid-cols-2 gap-12 items-center">
      
     
      <div>
        <h2 className="md:text-5xl sm:text-4xl text-3xl lg:text-6xl font-bold mb-6 tracking-normal">
          EMPOWERING THE FUTURE WITH
          <br />
          <span className="text-black tracking-normal">AI & AUTOMATION</span>
        </h2>


        <button
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:w-4 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive shadow-xs h-9 has-[>svg]:px-3 bg-purple-600 hover:bg-purple-700 text-white px-8 sm:px-10 py-6 rounded-full"
        >

          Career Opportunity


        </button>
      </div>

      

      <div className="relative z-10 flex items-center justify-center">

        <div className="w-40 h-40 bg-[#dee2fe] rounded-full"></div>

        <img
          src="/career.png"
          alt="Career Opportunities"
          className="absolute w-[500px] h-[500px] object-contain"
        />


      </div>

    </div>

  </div>

</section>



    <section className="py-20 bg-gray-50 text-black relative">


  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">


    <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl inline-block transform scale-y-125 font-extrabold text-blue-300 opacity-20 tracking-wider whitespace-nowrap">
      ASK ANY
    </span>


  </div>

  <div className="container mx-auto px-4 relative z-10">

    <div className="text-center mb-16">

      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black inline-block relative">

        <span className="ml-1 relative mt-5 inline-flex items-center justify-center sm:px-3 px-2 md:px-4 py-1 rounded-full font-semibold text-white bg-purple-600 shadow-inner transition-all duration-300">

          <div className="absolute -inset-2.5 rounded-full bg-purple-300 blur-[16px] z-0 pointer-events-none"></div>

          <div className="absolute -inset-1.5 rounded-full border-[2px] border-purple-400 shadow-[0_0_0_4px_rgba(200,150,255,0.5)] z-0 pointer-events-none"></div>

          <span className="relative z-10 font-bold text-black px-2">FAQ'S</span>


        </span>
      </h2>
    </div>

  
    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-4 px-4 md:px-0">

      {[
        "What does Annovasol  specialize in?",
        "What sets Annovasol's AI development services apart?",
        "What web and app development services does Annovasol offer for Web 3.0 platforms?",
        "How can Annovasol  assist businesses in the transition from Web 2.0 to Web 3.0?",
        "What role does Annovasol play in metaverse evolution?",
        "Does Annovasol offer ongoing support and maintenance for the solutions they develop?",
        
      ].map((question, index) => (
        <div
          key={index}
          className="bg-white flex flex-col gap-6 rounded-xl border shadow-sm p-6 cursor-pointer hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between">
            <p className="font-medium h-8 flex items-center text-sm pr-4">{question}</p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6 text-black p-1 rounded-sm bg-gray-100 flex-shrink-0"
              aria-hidden="true"
            >
              <path d="M5 12h14"></path>
              <path d="M12 5v14"></path>
            </svg>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>





    </>);
}
