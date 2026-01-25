import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://braintech-dmit.onrender.com';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface EnquiryRequest {
  name: string;
  email: string;
  phone: string;
  age: number;
  purpose: string;
  message: string;
}

export const submitEnquiry = async (data: EnquiryRequest) => {
  const response = await api.post('/api/enquiry', data);
  return response.data;
};

