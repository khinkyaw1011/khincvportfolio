import ProjectCard from "~/components/ProjectCard";
import type { Route } from "./+types/index"
import type { Project, StrapiProject, StrapiResponse } from "~/type";
import { useState } from "react";
import Pagination from "~/components/Pagination";
import { AnimatePresence,motion } from "framer-motion";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Fridedly Dev | Projects" },
    { name: "description", content: "My website project portfolio!" },
  ];
}
export async function loader({request}:Route.LoaderArgs) :Promise<{projects:Project[]}>{
const res=await fetch(`${import.meta.env.VITE_API_URL}/projects?populate=*`);
const json:StrapiResponse<StrapiProject>=await res.json();
const projects=json.data.map((item:any)=>({
  id:item.documentId,
  documentId:item.documentId,
  title:item.title,
  description:item.description,
  image: item.images
      ? `${import.meta.env.VITE_STRAPI_URL}${item.images.formats?.large?.url ?? item.images.url}`
      : '/images/no-image.png',
  url:item.url,
  date:item.date,
  category:item.category,
  featured:item.featured
}))
return {projects};

}
const ProjectPage = ({loaderData}:Route.ComponentProps) => {

const [selectedCategory,setSeletedCategory]=useState('All');
const [currentPage,setCurrentPage]=useState(1);
const {projects}=loaderData as {projects:Project[]};
const projectsPerPage=10;
//Get unique categories
const categories=['All' ,...new Set(projects.map((project)=>project.category))];
console.log(categories);
//filter project based on the category
const filteredProjects=selectedCategory === 'All' ? projects : projects.filter((project)=>project.category === selectedCategory)
//Calculate total pages
const totalPages =Math.ceil(filteredProjects.length / projectsPerPage);

//get current  pages projects
const indexOfLast=currentPage * projectsPerPage;
const indexOfFirst=indexOfLast - projectsPerPage;
const currentProjects=filteredProjects.slice(indexOfFirst,indexOfLast);




  return (
    <>
      <h2 className="text-3xl text-white font-bold mb-8">
        Projects
      </h2>
      <div className="flex flex-wrap gap-2 mb-8 ">
        {
          categories.map((category)=>(
            <button key={category} onClick={()=>{
              setSeletedCategory(category),
              setCurrentPage(1)
            }}
            className={`px-3 py-1 rounded text-sm cursor-pointer ${selectedCategory=== category ? 'bg-blue-600 text-white':'bg-gray-700 '}text-gray-200`}
            >
              {category}
            </button>
          ))
        }
      </div>
      <AnimatePresence mode="wait">
       <motion.div className="grid gap-6 sm:grid-cols-2">
        {
          currentProjects.map((project)=>(
          <motion.div key={project.id} layout>
             <ProjectCard  project={project}/>
          </motion.div>
          ))
        }
      </motion.div>
      </AnimatePresence>
     
    <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage}/>
    </>
  )
}

export default ProjectPage