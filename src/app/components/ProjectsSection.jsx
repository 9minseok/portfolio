"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const projectsData = [
  // {
  //   id: 1,
  //   title: "Ecommerce-Shop SPA",
  //   description: "전자상거래 웹페이지",
  //   image: "/images/projects/E-shop.png",
  //   tag: ["All", "Web"],
  //   gitUrl: "https://github.com/9minseok/E-shop",
  //   previewUrl: "https://www.notion.so/Hello-I-m-MinSeok-0d528e6aa43840cdbb9d8f0d75c6d3c8?p=c71bae39718b498581cd9168924133ce&pm=c",
  // },
  // {
  //   id: 2,
  //   title: "React Portfolio Website",
  //   description: "개인 웹 포트폴리오",
  //   image: "/images/projects/portfolio1.png",
  //   tag: ["All", "Web"],
  //   gitUrl: "https://github.com/9minseok/portfolio",
  //   previewUrl: "https://www.notion.so/Hello-I-m-MinSeok-0d528e6aa43840cdbb9d8f0d75c6d3c8?p=0286c4f2f96e4125bf15b4f1f465332e&pm=c",
  // },
  {
    id: 1,
    title: "삼성금거래소",
    description: "NH 금 신탁관리 시스템",
    image: "/images/projects/ssgnh.png",
    tag: ["All", "Web"],
    gitUrl: "",
    previewUrl: "https://sudsy-ray-934.notion.site/424451945f55800b926dc19e41dfb051?p=424451945f5581bd9bbff97850e9fdc0&pm=c",
  },
  {
    id: 2,
    title: "가람환경기술",
    description: "하수 악취 저감 장비 모니터링 시스템",
    image: "/images/projects/garam.png",
    tag: ["All", "Web"],
    gitUrl: "",
    previewUrl: "https://sudsy-ray-934.notion.site/424451945f55800b926dc19e41dfb051?p=424451945f5581ebac84f026951b3e45&pm=c",
  },
  {
    id: 3,
    title: "아데카코리아",
    description: "밸브 리사이클 관리 시스템",
    image: "/images/projects/adeka.png",
    tag: ["All", "Web"],
    gitUrl: "",
    previewUrl: "https://sudsy-ray-934.notion.site/424451945f55800b926dc19e41dfb051?p=424451945f55810fa2cccf29ea9b1b7f&pm=c",
  },
  {
    id: 4,
    title: "DRILL",
    description: "클라이밍 커뮤니티 앱",
    image: "/images/projects/DRILL.png",
    tag: ["All", "Mobile"],
    gitUrl: "https://github.com/9minseok/DRILL",
    previewUrl: "https://sudsy-ray-934.notion.site/424451945f55800b926dc19e41dfb051?p=9e9451945f558270a5df815ea4d451d2&pm=c",
  },
  {
    id: 5,
    title: "Eager Beaver",
    description: "부동산 웹 게임 시뮬레이션",
    image: "/images/projects/EagerBeaver.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/9minseok/EagerBeaver",
    previewUrl: "https://sudsy-ray-934.notion.site/424451945f55800b926dc19e41dfb051?p=126451945f5582f3a46a814157799ad5&pm=c",
  },
  {
    id: 6,
    title: "SSWM",
    description: "화상 스터디 웹사이트",
    image: "/images/projects/SSWM.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/9minseok/SSWM",
    previewUrl: "https://sudsy-ray-934.notion.site/424451945f55800b926dc19e41dfb051?p=ae9451945f55827f938981d3a0f7fb16&pm=c",
  }
  // {
  //   id: 6,
  //   title: "AI무인점포",
  //   description: "무인 AI CCTV",
  //   image: "/images/projects/무인점포.jpg",
  //   tag: ["All", "Etc"],
  //   gitUrl: "https://sudsy-ray-934.notion.site/Hello-I-m-MinSeok-0d528e6aa43840cdbb9d8f0d75c6d3c8?p=29ba7930062f46f1813c35d93f04c923&pm=c",
  //   previewUrl: "https://sudsy-ray-934.notion.site/Hello-I-m-MinSeok-0d528e6aa43840cdbb9d8f0d75c6d3c8?p=29ba7930062f46f1813c35d93f04c923&pm=c",
  // },
  // {
  //   id: 7,
  //   title: "홈쇼핑 빅데이터 분석",
  //   description: "수요 예측 모델링",
  //   image: "/images/projects/홈쇼핑.png",
  //   tag: ["All", "Etc"],
  //   gitUrl: "https://sudsy-ray-934.notion.site/Hello-I-m-MinSeok-0d528e6aa43840cdbb9d8f0d75c6d3c8?p=163a55d94568450690cffb61fe28d5c9&pm=c",
  //   previewUrl: "https://sudsy-ray-934.notion.site/Hello-I-m-MinSeok-0d528e6aa43840cdbb9d8f0d75c6d3c8?p=163a55d94568450690cffb61fe28d5c9&pm=c",
  // },
];

const ProjectsSection = () => {
  const [tag, setTag] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects">
      <h2 className="text-center text-4xl font-bold text-white mt-4 mb-8 md:mb-12">
        My Projects
      </h2>
      <div className="text-white flex flex-row justify-center items-center gap-2 py-6">
        <ProjectTag
          onClick={handleTagChange}
          name="All"
          isSelected={tag === "All"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Web"
          isSelected={tag === "Web"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Mobile"
          isSelected={tag === "Mobile"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Etc"
          isSelected={tag === "Etc"}
        />
      </div>
      <ul ref={ref} className="grid md:grid-cols-3 gap-8 md:gap-12">
        {filteredProjects.map((project, index) => (
          <motion.li
            key={index}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.4 }}
          >
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
