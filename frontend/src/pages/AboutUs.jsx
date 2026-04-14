import React from 'react';
import { Github, Linkedin, Phone, Mail } from 'lucide-react';
import pranavimg from "../assets/Pranav-Passport.jpeg"

export default function BalancedTeamProfile() {
  const team = [
    {
      name: "Pranav Kamathe",
      role: "Software Developer",
      description: "Passionate about tech, AI, and building impactful projects.",
      color: "black",
      size: "w-56 h-56",
      img: pranavimg,
      social: {
        github: "https://github.com/PranavKamathe",
        linkedin: "https://www.linkedin.com/in/pranav-kamathe-1911592a4/",
        whatsapp: "8799862875",
        email: "pranavkamathe198@gmail.com"
      }
    },
    
    
    
  ];

  const getSizeClass = (size) => {
    switch (size) {
      case 'large': return 'w-56 h-56';
      case 'medium': return 'w-56 h-56';
      case 'small': return 'w-56 h-56';
      default: return 'w-42 h-42';
    }
  };

  const redirectToWhatsApp = (phoneNumber) => {
    if (phoneNumber) {
      window.open(`https://wa.me/${phoneNumber}`, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-200 to-base-300 text-base-content flex flex-col justify-between">
      <main className="py-12 flex-grow">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-8 bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">Connect with Us</h2>
          <p className="text-center mb-12 text-base-content/70 max-w-xl mx-auto">
            I am a passionate developer who enjoys creating meaningful digital experiences. My goal is to build a platform that connects seniors and juniors so they can share knowledge, guidance, and opportunities. Through this platform, I aim to create a supportive community where learning and mentorship become easier for everyone.

          </p>

          <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-1 gap-0">
            {team.map((member, idx) => (
              <div key={idx} className="card glass shadow-xl border-2 transition-transform hover:scale-[1.02] hover:shadow-2xl">
                <div className="card-body items-center text-center">
                  <div className="avatar">
                    <div className={`${getSizeClass(member.size)} rounded-full ring ring-${member.color} ring-offset-2 ring-offset-base-100`}>
                      <img
                        src={member.img || `/api/placeholder/150/150?text=${member.name}`}
                        alt={member.name}
                      // onError={(e) => {
                      //   e.target.onerror = null;
                      //   e.target.src = `/api/placeholder/150/150?text=${member.name}`;
                      // }}
                      />
                    </div>
                  </div>
                  <h3 className={`card-title text-primary mt-4`}>{member.name}</h3>
                  <div className={`badge badge-${member.color} badge-outline mb-2`}>{member.role}</div>
                  <p className="text-sm">{member.description}</p>
                  <div className="card-actions justify-center mt-4">
                    <a href={member.social.github} target="_blank" rel="noopener noreferrer" className={`btn btn-circle btn-outline btn-${member.color} btn-sm`}>
                      <Github size={16} />
                    </a>
                    <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className={`btn btn-circle btn-outline btn-${member.color} btn-sm`}>
                      <Linkedin size={16} />
                    </a>
                    <button
                      onClick={() => redirectToWhatsApp(member.social.whatsapp)}
                      className={`btn btn-circle btn-outline btn-${member.color} btn-sm`}
                      disabled={!member.social.whatsapp}
                    >
                      <Phone size={16} />
                    </button>
                    <a
                      href={`mailto:${member.social.email}`}
                      className={`btn btn-circle btn-outline btn-${member.color} btn-sm`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Mail size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="footer footer-center p-10 bg-base-300 text-base-content rounded-t-lg mt-12 border-t border-base-content/10">
        <div>
          <h4 className="font-bold text-lg">Senior–Junior Connect</h4>
          <p className="text-sm max-w-xl mx-auto">
            Empowering students to learn, grow, and support each other. A community where experience meets enthusiasm. Connect. Learn. Rise together.
          </p>
        </div>

        <div className="grid grid-flow-col gap-4">
          <a className="link link-hover">About Us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Contribute</a>
        </div>

        <div>
          <p className="italic text-sm text-base-content/70">
            "Alone we can do so little; together we can do so much." — Helen Keller
          </p>
          <p className="text-xs text-base-content/50">
            © {new Date().getFullYear()} Senior-Junior Connect. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
