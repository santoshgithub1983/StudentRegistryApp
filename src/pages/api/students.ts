import type { APIRoute } from 'astro';
import { getStudents } from '../../mocks/students';

export const GET: APIRoute = async ({ request }) => {
  try {
    const url = new URL(request.url);
    const delay = parseInt(url.searchParams.get('delay') || '500');

    const students = await getStudents(delay);

    return new Response(JSON.stringify({
      success: true,
      data: students,
      timestamp: new Date().toISOString(),
      source: 'mock-api'
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache'
      }
    });
  } catch (error) {
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to fetch students',
      timestamp: new Date().toISOString()
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
};
