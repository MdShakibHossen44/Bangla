import Container from "../components/Container"
import Flex from "../components/Flex"
import Image from "../components/Image"
import logo from "../assets/logo.png"
import { Link } from "react-router-dom"


const Footer = () => {
    return (
        <div className={"bg-[#0A0F1C] pt-8 pb-10 border-t border-[#243049]"}>
            <Container>
                <Flex className={"justify-between items-center"}>
                    <div className="">
                      <Link to={"/"}>
                        <Image imgSrc={logo} />
                      </Link>
                    </div>

                    <div className="text-[#94A3B8] text-[14px] font-Inter font-medium text-center">
                        © 2026 Al-Amin. Built with React, Node.js & lots of ☕
                    </div>

                    <div className="">
                        <ul>
                            <Flex className={"text-[#94A3B8] text-[14px] font-Inter font-medium gap-x-7"}>
                                <li>GitHub</li>
                                <li>LinkedIn</li>
                                <li>Twitter</li>
                                <li>Resume</li>

                            </Flex>
                        </ul>
                    </div>
                </Flex>
            </Container>

        </div>
    )
}

export default Footer




