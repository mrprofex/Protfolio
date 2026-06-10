import { motion } from 'framer-motion'
import { easeOut } from '../../lib/animations'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const skills = [
  { name: 'HTML', color: '#E34F26' },
  { name: 'CSS', color: '#1572B6' },
  { name: 'JavaScript', color: '#F7DF1E' },
  { name: 'Tailwind CSS', color: '#06B6D4' },
  { name: 'React JS', color: '#61DAFB' },
  { name: 'Node JS', color: '#339933' },
  { name: 'Express JS', color: '#e42f2f' },
  { name: 'Video Editing', color: '#0026ff' },
  { name: 'GitHub', color: '#fffb00' },
  { name: 'CapCut', color: '#00ff37' },
  { name: 'English', color: '#4A90E2' },
]

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        label="Skills"
        title="Technologies I work with"
        description="My technical skills and tools for building modern web applications"
      />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-12">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 50, rotateX: -90 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.6, 
              ease: easeOut,
              delay: index * 0.1 
            }}
            whileHover={{ 
              scale: 1.1, 
              rotateY: 10,
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
            }}
            className="relative"
            style={{ perspective: '1000px' }}
          >
            <div
              className="glass-card p-6 text-center cursor-pointer transform-style-3d"
              style={{
                background: `linear-gradient(135deg, ${skill.color}20 0%, ${skill.color}10 100%)`,
                border: `1px solid ${skill.color}40`,
              }}
            >
              <motion.div
                className="text-2xl font-bold mb-2"
                style={{ color: skill.color }}
                whileHover={{ scale: 1.2 }}
              >
                {skill.name}
              </motion.div>
              <div className="w-full h-1 bg-gray-700 rounded-full overflow-hidden mt-3">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '85%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: skill.color }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
