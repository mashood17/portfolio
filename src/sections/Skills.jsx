import { motion } from 'framer-motion'
import { useResponsive } from '../hooks/useResponsive'

const skillGroups = [
  {
    number: '01',
    title: 'Languages',
    skills: [
      'Python',
      'JavaScript (ES6+)',
      'SQL',
    ],
  },

  {
    number: '02',
    title: 'Frontend',
    skills: [
      'React.js',
      'TypeScript',
      'Framer Motion',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Responsive Design',
    ],
  },

  {
    number: '03',
    title: 'Backend',
    skills: [
      'Node.js',
      'Express.js',
      'Flask',
      'FastAPI',
      'REST APIs',
      'WebSockets',
      'Flask-SocketIO',
    ],
  },

  {
    number: '04',
    title: 'Data & Security',
    skills: [
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Supabase',
      'Firebase Firestore',
      'JWT Authentication',
      'Token Rotation',
      'Refresh Tokens',
      'Axios Interceptors',
      'OTP Authentication',
      'Row-Level Security',
    ],
  },

  {
    number: '05',
    title: 'AI & LLM',
    skills: [
      'OpenRouter',
      'Cerebras',
      'LLaMA',
      'Ollama',
    ],
  },

  {
    number: '06',
    title: 'Testing & DevOps',
    skills: [
      'Pytest',
      'Locust (Load Testing)',
      'Debugging & Testing',
      'Git',
      'GitHub',
      'GitHub Copilot',
      'Gemini',
      'Postman',
      'Docker',
      'Vercel',
      'Render',
      'Railway',
      'Kubernetes',
    ],
  },

  {
    number: '07',
    title: 'Android',
    skills: [
      'Kotlin',
      'Java',
      'Android Studio',
      'XML Layouts',
      'RecyclerView',
      'ViewBinding',
      'Activity Lifecycle',
      'Firebase Authentication',
      'Cloud Firestore',
    ],
  },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: {
    duration: 0.65,
    ease: [0.22, 1, 0.36, 1],
    delay,
  },
})

function SkillPill({ name, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.05 * index,
      }}
      whileHover={{
        color: 'var(--accent)',
        borderColor: 'rgba(182,255,59,0.35)',
        boxShadow: '0 0 16px rgba(182,255,59,0.12)',
        x: 4,
      }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '7px 14px',
        borderRadius: '8px',
        border: '1px solid rgba(255,255,255,0.07)',
        background: 'rgba(115, 115, 115, 0.1)',
        color: 'var(--text-primary)',
        fontSize: '12.5px',
        letterSpacing: '0.03em',
        fontWeight: 450,
        cursor: 'default',
        transition: 'color 0.2s, border-color 0.2s, box-shadow 0.2s',
        willChange: 'transform',
      }}
    >
      <span
        style={{
          width: '4px',
          height: '4px',
          borderRadius: '50%',
          background: 'currentColor',
          opacity: 0.5,
          flexShrink: 0,
        }}
      />
      {name}
    </motion.div>
  )
}

function SkillGroup({ group, groupIndex, isMobile }) {
  return (
    <motion.div
      {...fadeUp(0.08 * groupIndex)}
      whileHover={{ y: -4, borderColor: 'rgba(182,255,59,0.18)' }}
      transition={{
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        padding: isMobile ? '20px 16px' : '28px 24px',
        borderRadius: '16px',
        background: 'var(--card-bg)',
        border: '1px solid var(--card-border)',
        boxShadow: 'var(--card-shadow)',
        transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
        willChange: 'transform',
        cursor: 'default',
      }}
    >
      {/* Category header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <span
          style={{
            fontSize: '10px',
            color: 'var(--accent)',
            fontWeight: 700,
            letterSpacing: '0.12em',
            lineHeight: 1,
            flexShrink: 0,
          }}
        >
          {group.number}
        </span>

        <span
          style={{
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: 'var(--accent)',
            fontWeight: 700,
            whiteSpace: 'nowrap',
          }}
        >
          {group.title}
        </span>

        <div
          style={{
            flex: 1,
            height: '1px',
            background:
              'linear-gradient(90deg, rgba(182,255,59,0.1) 0%, transparent 100%)',
            marginLeft: '4px',
          }}
        />
      </div>

      {/* Skills */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          justifyContent: isMobile ? 'center' : 'flex-start',
        }}
      >
        {group.skills.map((skill, i) => (
          <SkillPill
            key={`${skill}-${i}`}
            name={skill}
            index={i}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const { isMobile } = useResponsive()

  return (
    <section
      id="skills"
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundColor: 'var(--bg)',
        transition: 'background-color 0.35s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 40px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Grain */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
          opacity: 0.035,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Subtle right glow */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          right: '-100px',
          width: '360px',
          height: '360px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(182,255,59,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: '1200px',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1.4fr',
          gap: isMobile ? '40px' : '100px',
          alignItems: 'start',
        }}
      >
        {/* LEFT — Heading block */}
        <div
          style={{
            position: isMobile ? 'relative' : 'sticky',
            top: isMobile ? 'auto' : '40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
            alignItems: isMobile ? 'center' : 'flex-start',
            textAlign: isMobile ? 'center' : 'left',
          }}
        >
          <motion.h2
            {...fadeUp(0.08)}
            style={{
              fontSize: 'clamp(42px, 5vw, 68px)',
              fontWeight: 900,
              color: 'var(--fg)',
              letterSpacing: '-0.035em',
              lineHeight: 0.95,
              margin: 0,
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Tech
            <br />
            <span style={{ color: 'var(--accent)' }}>Stack</span>
          </motion.h2>

          <motion.div
            {...fadeUp(0.14)}
            style={{
              width: '48px',
              height: '2px',
              background:
                'linear-gradient(90deg, var(--accent), transparent)',
              borderRadius: '2px',
            }}
          />

          <motion.p
            {...fadeUp(0.18)}
            style={{
              fontSize: '13px',
              lineHeight: 1.8,
              color: 'var(--text-primary)',
              maxWidth: isMobile ? '100%' : '300px',
              margin: 0,
              fontWeight: 400,
            }}
          >
            Tools and technologies I use to ship production-grade applications
            from API to interface.
          </motion.p>
        </div>

        {/* RIGHT — Skill groups */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '32px',
            paddingTop: isMobile ? '0px' : '6px',
            alignItems: isMobile ? 'center' : 'stretch',
          }}
        >
          {skillGroups.map((group, i) => (
            <SkillGroup
              key={group.title}
              group={group}
              groupIndex={i}
              isMobile={isMobile}
            />
          ))}
        </div>
      </div>
    </section>
  )
}