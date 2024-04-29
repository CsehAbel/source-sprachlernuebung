import { Ai } from './vendor/@cloudflare/ai.js';

export default {
  async fetch(request, env) {

    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405 });
    }

    // Ensure the request contains form data
    if (!request.headers.get("Content-Type")?.includes("multipart/form-data")) {
      return new Response("Invalid content type, expected 'multipart/form-data'", { status: 400 });
    }

    // Parse the FormData from the request
    const formData = await request.formData();
    const audioFile = formData.get('audio');
    if (!audioFile || typeof audioFile !== 'object' || !(audioFile instanceof File)) {
      return new Response("No audio file provided in the form data", { status: 400 });
    }

    const blob = await audioFile.arrayBuffer();

    const ai = new Ai(env.AI);
    const inputs = {
      audio: [...new Uint8Array(blob)]
    };

    const response = await ai.run('@cf/openai/whisper', inputs);
    const results = { inputs, response };
    // Create a new Response object with JSON data
    const jsonResponse = new Response(JSON.stringify(results), {
      headers: {
        'Content-Type': 'application/json',
        // Add CORS headers
        'Access-Control-Allow-Origin': 'http://localhost:3000', // or '*' for allowing any origin
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', // Specify methods to allow
        'Access-Control-Allow-Headers': 'Content-Type, Authorization', // Specify headers to allow
        'Access-Control-Allow-Credentials': 'true' // If needed
      }
    });

    // Check if the request is an OPTIONS request
    if (request.method === 'OPTIONS') {
      // Handle CORS preflight request
      // This is important for requests that need authorization or cookies
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': 'http://localhost:3000', // or '*' for allowing any origin
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', // Specify methods to allow
          'Access-Control-Allow-Headers': 'Content-Type, Authorization', // Specify headers to allow
          'Access-Control-Allow-Credentials': 'true' // If needed
        }
      });
    }

    // Return the JSON response for actual requests
    return jsonResponse;
  }
};
