import axios from 'axios';
import { previewMode } from './preview/config';
import { previewAdapter } from './preview/adapter';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  ...(previewMode ? { adapter: previewAdapter } : {}),
});

export default api;
