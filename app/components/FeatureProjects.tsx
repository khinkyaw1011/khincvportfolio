import { section } from 'framer-motion/client'
import React from 'react'
import type { Project } from '~/type'
import ProjectCard from './ProjectCard';
type FeatureProjectsProps={
    projects:Project[],
    count:number
}
const FeatureProjects = ({projects, count = 4}:FeatureProjectsProps) => {
const featured=projects.filter((p)=>p.featured).slice(0,count);

  return (
    <section>
        <h2 className='text-2xl font-bold mb-6 text-gray-200'>
            Feature Projects
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
            {
                featured.map((project)=>(
                    <ProjectCard key={project.id} project={project}/>
                ))
            }
        </div>
    </section>
  )
}

export default FeatureProjects