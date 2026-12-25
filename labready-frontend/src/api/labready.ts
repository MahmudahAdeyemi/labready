import axios from "axios";

const api = axios.create({baseURL: "https://labready-4gaj.onrender.com", timeout: 60000})

export const getExperiments = async () => (await api.get("api/experiments")).data

export const getExperiment = async (id: string) => (await api.get(`api/experiments/${id}`)).data

export const askTutor = async (body: {
  experimentId: string;
  step: string;
  issue: string;
  studentInput: string;
}): Promise<string | null> => {
  try {
    const res = await api.post("api/tutor", body, { timeout: 15000 });
    return res.data.message;
  } catch {
    return null; // show the fallback text
  }
};