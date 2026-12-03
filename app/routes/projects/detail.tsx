import { useLang } from '~/text';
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
      startDate:item.startdate ?? null,
      endDate:item.enddate ?? null,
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
      ? `${item.images.formats?.large?.url ?? item.images.url}`
      : '/images/no-image.png',
    url:item.url,
    startDate:item.startdate ?? null,
    endDate:item.enddate ?? null,
    category:item.category,
    featured:item.feature
  };
  return project;
}
export function HydrateFallback(){
  const { t } = useLang();
  return <div>{t('common.loading')}</div>
}
const ProjectDetailsPage = ({loaderData}:Route.ComponentProps) => {
   const project=loaderData;
   const { t, formatDateRange } = useLang();
   console.log(project);
  return <>
  <Link to='/projects' className='flex items-center text-blue-600 hover:text-blue-500 mb-6 transition'>
   <FaArrowLeft className='mr-2'/>
   {t('projects.back')}
  </Link>
  <div className="grid gap-8 md:grid-cols-2 items-start ">
    <div>
      <img src={project.image} alt={project.title}
    className='w-full rounded-lg shadow-md'/>
    </div>
    <div>
      <h1 className='text-3xl font-bold text-blue-600 mb-4'>
        {project.title}
      </h1>
      <p className="text-gray-600 text-sm mb-4">
        {[formatDateRange(project.startDate, project.endDate), project.category].filter(Boolean).join(" · ")}
      </p>
      <p className="text-gray-800 mb-6">{project.description}</p>
       <a href={project.url} target='_blank' className='inline-block text-white bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded transition'>
      {t('projects.view')}
    </a>
    </div>
   

  </div>
  </>
}

export default ProjectDetailsPage