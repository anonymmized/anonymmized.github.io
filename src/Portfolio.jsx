import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Portfolio() {
  const [lang, setLang] = useState("en");
  const [text, setText] = useState("");

  const content = {
    en: {
      role: "Backend C/C++ Developer | Systems | Security",
      about:
        "Junior systems-focused backend developer working with C/C++, Linux and low-level tooling. I build terminal utilities, analyze system behavior and focus on performance, memory safety and predictable architecture.",
      skills: [
        "C",
        "C++",
        "Linux",
        "POSIX",
        "Sockets",
        "Memory Management",
        "gdb",
        "Wireshark",
        "Bash",
        "Python",
        "Git",
        "Linux Terminal",
        "Encryption Basics"
      ],
      projectsTitle: "Projects",
      contact: "Contact",
    },
    ru: {
      role: "Backend C/C++ разработчик | Systems | Security",
      about:
        "Junior backend-разработчик системного направления. Работаю с C/C++, Linux и низкоуровневыми инструментами. Создаю терминальные утилиты, анализирую поведение систем, уделяю внимание памяти и производительности.",
      skills: [
        "C",
        "C++",
        "Linux",
        "POSIX",
        "Сокеты",
        "Управление памятью",
        "gdb",
        "Wireshark",
        "Bash",
        "Python",
        "Git",
        "Linux Terminal",
        "Основы шифрования"
      ],
      projectsTitle: "Проекты",
      contact: "Контакты",
    },
  };

  useEffect(() => {
    const full = content[lang].role;
    let i = 0;
    setText("");
    const interval = setInterval(() => {
      setText(full.slice(0, i));
      i++;
      if (i > full.length) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, [lang]);

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10 relative overflow-hidden">

      {/* animated grid background */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ff7a00_1px,transparent_1px),linear-gradient(to_bottom,#ff7a00_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10">

        <div className="flex justify-end mb-6">
          <button
            onClick={() => setLang(lang === "en" ? "ru" : "en")}
            className="border border-accent text-accent px-4 py-2 rounded-xl hover:bg-accent hover:text-black transition"
          >
            {lang === "en" ? "RU" : "EN"}
          </button>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold mb-4 text-accent"
        >
          Alexey Likhodeev
        </motion.h1>

        <p className="text-xl mb-12 text-gray-400 h-8">
          {text}
          <span className="animate-pulse">|</span>
        </p>

        <section className="max-w-3xl mb-20">
          <h2 className="text-2xl text-accent mb-4">About</h2>
          <p className="text-gray-400 leading-relaxed">
            {content[lang].about}
          </p>
        </section>

        <section className="mb-20">
          <h2 className="text-2xl text-accent mb-6">Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {content[lang].skills.map((skill, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.08 }}
                className="border border-gray-800 bg-black/40 backdrop-blur rounded-2xl p-4 text-center hover:border-accent transition"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </section>

        {/* fake terminal */}
        <section className="mb-20">
          <h2 className="text-2xl text-accent mb-6">Terminal</h2>
          <div className="bg-black border border-gray-800 rounded-2xl p-6 font-mono text-sm">
            <p className="text-accent">$ whoami</p>
            <p className="text-gray-400 mb-4">Alexey Likhodeev - backend C/C++ developer</p>
            <p className="text-accent">$ stack</p>
            <p className="text-gray-400 mb-4">C | C++ | Linux | Bash | Python | Wireshark</p>
            <p className="text-accent">$ focus</p>
            <p className="text-gray-400">Systems programming, security tooling, performance</p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl text-accent mb-4">
            {content[lang].contact}
          </h2>
          <div className="flex flex-col gap-2 text-gray-400">
            <a href="mailto:lih0deev@inbox.ru" className="hover:text-accent transition">lih0deev@inbox.ru</a>
            <a href="https://github.com/anonymmized" target="_blank" className="hover:text-accent transition">github.com/anonymmized</a>
            <a href="https://t.me/treeps1de" target="_blank" className="hover:text-accent transition">@treeps1de</a>
          </div>
        </section>

        <footer className="text-gray-600 text-sm mt-20">
          © {new Date().getFullYear()} Alexey Likhodeev
        </footer>
      </div>
    </div>
  );
}

