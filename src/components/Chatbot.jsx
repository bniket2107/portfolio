import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

// Pre-defined responses for when Ollama is not available
const predefinedResponses = {
  greetings: ["Hi! I'm Niket's AI assistant. I can tell you about Niket's skills, projects, and experience. What would you like to know?", "Hello! How can I help you learn more about Niket today?"],
  skills: "Niket is skilled in:\n\n🖥️ Frontend: React.js, JavaScript, Tailwind CSS, Bootstrap\n⚙️ Backend: Node.js, Express.js, MongoDB\n🛠️ Other: Git, SQL, Linux\n\nHe's passionate about building modern web applications and is continuously learning new technologies!",
  projects: "Niket has built some exciting projects:\n\n🥬 Veggie Mart - A grocery e-commerce website with product filtering, shopping cart, and responsive UI built with React, Vite, and Tailwind CSS.\n\n🏟️ Turf Booking App - A comprehensive turf booking platform with booking management, interactive dashboards, and slot selection built with React and Bootstrap.\n\nWould you like more details about any of these projects?",
  experience: "Niket's work experience:\n\n🏢 Ukvalley Technologies (Nov 2025 - Present)\nReact Developer Intern\n• Building landing pages and websites for domestic and international clients\n• Creating reusable React components\n\n🏢 Infinity Techno Solutions (Jul 2025 - Oct 2025)\nDeveloper Intern\n• Built a turf booking application\n• Created dashboards and booking UI",
  contact: "You can reach Niket through:\n\n📧 Email: bniket2107@gmail.com\n💼 LinkedIn: linkedin.com/in/bniket2107\n💻 GitHub: github.com/bniket2107\n📍 Location: Nashik, Maharashtra, India\n\nFeel free to reach out for collaborations or opportunities!",
  about: "Niket Bhalerao is a React Developer Intern based in Nashik, Maharashtra. He's passionate about building modern, scalable, and user-friendly web applications using React, Tailwind CSS, and modern frontend technologies. He's currently working at Ukvalley Technologies and is growing as a MERN stack developer.",
  default: "I can help you learn about Niket's skills, projects, experience, or contact information. What would you like to know?"
};

const getResponse = (message) => {
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.match(/^(hi|hello|hey|howdy|greetings)/)) {
    return predefinedResponses.greetings[Math.floor(Math.random() * predefinedResponses.greetings.length)];
  }

  if (lowerMessage.includes('skill') || lowerMessage.includes('technology') || lowerMessage.includes('tech stack') || lowerMessage.includes('what do you know')) {
    return predefinedResponses.skills;
  }

  if (lowerMessage.includes('project') || lowerMessage.includes('work') || lowerMessage.includes('portfolio') || lowerMessage.includes('veggie') || lowerMessage.includes('turf')) {
    return predefinedResponses.projects;
  }

  if (lowerMessage.includes('experience') || lowerMessage.includes('job') || lowerMessage.includes('internship') || lowerMessage.includes('work history') || lowerMessage.includes('ukvalley') || lowerMessage.includes('infinity')) {
    return predefinedResponses.experience;
  }

  if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('reach') || lowerMessage.includes('linkedin') || lowerMessage.includes('github') || lowerMessage.includes('phone')) {
    return predefinedResponses.contact;
  }

  if (lowerMessage.includes('about') || lowerMessage.includes('who is') || lowerMessage.includes('tell me about niket') || lowerMessage.includes('introduction')) {
    return predefinedResponses.about;
  }

  if (lowerMessage.includes('help') || lowerMessage.includes('what can you')) {
    return "I can tell you about:\n\n• Niket's skills and technologies\n• His projects (Veggie Mart, Turf Booking App)\n• Work experience\n• Contact information\n\nJust ask me anything!";
  }

  return predefinedResponses.default;
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm Niket's AI assistant. I can tell you about Niket's skills, projects, and experience. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);

    // Simulate typing delay for better UX
    setTimeout(() => {
      const response = getResponse(userMessage);
      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
    }, 500);
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-4 gradient-bg rounded-full shadow-lg hover:shadow-cyan-400/25 transition-shadow"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: isOpen ? 0 : 1, scale: isOpen ? 0 : 1 }}
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden"
          >
            {/* Header */}
            <div className="gradient-bg p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-full">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">AI Assistant</h3>
                  <p className="text-white/70 text-xs">Ask about Niket</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-800">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-start gap-3 ${
                    message.role === 'user' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`p-2 rounded-full flex-shrink-0 ${
                      message.role === 'user'
                        ? 'bg-cyan-400/20'
                        : 'bg-gradient-to-br from-cyan-400 to-purple-600'
                    }`}
                  >
                    {message.role === 'user' ? (
                      <User className="w-4 h-4 text-cyan-400" />
                    ) : (
                      <Bot className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div
                    className={`p-3 rounded-xl max-w-[80%] ${
                      message.role === 'user'
                        ? 'bg-cyan-400/20 text-gray-200'
                        : 'bg-slate-700 text-gray-200'
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={sendMessage} className="p-4 border-t border-slate-700">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about skills, projects, experience..."
                  className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-gray-200 placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                />
                <motion.button
                  type="submit"
                  disabled={!input.trim()}
                  className="p-2 gradient-bg rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="w-5 h-5 text-white" />
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;