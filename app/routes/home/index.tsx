import type { Route } from './+types/index'; 
import FeatureProjects from '~/components/FeatureProjects';
import type { Project } from '~/type';
import AboutPreview from '~/components/AboutPreview';
import type { PostMeta } from '~/type';
import LatestPost from '~/components/LatestPost';
export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Fridedly Dev | Welcome" },
    { name: "description", content: "Custom website development!" },
  ];

}
export async function loader({request}:Route.LoaderArgs): Promise<{projects:Project[];posts:PostMeta[]}> {
  const url=new URL(request.url);
  const [projectRes,postRes]=await Promise.all([
    fetch(`${import.meta.env.VITE_API_URL}/projects?populate=*`),
    fetch(new URL('/posts-meta.json',url))
  ]);
  if(!projectRes.ok || !postRes.ok){
    throw new Error('Failed to fetch projects or posts');

  }
  const [projects,posts]=await Promise.all([
    projectRes.json(),
    postRes.json()
  ]);
  const mappedProjects: Project[] = projects.data.map((item: any) => ({
    id: item.documentId,
    title: item.title,
    description: item.description,
    image: item.images
      ? `${import.meta.env.VITE_STRAPI_URL}${item.images.formats?.large?.url ?? item.images.url}`
      : '/images/no-image.png',
    url: item.url,
    date: item.date,
    category: item.category,
    featured: item.feature
  }));

  return {projects: mappedProjects,posts}
}
const Homepage=({loaderData}:Route.ComponentProps)=>{
  const {projects,posts}=loaderData;
  return(
    <>
    <FeatureProjects projects={projects} count={2}/>
    <AboutPreview/>
    <LatestPost posts={posts} />
    </>
  )
}
export default Homepage;