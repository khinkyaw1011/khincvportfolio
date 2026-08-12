import React from 'react'
import type { Route } from './+types/detail'
import type { Project } from '~/type'
import { FaArrowLeft,FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router';
export async function clientLoader({request,params}:Route.ClientLoaderArgs):Promise<Project> {
  const res=await fetch(`${import.meta.env.VITE_API_URL}/projects/${params.id}?populate=*`);
  if(!res.ok){
    const listRes=await fetch(`${import.meta.env.VITE_API_URL}/projects?populate=*&filters[id][$eq]=${params.id}`);
    if(!listRes.ok) throw new Response('Project not found',{status:400});
    const listJson=await listRes.json();
    if(!listJson.data?.length) throw new Response('Project not found',{status:400});
    const item=listJson.data[0];
    const project: Project={
      id:item.documentId,
      title:item.title,
      description:item.description,
      image: item.images
        ? `${import.meta.env.VITE_STRAPI_URL}${item.images.formats?.large?.url ?? item.images.url}`
        : '/images/no-image.png',
      url:item.url,
      date:item.date,
      category:item.category,
      featured:item.feature
    };
    return project;
  }
  const json=await res.json();
  const item=json.data;
  const project: Project={
    id:item.documentId,
    title:item.title,
    description:item.description,
    image: item.images
      ? `${import.meta.env.VITE_STRAPI_URL}${item.images.formats?.large?.url ?? item.images.url}`
      : '/images/no-image.png',
    url:item.url,
    date:item.date,
    category:item.category,
    featured:item.feature
  };
  return project;
}
export function HydrateFallback(){
  return <div>Loading...</div>
}
const ProjectDetailsPage = ({loaderData}:Route.ComponentProps) => {
   const project=loaderData;
   console.log(project);
  return <>
  <Link to='/projects' className='flex items-center text-blue-400 hover:text-blue-500 mb-6 transition'>
   <FaArrowLeft className='mr-2'/>
   Back to projects
  </Link>
  <div className="grid gap-8 md:grid-cols-2 items-start ">
    <div>
      <img src={project.image} alt={project.title}
    className='w-full rounded-lg shadow-md'/>
    </div>
    <div>
      <h1 className='text-3xl font-bold text-blue-400 mb-4'>
        {project.title}
      </h1>
      <p className="text-gray-300 text-sm mb-4">
        {new Date(project.date).toLocaleDateString()} . {project.category}
      </p>
      <p className="text-gray-200 mb-6">{project.description}</p>
       <a href={project.url} target='_blank' className='inline-block text-white bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded transition'>
      view Project ➜
    </a>
    </div>
   

  </div>
  </>
}

export default ProjectDetailsPage