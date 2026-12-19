"use client";

import Link from "next/link";
import React from "react";
import { IProject } from "@/lib/database/models/project.model";
import { motion } from "framer-motion";

type CardProps = {
  project: IProject;
  index?: number;
};

const Detail = ({
  label,
  children,
  capitalize = false,
}: {
  label: string;
  children: React.ReactNode;
  capitalize?: boolean;
}) => (
  <div>
    <dt className="text-xs text-neutral-500 mb-0.5">{label}</dt>
    <dd
      className={`text-sm md:text-base text-neutral-200 ${
        capitalize ? "capitalize" : ""
      }`}
    >
      {children}
    </dd>
  </div>
);

const Card = ({ project, index = 0 }: CardProps) => {
  const href = `/projects/${project.slug}`;

  return (
    <motion.article
      className="group bg-black border-b border-white/10 py-8 md:py-10"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: Math.min(index, 3) * 0.1 }}
    >
      <div className="flex flex-col md:flex-row gap-6 md:gap-10 md:items-stretch">
        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center w-full md:w-2/5 order-2 md:order-1">
          <Link
            href={href}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm"
          >
            <h3 className="text-xl md:text-3xl font-semibold tracking-tight text-white mb-1 transition-colors duration-300 group-hover:text-neutral-400">
              {project.project_name}
            </h3>
          </Link>

          {/* Year stays visible on mobile */}
          <p className="text-sm text-neutral-500 md:hidden">{project.year}</p>

          {/* Details hidden on small screens */}
          <dl className="hidden md:grid grid-cols-2 gap-x-6 gap-y-5 mt-8 pt-6 border-t border-white/10">
            <Detail label="Location">{project.location}</Detail>
            <Detail label="Year">
              <span className="font-semibold text-white">{project.year}</span>
            </Detail>
            <Detail label="Category">{project.category?.name}</Detail>
            <Detail label="Client">{project.client_name}</Detail>
            <Detail label="Status" capitalize>
              {project.status}
            </Detail>
          </dl>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative overflow-hidden w-full md:w-3/5 bg-neutral-900 order-1 md:order-2">
          <Link href={href} aria-label={`View ${project.project_name}`}>
            <motion.img
              src={project.cover_image}
              alt={project.project_name}
              className="w-full h-64 md:h-full md:min-h-80 object-cover brightness-90 transition-[filter] duration-500 group-hover:brightness-100"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.6 }}
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default Card;