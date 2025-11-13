
import * as faceapi from 'face-api.js';

// It's important to ensure the models are loaded before using the API
let modelsLoaded = false;

// face-api.js models are loaded from a public path.
// We assume they are in `/models` in the public directory.
const MODEL_URL = '/models';

export async function loadModels() {
  if (modelsLoaded) {
    return;
  }

  try {
    // This loads all the models needed for face detection, landmark detection, and expression recognition.
    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
      faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
      faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
      faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
    ]);
    modelsLoaded = true;
    console.log('FaceAPI models loaded successfully.');
  } catch (error) {
    console.error('Error loading FaceAPI models:', error);
  }
}

export function getFaceApi() {
    return faceapi;
}
