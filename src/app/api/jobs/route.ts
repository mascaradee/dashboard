import { NextResponse } from 'next/server';
import axios from 'axios';
import * as cheerio from 'cheerio';
import {Job} from "@/types/job";

export async function GET() {
  const jobs: Job[] = [];

  try {
    const { data: html } = await axios.get('https://www.rocketpunch.com/jobs?tags=프론트엔드');
    const $ = cheerio.load(html);

    $('.job-item').each((_, element) => {
      const title = $(element).find('.company-name > strong').text().trim();
      const company = $(element).find('.company-name > span.name').text().trim();
      const link = 'https://www.rocketpunch.com' + $(element).find('a.job-title').attr('href');
      const skills = $(element)
        .find('.tag-list span')
        .map((_, el) => $(el).text().trim())
        .get();

      const job = {
        title,
        company,
        link,
        skills,
      };

      jobs.push(job);
    });

    return NextResponse.json({ jobs });
  } catch (error) {
    console.error('크롤링 실패:', error);
    return NextResponse.json({ jobs: [], error: '크롤링 실패' }, { status: 500 });
  }
}
