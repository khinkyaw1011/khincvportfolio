import type { Route } from './+types/index'; 
import FeatureProjects from '~/components/FeatureProjects';
import type { Project } from '~/type';
import Aboutpreview from '~/components/Aboutpreview';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Fridedly Dev | Welcome" },
    { name: "description", content: "Custom website development!" },
  ];

}
export async function loader({request}:Route.LoaderArgs): Promise<{projects:Project[]}> {
  const res=await fetch(`${import.meta.env.VITE_API_URL}/projects`);
const data = await res.json();
return {projects :data}
}
const Homepage=({loaderData}:Route.ComponentProps)=>{
  const {projects}=loaderData;
  return(
    <>
    <FeatureProjects projects={projects} count={2}/>
    <Aboutpreview/>
    </>
  )
}
export default Homepage;