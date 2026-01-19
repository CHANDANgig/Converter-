/**
 * Represents the type of video platform for conversion.
 */
export enum VideoPlatform {
  YouTube = 'YouTube',
  Instagram = 'Instagram',
}

/**
 * Interface for a simulated MP3 conversion response from the Gemini API.
 */
export interface SimulatedMp3Response {
  downloadUrl: string;
}