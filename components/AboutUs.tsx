
"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import VideoCard from "./VideoCard";

const AboutUsPage = () => {
  const shouldReduceMotion = useReducedMotion();

  // Respect visitors who prefer reduced motion.
  const fadeInUp = {
    initial: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 1.2,
      ease: "easeOut" as const,
    },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const scaleIn = {
    initial: shouldReduceMotion
      ? { opacity: 1, scale: 1 }
      : { scale: 0.9, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: {
      duration: shouldReduceMotion ? 0 : 1.4,
      ease: "easeOut" as const,
    },
  };

  const slideInLeft = {
    initial: shouldReduceMotion
      ? { opacity: 1, x: 0 }
      : { x: -60, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: {
      duration: shouldReduceMotion ? 0 : 1.3,
      ease: "easeOut" as const,
    },
  };

  const slideInRight = {
    initial: shouldReduceMotion
      ? { opacity: 1, x: 0 }
      : { x: 60, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: {
      duration: shouldReduceMotion ? 0 : 1.3,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  };

  const services = [
    {
      number: "01",
      title: "Project Studies and Planning",
      description:
        "We study project requirements, assess development opportunities, and establish clear plans to guide building projects from their earliest stages.",
    },
    {
      number: "02",
      title: "Architectural Design",
      description:
        "We develop architectural concepts and building designs that balance functionality, aesthetics, context, and the needs of the people who use them.",
    },
    {
      number: "03",
      title: "Residential Construction",
      description:
        "We undertake residential construction projects, creating homes designed around comfort, functionality, quality, and everyday living.",
    },
    {
      number: "04",
      title: "Commercial Construction",
      description:
        "We deliver commercial building projects designed to support businesses, services, and productive working environments.",
    },
    {
      number: "05",
      title: "Social and Institutional Buildings",
      description:
        "We contribute to the development of buildings that serve communities and institutions, responding to their functional and social needs.",
    },
    {
      number: "06",
      title: "Interior Design",
      description:
        "We design interior spaces that bring together functionality, comfort, thoughtful material choices, and visual quality.",
    },
    {
      number: "07",
      title: "Construction Management",
      description:
        "We coordinate and manage construction activities to support project execution, organization, and delivery.",
    },
  ];

  const approach = [
    {
      title: "Discovery",
      desc: "Understanding your objectives, site conditions, requirements, and vision.",
      delay: 0.3,
    },
    {
      title: "Planning",
      desc: "Studying the project and establishing a clear direction for its development.",
      delay: 0.4,
    },
    {
      title: "Design",
      desc: "Developing architectural and interior design solutions around your needs.",
      delay: 0.5,
    },
    {
      title: "Development and Delivery",
      desc: "Coordinating project development and construction toward the intended outcome.",
      delay: 0.6,
    },
  ];

  const team = [
    {
      name: "Jean De Dieu Manishimwe",
      role: "Principal Architect & Co-Founder",
      desc: "Manishimwe leads the architectural design vision, bringing professional experience and a commitment to thoughtful, functional building design.",
    },
    {
      name: "Jean Claude Nsanzimana",
      role: "Design Director",
      desc: "Nsanzimana contributes design direction and technical thinking, helping translate project requirements into considered design solutions.",
    },
    {
      name: "Engr Honore",
      role: "Principal Engineer & Co-Founder",
      desc: "Honore brings engineering expertise and technical leadership to the planning and development of building projects.",
    },
  ];

  const stats = [
    { number: "15+", label: "Projects Completed" },
    { number: "5+", label: "Team Members" },
    { number: "3", label: "Years of Experience" },
  ];

  return (
    <main className="min-h-screen bg-white text-black font-light">
      {/* HERO / COMPANY INTRODUCTION */}
      <motion.section
        id="about-fact"
        aria-labelledby="about-heading"
        className="py-20 px-4 md:px-8 max-w-7xl mx-auto"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <motion.div className="text-center mb-16" variants={fadeInUp}>
          <motion.h1
            id="about-heading"
            className="text-5xl md:text-7xl font-thin mb-8 tracking-wide"
            variants={fadeInUp}
          >
            About{" "}
            <span className="font-light italic">FACT Ltd</span>
          </motion.h1>

          <motion.div
            aria-hidden="true"
            className="w-24 h-0.5 bg-black mx-auto mb-8"
            variants={scaleIn}
          />

          <motion.p
            className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-6"
            variants={fadeInUp}
          >
            Architecture and construction across Rwanda and beyond.
          </motion.p>

          <motion.div
            className="text-base md:text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed space-y-5 mb-12"
            variants={fadeInUp}
          >
            <p>
              FACT Ltd is a Rwanda-based architecture and construction
              company providing integrated services across the building
              project lifecycle. We study, plan, design, and construct
              residential, commercial, social, and institutional buildings
              across Rwanda and internationally.
            </p>

            <p>
              Our work brings together project studies and planning,
              architectural design, residential and commercial construction,
              interior design, and construction management. By connecting
              these capabilities, we help clients move from an initial
              project idea toward a thoughtfully planned, designed, and
              developed built environment.
            </p>

            <p>
              Originally established as Architectural Studio, the business
              evolved into FACT Ltd, expanding its capabilities and services
              to address a wider range of architectural and construction
              needs.
            </p>
          </motion.div>

          <motion.div
            className="relative max-w-5xl mx-auto"
            variants={scaleIn}
          >
            <VideoCard />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-opacity-10 rounded-lg transition-all duration-500 pointer-events-none"
            />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* MISSION AND VISION */}
      <motion.section
        aria-labelledby="mission-heading"
        className="py-20 px-4 md:px-8 max-w-7xl mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div variants={slideInLeft}>
            <motion.h2
              id="mission-heading"
              className="text-3xl md:text-4xl font-thin mb-6"
              whileInView={{ opacity: [0, 1], x: [-20, 0] }}
              transition={{ duration: shouldReduceMotion ? 0 : 1.2 }}
            >
              Our Mission
            </motion.h2>

            <motion.p
              className="text-gray-700 leading-relaxed mb-10"
              whileInView={{ opacity: [0, 1], y: [20, 0] }}
              transition={{
                duration: shouldReduceMotion ? 0 : 1.1,
                delay: 0.2,
              }}
            >
              Our mission is to study, design, and construct buildings that
              respond to people&apos;s needs and contribute to better built
              environments. We believe construction is about more than
              providing shelter. It is about creating functional spaces
              that support dignity, opportunity, community, and human
              development.
            </motion.p>

            <motion.h2
              className="text-3xl md:text-4xl font-thin mb-6"
              whileInView={{ opacity: [0, 1], x: [-20, 0] }}
              transition={{
                duration: shouldReduceMotion ? 0 : 1.2,
                delay: 0.2,
              }}
            >
              Our Vision
            </motion.h2>

            <motion.p
              className="text-gray-700 leading-relaxed mb-6"
              whileInView={{ opacity: [0, 1], y: [20, 0] }}
              transition={{
                duration: shouldReduceMotion ? 0 : 1.1,
                delay: 0.3,
              }}
            >
              Shaping a future where architecture heals, inspires, and
              sustains life through thoughtful design, responsible
              construction, and meaningful built environments.
            </motion.p>
          </motion.div>

          <motion.div
            className="relative"
            variants={slideInRight}
          >
            <motion.div
              className="relative w-full h-96 md:h-[500px]"
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              transition={{ duration: 0.5 }}
            >
              <Image
                src="/assets/photo5.jpg"
                alt="Architectural interior showcasing building design and interior detailing by FACT Ltd"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-lg shadow-xl transition-all duration-700 hover:shadow-2xl"
              />
            </motion.div>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg pointer-events-none"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* COMPANY HISTORY */}
      <motion.section
        id="company-history"
        aria-labelledby="story-heading"
        className="py-20 px-4 md:px-8 max-w-7xl mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <motion.div
          className="text-center mb-16"
          variants={fadeInUp}
        >
          <h2
            id="story-heading"
            className="text-4xl md:text-5xl font-thin mb-8"
          >
            Our Story
          </h2>

          <motion.div
            aria-hidden="true"
            className="w-24 h-0.5 bg-black mx-auto mb-8"
            variants={scaleIn}
          />
        </motion.div>

        <motion.div
          className="max-w-4xl mx-auto"
          variants={fadeInUp}
        >
          <motion.p
            className="text-lg text-gray-700 leading-relaxed mb-8"
            whileInView={{ opacity: [0, 1], y: [30, 0] }}
            transition={{ duration: shouldReduceMotion ? 0 : 1.2 }}
          >
            FACT Ltd traces its origins to Architectural Studio, established
            in 2022 with a belief that thoughtful architecture can make a
            meaningful difference in people&apos;s lives and communities. The
            original business provided the foundation for the company that
            would become FACT Ltd.
          </motion.p>

          <motion.p
            className="text-lg text-gray-700 leading-relaxed mb-8"
            whileInView={{ opacity: [0, 1], y: [30, 0] }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1.2,
              delay: 0.2,
            }}
          >
            As the business developed, its scope expanded beyond architectural
            design. The evolution into FACT Ltd brought a broader range of
            capabilities together, including project studies and planning,
            construction, interior design, and construction management.
          </motion.p>

          <motion.p
            className="text-lg text-gray-700 leading-relaxed"
            whileInView={{ opacity: [0, 1], y: [30, 0] }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1.2,
              delay: 0.4,
            }}
          >
            Today, FACT Ltd works across residential, commercial, social,
            and institutional building projects. Operating across Rwanda
            and internationally, we continue to bring together planning,
            architectural thinking, and construction capabilities to help
            turn project ideas into built environments.
          </motion.p>
        </motion.div>
      </motion.section>

      {/* SERVICES */}
      <motion.section
        id="services"
        aria-labelledby="services-heading"
        className="py-20 px-4 md:px-8 max-w-7xl mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <motion.div
          className="text-center mb-16"
          variants={fadeInUp}
        >
          <h2
            id="services-heading"
            className="text-4xl md:text-5xl font-thin mb-8"
          >
            Our Architecture and Construction Services
          </h2>

          <motion.div
            aria-hidden="true"
            className="w-24 h-0.5 bg-black mx-auto mb-8"
            variants={scaleIn}
          />

          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            FACT Ltd provides integrated architecture and construction
            services, supporting projects from early studies and planning
            through design, construction, and project management.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <motion.article
              key={service.number}
              className="p-8 border border-gray-200 hover:border-black transition-all duration-500 hover:shadow-lg"
              variants={fadeInUp}
            >
              <span className="block text-sm text-gray-400 mb-5 tracking-widest">
                {service.number}
              </span>

              <h3 className="text-xl font-medium mb-4">
                {service.title}
              </h3>

              <p className="text-gray-700 leading-relaxed">
                {service.description}
              </p>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* CORE VALUES */}
      <motion.section
        aria-labelledby="values-heading"
        className="py-20 px-4 md:px-8 max-w-7xl mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <motion.div
          className="text-center mb-16"
          variants={fadeInUp}
        >
          <h2
            id="values-heading"
            className="text-4xl md:text-5xl font-thin mb-8"
          >
            Our Core Values
          </h2>

          <motion.div
            aria-hidden="true"
            className="w-24 h-0.5 bg-black mx-auto"
            variants={scaleIn}
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.article
            className="text-center p-8 border border-gray-200 hover:border-black transition-all duration-500 hover:shadow-lg"
            variants={fadeInUp}
          >
            <h3 className="text-xl font-medium mb-4">
              Innovation
            </h3>
            <p className="text-gray-700 leading-relaxed">
              We explore thoughtful technologies, creative ideas, and
              design approaches to develop solutions for modern
              architectural and construction challenges.
            </p>
          </motion.article>

          <motion.article
            className="text-center p-8 border border-gray-200 hover:border-black transition-all duration-500 hover:shadow-lg"
            variants={fadeInUp}
          >
            <h3 className="text-xl font-medium mb-4">
              Sustainability
            </h3>
            <p className="text-gray-700 leading-relaxed">
              We consider the long-term impact of buildings and aim to
              make responsible choices throughout planning, design,
              material selection, and construction.
            </p>
          </motion.article>

          <motion.article
            className="text-center p-8 border border-gray-200 hover:border-black transition-all duration-500 hover:shadow-lg"
            variants={fadeInUp}
          >
            <h3 className="text-xl font-medium mb-4">
              Excellence
            </h3>
            <p className="text-gray-700 leading-relaxed">
              We pursue quality, professionalism, and attention to detail
              throughout every stage of a project, from initial studies
              to construction.
            </p>
          </motion.article>
        </div>
      </motion.section>

      {/* OUR APPROACH */}
      <motion.section
        id="our-approach"
        aria-labelledby="approach-heading"
        className="py-20 px-4 md:px-8 max-w-7xl mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            className="relative order-2 md:order-1"
            variants={slideInLeft}
          >
            <motion.div
              className="relative w-full h-96 md:h-[500px]"
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              transition={{ duration: 0.5 }}
            >
              <Image
                src="/assets/photo1.jpg"
                alt="Building and architectural project work by FACT Ltd"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-lg shadow-xl transition-all duration-700 hover:shadow-2xl"
              />
            </motion.div>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent rounded-lg pointer-events-none"
            />
          </motion.div>

          <motion.div
            className="order-1 md:order-2"
            variants={slideInRight}
          >
            <h2
              id="approach-heading"
              className="text-4xl md:text-5xl font-thin mb-8"
            >
              Our Approach to Architecture and Construction
            </h2>

            <motion.p
              className="text-gray-700 leading-relaxed mb-6"
              whileInView={{ opacity: [0, 1], y: [20, 0] }}
              transition={{ duration: shouldReduceMotion ? 0 : 1.1 }}
            >
              We believe that successful building projects begin with
              understanding. Our process starts by listening to our
              clients, studying project requirements, and understanding
              the site, objectives, and intended use of the building.
            </motion.p>

            <motion.p
              className="text-gray-700 leading-relaxed mb-8"
              whileInView={{ opacity: [0, 1], y: [20, 0] }}
              transition={{
                duration: shouldReduceMotion ? 0 : 1.1,
                delay: 0.2,
              }}
            >
              We bring together project planning, architectural design,
              construction expertise, and management to support the
              development of each project. Our aim is to maintain a
              considered approach from the first discussions through
              project execution.
            </motion.p>

            <div className="space-y-6">
              {approach.map((item) => (
                <motion.div
                  key={item.title}
                  className="border-l-2 border-black pl-6 transition-all duration-500 hover:border-l-4"
                  whileInView={{ opacity: [0, 1], x: [-20, 0] }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 1,
                    delay: item.delay,
                  }}
                >
                  <h3 className="text-xl font-medium mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-700">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* LEADERSHIP TEAM */}
      <motion.section
        aria-labelledby="team-heading"
        className="py-20 px-4 md:px-8 max-w-7xl mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <motion.div
          className="text-center mb-16"
          variants={fadeInUp}
        >
          <h2
            id="team-heading"
            className="text-4xl md:text-5xl font-thin mb-8"
          >
            Our Leadership Team
          </h2>

          <motion.div
            aria-hidden="true"
            className="w-24 h-0.5 bg-black mx-auto mb-8"
            variants={scaleIn}
          />

          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Our leadership brings together architectural design and
            engineering perspectives, guiding FACT Ltd&apos;s approach to
            planning, design, and construction.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member) => (
            <motion.article
              key={member.name}
              className="text-center"
              variants={fadeInUp}
            >
              <motion.div
                className="w-48 h-48 bg-gray-100 rounded-full mx-auto mb-6 flex items-center justify-center transition-all duration-500 hover:bg-gray-200"
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                transition={{ duration: 0.4 }}
                aria-hidden="true"
              >
                <span className="text-6xl text-gray-400">👤</span>
              </motion.div>

              <h3 className="text-xl font-medium mb-2">
                {member.name}
              </h3>

              <p className="text-gray-600 mb-4">
                {member.role}
              </p>

              <p className="text-gray-700 text-sm leading-relaxed">
                {member.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* COMPANY EXPERIENCE */}
      <motion.section
        aria-labelledby="recognition-heading"
        className="py-20 px-4 md:px-8 max-w-7xl mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <motion.div
          className="text-center mb-16"
          variants={fadeInUp}
        >
          <h2
            id="recognition-heading"
            className="text-4xl md:text-5xl font-thin mb-8"
          >
            Our Experience
          </h2>

          <motion.div
            aria-hidden="true"
            className="w-24 h-0.5 bg-black mx-auto"
            variants={scaleIn}
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center p-6 transition-all duration-500 hover:bg-gray-50 rounded-lg"
              variants={fadeInUp}
            >
              <motion.div
                className="text-4xl font-thin text-gray-800 mb-2"
                whileInView={
                  shouldReduceMotion
                    ? {}
                    : {
                        scale: [0.8, 1.1, 1],
                        opacity: [0, 1],
                      }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : 1.2,
                  delay: index * 0.1,
                }}
              >
                {stat.number}
              </motion.div>

              <p className="text-gray-700">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* PROJECTS INTERNAL LINK */}
      <motion.section
        aria-labelledby="projects-heading"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto text-center"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp}>
          <h2
            id="projects-heading"
            className="text-3xl md:text-4xl font-thin mb-6"
          >
            Explore Our Projects
          </h2>

          <p className="text-gray-700 max-w-2xl mx-auto leading-relaxed mb-8">
            Discover examples of our architectural design and
            construction work across different building sectors.
          </p>

          <Link
            href="/"
            className="inline-block border border-black text-black px-8 py-4 text-lg font-light hover:bg-black hover:text-white transition-all duration-500"
          >
            View Our Projects
          </Link>
        </motion.div>
      </motion.section>

      {/* CALL TO ACTION */}
      <motion.section
        aria-labelledby="contact-heading"
        className="py-20 px-4 md:px-8 max-w-7xl mx-auto text-center"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp}>
          <h2
            id="contact-heading"
            className="text-4xl md:text-5xl font-thin mb-8"
          >
            Ready to Create Something Extraordinary?
          </h2>

          <motion.div
            aria-hidden="true"
            className="w-24 h-0.5 bg-black mx-auto mb-8"
            variants={scaleIn}
          />

          <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed mb-12">
            Whether you are planning a residential, commercial, social,
            or institutional building, FACT Ltd can help you study,
            plan, design, and manage your project. Contact our team
            to discuss your requirements.
          </p>

          <Link
            href="/contact-us"
            className="inline-block bg-black text-white px-8 py-4 text-lg font-light hover:bg-gray-800 transition-all duration-500 shadow-lg hover:shadow-xl"
          >
            Contact FACT Ltd About Your Project
          </Link>
        </motion.div>
      </motion.section>
    </main>
  );
};

export default AboutUsPage;
