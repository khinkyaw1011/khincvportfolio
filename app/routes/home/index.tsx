import type { Route } from './+types/index'; 
import FeatureProjects from '~/components/FeatureProjects';
import type { Project, StrapiProject, StrapiResponse } from '~/type';
import AboutPreview from '~/components/AboutPreview';
import SkillCards from '~/components/SkillCards';
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Portfolio of Khin | Welcome" },
    { name: "description", content: "Custom website development!" },
  ];

}
export async function loader({request}:Route.LoaderArgs): Promise<{projects:Project[]}> {
  const url=new URL(request.url);
  const projectRes=await fetch(`${import.meta.env.VITE_API_URL}/projects?populate=*`);
  if(!projectRes.ok){
    throw new Error('Failed to fetch projects');

  }
 const projectJson:StrapiResponse<StrapiProject>=await projectRes.json();
  const projects = projectJson.data.map((item: any) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    image: item.images
      ? `${item.images.formats?.large?.url ?? item.images.url}`
      : '/images/no-image.png',
    url: item.url,
    startDate: item.startdate ?? null,
    endDate: item.enddate ?? null,
    category: item.category,
    featured: item.feature
  }))
  // Featured projects first, then the newest (by start date), so the home page always has 3 cards
  .sort((a, b) =>
    Number(!!b.featured) - Number(!!a.featured) ||
    (b.startDate ?? "").localeCompare(a.startDate ?? "")
  );

  return {projects}
}
const Homepage=({loaderData}:Route.ComponentProps)=>{
  const {projects}=loaderData;
  return(
    <>
    <FeatureProjects projects={projects} count={3}/>
    <AboutPreview/>
    <SkillCards />
    </>
  )
}
export default Homepage;