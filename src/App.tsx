import { motion } from "framer-motion";
import { useRef, useState } from "react";
import profilePic from "./assets/profile.jpg";
import CertNASA from "./assets/Cert_NASA.jpg";
import CertTalentLand from "./assets/Cert_TalentLand.jpg";
import CertGreenFoot from "./assets/CertificadosGreenFoot.jpg";
import CertCCNA from "./assets/CCNA.jpg";
import CertCoursera from "./assets/Coursera.jpg";
import CertGit from "./assets/Git.jpg";
import CertSQL from "./assets/SQL.jpg";
import face from "./assets/face.png";
import microweb from "./assets/platform.png";
import clima from "./assets/clima.png";
import "./App.css";

export default function App() {
    const [copied, setCopied] = useState(false);
    const copyBtnRef = useRef<HTMLButtonElement | null>(null);

    const handleCopy = async () => {
        const email = "fernandoreyesb09@gmail.com";
        try {
            await navigator.clipboard.writeText(email);
        } catch {
            const textarea = document.createElement("textarea");
            textarea.value = email;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const socials = [
        {
            name: "GitHub",
            url: "https://github.com/FernandoReyes04",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
        },
        {
            name: "Instagram",
            url: "https://www.instagram.com/fernando_rb20",
            icon: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/instagram.svg",
        },
        {
            name: "YouTube",
            url: "https://www.youtube.com/@luisfreyesbetancourt3628",
            icon: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/youtube.svg",
        },
        {
            name: "Facebook",
            url: "https://www.facebook.com/share/1GdCeitxjV/?mibextid=wwXIfr",
            icon: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/facebook.svg",
        },
    ];

    const techStack = [
        { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
        { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Android", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg" },
        { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
        { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    ];

    const certificates = [
        { title: "NASA Space Apps Challenge 2025", org: "NASA", year: "2025", img: CertNASA },
        { title: "TalentLand Hackathon 2024", org: "TalentLand", year: "2024", img: CertTalentLand },
        { title: "Greenfoot Certificate", org: "Universidad Autónoma de Campeche", year: "2023", img: CertGreenFoot },
        // --- CERTIFICADOS NUEVOS AÑADIDOS ---
        { title: "CCNA: Introduction to Networks", org: "Cisco Network", year: "2024", img: CertCCNA },
        { title: "SQL Fundamentals", org: "Udemy", year: "2024", img: CertSQL },
        { title: "Version Control with Git", org: "Udemy", year: "2024", img: CertGit },
        { title: "Certificado de Coursera", org: "Coursera", year: "2024", img: CertCoursera },
    ];

    return (
        <div className="landing-container">
            {/* 🏠 HOME */}
            <section className="home-section">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="profile-pic-container"
                >
                    <img src={profilePic} alt="Fernando Reyes" className="profile-pic" />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="name-title"
                >
                    Fernando Reyes
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="email-container"
                >
                    <span className="email-text">📧 fernandoreyesb09@gmail.com</span>
                    <button
                        ref={copyBtnRef}
                        className={`copy-button${copied ? " copied" : ""}`}
                        onClick={handleCopy}
                    >
                        {copied ? "✓ Copiado!" : "📋 Copiar"}
                    </button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="about-section"
                >
                    <p className="about-text">
                        Mi nombre es <span className="highlight">Luis Fernando Reyes Betancourt</span>, tengo 21 años y estudio
                        <span className="highlight"> Ingeniería en Tecnología de Software</span>.
                        He participado en competencias como <span className="highlight">TalentLand Hackathon 2024</span> y
                        <span className="highlight"> NASA Space Apps Challenge 2025</span>.
                    </p>

                    <div className="social-links">
                        {socials.map(({ name, url, icon }, i) => (
                            <motion.a
                                key={i}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.95 }}
                                className="social-icon"
                            >
                                <img src={icon} alt={name} title={name} />
                            </motion.a>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* ⚙️ STACK SECTION */}
            <Section title="Mi Stack">
                <div className="flex flex-wrap justify-center gap-10">
                    {techStack.map(({ name, icon }, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2, duration: 0.6 }}
                            viewport={{ once: true }}
                            className="flex flex-col items-center"
                        >
                            <img src={icon} width="60" alt={name} className="tech-icon" />
                            <p className="mt-2 text-gray-300 font-medium">{name}</p>
                        </motion.div>
                    ))}
                </div>
            </Section>

            {/* 🏆 CERTIFICATES */}
            <Section title="🏆 Reconocimientos y Certificaciones">
                <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-3 gap-10 px-8 max-w-6xl mx-auto">
                    {certificates.map(({ title, org, year, img }, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.15, duration: 0.6 }}
                            viewport={{ once: true }}
                            className={`bg-gray-700/50 rounded-xl p-5 shadow-lg hover:scale-105 transition-transform flex flex-col ${
                                i === 6 ? "col-span-full flex justify-center" : ""
                            }`}
                        >
                            <div className="flex justify-center">
                                <img
                                    src={img}
                                    alt={title}
                                    className="rounded-lg object-cover w-full max-w-[350px] h-[200px] shadow-lg cursor-pointer hover:opacity-90 transition"
                                    onClick={() => window.open(img, "_blank")}
                                />
                            </div>
                            <h3 className="text-lg font-semibold text-cyan-300 mt-4 text-center">{title}</h3>
                            <p className="text-gray-400 text-center">{org}</p>
                            <p className="text-gray-500 text-sm text-center">{year}</p>
                        </motion.div>
                    ))}
                </div>
            </Section>

            {/* 💻 PROYECTOS */}
            <Section title="💻 Proyectos">
                <div className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-8 max-w-6xl mx-auto">
                    {/* PROYECTO 1 */}
                    <motion.div
                        whileHover={{ scale: 0.9 }}
                        className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition duration-300"
                        onClick={() => window.open("https://github.com/FernandoReyes04/Tracker_Face_Fingers", "_blank")}
                    >
                        <div className="w-full h-36 flex justify-center items-center bg-gray-50">
                            <img
                                src={face}
                                alt="Detector de Rostros y Dedos"
                                className="w-32 h-32 object-cover rounded-xl"
                            />
                        </div>
                        <div className="bg-purple-700 text-white p-4 text-center">
                            <h3 className="text-xl font-semibold">Detector de Rostros y Dedos</h3>
                            <p className="text-sm mt-1 text-gray-200">
                                Proyecto con Python + OpenCV para detección facial y conteo de dedos en tiempo real.
                            </p>
                        </div>
                    </motion.div>

                    {/* PROYECTO 2 */}
                    <motion.div
                        whileHover={{ scale: 0.9 }}
                        className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition duration-300"
                        onClick={() => window.open("https://github.com/FernandoReyes04/Hackathon-MicroWeb.git", "_blank")}
                    >
                        <div className="w-full h-40 flex justify-center items-center bg-gray-50">
                            <img
                                src={microweb}
                                alt="Plataforma de MicroWeb"
                                className="max-w-28 max-h-28 rounded-xl object-contain"
                            />
                        </div>
                        <div className="bg-purple-700 text-white p-4 text-center">
                            <h3 className="text-xl font-semibold">Plataforma MicroWeb</h3>
                            <p className="text-sm mt-1 text-gray-200">
                                Proyecto para Hackathon 2024 para el Track Coppel, plataforma desarrollada con PHP y HTML + CSS.
                            </p>
                        </div>
                    </motion.div>


                    {/* PROYECTO 3 */}
                    <motion.div
                        whileHover={{ scale: 0.9 }}
                        className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition duration-300"
                        onClick={() => window.open("https://github.com/FernandoReyes04/Front_NASA.git", "_blank")}
                    >
                        <div className="w-full h-24 flex justify-center items-center bg-gray-50">
                            <img
                                src={clima}
                                alt="Plataforma del Clima"
                                className="w-32 h-32 object-cover rounded-xl"
                            />
                        </div>
                        <div className="bg-purple-700 text-white p-4 text-center">
                            <h3 className="text-xl font-semibold">Plataforma del Clima</h3>
                            <p className="text-sm mt-1 text-gray-200">
                                Proyecto con API meteorológica y visualización interactiva de datos climáticos.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </Section>

        </div>
    );

}

/* 🎬 Subcomponente: Sección animada */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="px-6 py-20 text-center bg-gray-800">
            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="text-3xl font-semibold mb-10 text-cyan-400"
            >
                {title}
            </motion.h2>
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 1 }}
                viewport={{ once: true }}
            >
                {children}
            </motion.div>
        </section>
    );
}