import projectsData from "../../public/data/projects.json"
import { HomeClient } from "@/components/home-client"
import type { Experience } from "@/lib/store"

export default function HomePage() {
  const initialExperiences = projectsData.experiences as Experience[]
  return <HomeClient initialExperiences={initialExperiences} />
}
