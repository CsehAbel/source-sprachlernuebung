import { Ai } from './vendor/@cloudflare/ai.js';

export default {
  async fetch(request, env) {

    // Set up common CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': 'http://localhost:3000', // Adjust accordingly, or use '*' for public API
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Credentials': 'true'
    };

    // Handle CORS preflight request
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: corsHeaders
      });
    }

    // Handle only POST requests for the main functionality
    if (request.method !== "POST") {
      return new Response("Method not allowed", {
        status: 405,
        headers: corsHeaders
      });
    }

    // Ensure the request contains form data
    if (!request.headers.get("Content-Type")?.includes("application/octet-stream")) {
      return new Response("Invalid content type, expected 'application/octet-stream'", {
        status: 400,
        headers: corsHeaders
      });
    }

    try{
      const audioDataArrayBuffer = await request.arrayBuffer();
      if (!audioDataArrayBuffer) {
        return new Response("No audio data provided", {
          status: 400, 
          headers: corsHeaders 
        });
      }

      const input = {
        audio: [...new Uint8Array(audioDataArrayBuffer)],
      };

      const ai = new Ai(env.AI);
      const response = await ai.run('@cf/openai/whisper', input);
      // Create a new Response object with JSON data
      // Return the JSON response for actual requests
      return new Response(JSON.stringify(response), {
        headers: corsHeaders
      });
    }
    catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
    
  }
};
