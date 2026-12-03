import { useLang } from '~/text';
import type { Project } from '~/type'
import ProjectCard from './ProjectCard';
import SectionTitle from './SectionTitle';
type FeatureProjectsProps={
    projects:Project[],
    count:number
}
const FeatureProjects = ({projects, count = 4}:FeatureProjectsProps) => {
  const { t } = useLang();

if(projects.length===0)return null;
  return (
    <section className="py-12 border-t border-gray-200">
        <SectionTitle label={t('home.portfolioLabel')} title={t('home.featured')} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {
                projects.slice(0, count).map((project)=>(
                    <ProjectCard key={project.id} project={project}/>
                ))
            }
        </div>
    </section>
  )
}

export default FeatureProjects