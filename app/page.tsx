import AnnualPlanner from "@/components/home/annualplanner"
import Classes from "@/components/home/classes"
import Hero from "@/components/home/Herosection"
import PvmProvides from "@/components/home/pvmprovides"
import InfoGridSection from "@/components/home/about"
import StudentAchievements from "@/components/home/student"
import FAQSection from "@/components/contact/faq"
import DarkScrollSection from "@/components/home/fade"
import HeroSection from "@/components/home/HeroSection2"

function page() {
  return (
    <>
    <HeroSection/>
    <InfoGridSection/>
    <AnnualPlanner/>
    {/* <StudentAchievements/> */}
    <DarkScrollSection/>
    <Classes/>
    <PvmProvides/>
    </>
    

  )
}

export default page