import { useLang } from '~/text';
import { Link } from "react-router"
import type { Project } from "~/type"

const ProjectCard = ({project}:{project:Project}) => {
  const { formatDateRange } = useLang();
  return (
    <Link className="group block h-full" to={`/projects/${project.id}`}>
      <div className="h-full rounded-xl bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_14px_40px_rgba(0,0,0,0.12)]">
        <div className="overflow-hidden rounded-lg">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-48 object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="pt-5 px-1">
          <div className="flex justify-between items-center text-xs uppercase tracking-wider text-blue-600 mb-2">
            <span>{project.category}</span>
            <span className="text-gray-500 normal-case tracking-normal">{formatDateRange(project.startDate, project.endDate)}</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition">
            {project.title}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2">
            {project.description}
          </p>
        </div>
      </div>
    </Link>
  )
}

export default ProjectCard
