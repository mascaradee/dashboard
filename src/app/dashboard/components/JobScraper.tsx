// 'use client';
//
// import { useEffect, useState } from 'react';
// import {Job} from "@/types/job";
//
// export default function JobScraper() {
//   const [jobs, setJobs] = useState<Job[]>([]);
//
//   useEffect(() => {
//     const fetchJobs = async () => {
//       const res = await fetch('/api/jobs');
//       const data = await res.json();
//       setJobs(data.jobs);
//     };
//
//     fetchJobs();
//   }, []);
//
//   return (
//     <div className="flex flex-col gap-4">
//       {jobs.map((job, idx) => (
//         <div key={idx} className="card bg-white shadow-md p-4 border border-base-300">
//           <h3 className="text-lg font-bold">{job.title}</h3>
//           <p className="text-sm text-gray-600">{job.company}</p>
//           <div className="mt-2 flex flex-wrap gap-2">
//             {job.skills.map((skill, i) => (
//               <span key={i} className="badge badge-outline">{skill}</span>
//             ))}
//           </div>
//           <a
//             href={job.link}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="btn btn-sm btn-primary mt-3"
//           >
//             상세 보기
//           </a>
//         </div>
//       ))}
//     </div>
//   );
// }


'use client';

type Job = {
  site: string;
  company: string;
  title: string;
  career: string;
  type: string; // 프리랜서 / 정규직
  remote: boolean;
  skills: string[];
  link: string;
  commuteTime: string;
};

const mockJobs: Job[] = [
  {
    site: '원티드',
    company: '카카오엔터프라이즈',
    title: '프론트엔드 개발자',
    career: '3년 이상',
    type: '정규직',
    remote: false,
    skills: ['React', 'TypeScript', 'Next.js'],
    link: 'https://www.wanted.co.kr/jobs/123456',
    commuteTime: '지하철 45분',
  },
  {
    site: '로켓펀치',
    company: '어반베이스',
    title: '프리랜서 프론트엔드',
    career: '무관',
    type: '프리랜서',
    remote: true,
    skills: ['Vue', 'Figma', 'API 연동'],
    link: 'https://www.rocketpunch.com/jobs/78910',
    commuteTime: '재택',
  },
  {
    site: '원티드',
    company: '카카오엔터프라이즈',
    title: '프론트엔드 개발자',
    career: '3년 이상',
    type: '정규직',
    remote: false,
    skills: ['React', 'TypeScript', 'Next.js'],
    link: 'https://www.wanted.co.kr/jobs/123456',
    commuteTime: '지하철 45분',
  },
  {
    site: '로켓펀치',
    company: '어반베이스',
    title: '프리랜서 프론트엔드',
    career: '무관',
    type: '프리랜서',
    remote: true,
    skills: ['Vue', 'Figma', 'API 연동'],
    link: 'https://www.rocketpunch.com/jobs/78910',
    commuteTime: '재택',
  },
  {
    site: '원티드',
    company: '카카오엔터프라이즈',
    title: '프론트엔드 개발자',
    career: '3년 이상',
    type: '정규직',
    remote: false,
    skills: ['React', 'TypeScript', 'Next.js'],
    link: 'https://www.wanted.co.kr/jobs/123456',
    commuteTime: '지하철 45분',
  },
  {
    site: '로켓펀치',
    company: '어반베이스',
    title: '프리랜서 프론트엔드',
    career: '무관',
    type: '프리랜서',
    remote: true,
    skills: ['Vue', 'Figma', 'API 연동'],
    link: 'https://www.rocketpunch.com/jobs/78910',
    commuteTime: '재택',
  },
  {
    site: '원티드',
    company: '카카오엔터프라이즈',
    title: '프론트엔드 개발자',
    career: '3년 이상',
    type: '정규직',
    remote: false,
    skills: ['React', 'TypeScript', 'Next.js'],
    link: 'https://www.wanted.co.kr/jobs/123456',
    commuteTime: '지하철 45분',
  },
  {
    site: '로켓펀치',
    company: '어반베이스',
    title: '프리랜서 프론트엔드',
    career: '무관',
    type: '프리랜서',
    remote: true,
    skills: ['Vue', 'Figma', 'API 연동'],
    link: 'https://www.rocketpunch.com/jobs/78910',
    commuteTime: '재택',
  },
];

export default function JobScraper() {
  return (
    <div className="flex flex-col gap-4">
      {mockJobs.map((job, idx) => (
        <div key={idx} className="card rounded-md bg-white shadow-md p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="badge badge-info">{job.site}</span>
            <span className="text-sm text-gray-500">{job.commuteTime}</span>
          </div>
          <h3 className="text-lg font-bold">{job.title}</h3>
          <p className="text-sm">{job.company} | {job.career}</p>
          <p className="text-sm">
            {job.type} {job.remote && <span className="ml-2 badge badge-warning">재택</span>}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {job.skills.map((skill, i) => (
              <span key={i} className="badge badge-outline">{skill}</span>
            ))}
          </div>
          <a
            href={job.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-primary mt-3"
          >
            상세 보기
          </a>
        </div>
      ))}
    </div>
  );
}
