import Container from "../components/Container"
import Flex from "../components/Flex"
import Image from "../components/Image"
import logo from "../assets/logo.png"
import Button from "../components/Button"
import { Link } from "react-router-dom"

const Header = () => {
  return (
  <div className={"bg-[#0A0F1C] py-6 border-b border-[#243049]"}>
<Container>
  <Flex className={"justify-between"}>
    <div className="">
     <Link to={"/"}>
        <Image imgSrc={logo} />
     </Link>

    </div>
     <div className="">
        <ul>
            <Flex className={"text-[#94A3B8] text-[15px] font-Inter font-medium gap-x-10"}>
            <li><Link to={"/"} >Home</Link></li>
            <li><Link to={"/about"} >About</Link></li>
            <li><Link to={"/skill"} >Skills</Link></li>
           
            
           
            
            <li>Projects</li>
            <li>Experience</li>
            <li>Contact</li>
        </Flex>
        </ul>
     </div>
      <div className="">
        <Button text={"Download CV"} />
      </div>
  </Flex>
</Container>
  </div>
  )
}

export default Header





