import type { Route } from './+types/index'; 
import FeatureProjects from '~/components/FeatureProjects';
import type { Project, StrapiPost, StrapiProject, StrapiResponse } from '~/type';
import AboutPreview from '~/components/AboutPreview';
import type { Post } from '~/type';
import LatestPost from '~/components/LatestPost';
export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Fridedly Dev | Welcome" },
    { name: "description", content: "Custom website development!" },
  ];

}
export async function loader({request}:Route.LoaderArgs): Promise<{projects:Project[];post:Post[]}> {
  const url=new URL(request.url);
  const [projectRes,postRes]=await Promise.all([
    fetch(`${import.meta.env.VITE_API_URL}/projects?filters[feature][$eq]=true&populate=*`),
    fetch(`${import.meta.env.VITE_API_URL}/posts?sort[0]=date:desc&populate=*`)
  ]);
  if(!projectRes.ok || !postRes.ok){
    throw new Error('Failed to fetch projects or posts');

  }
 const projectJson:StrapiResponse<StrapiProject>=await projectRes.json();
 const postJson:StrapiResponse<StrapiPost>=await postRes.json();
  const projects = projectJson.data.map((item: any) => ({
    id: item.id,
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
   const post = postJson.data.map((item: any) => ({
    id: item.id,
    title: item.title,
    slug:item.slug,
    excerpt:item.excerpt,
    body:item.body,
    image: item.image
      ? `${import.meta.env.VITE_STRAPI_URL}${item.image.formats?.large?.url ?? item.images.url}`
      : '/images/no-image.png',  
    date: item.date,
  }));

  return {projects, post}
}
const Homepage=({loaderData}:Route.ComponentProps)=>{
  const {projects,post}=loaderData;
  return(
    <>
    <FeatureProjects projects={projects} count={2}/>
    <AboutPreview/>
    <LatestPost posts={post} />
    </>
  )
}
export default Homepage;