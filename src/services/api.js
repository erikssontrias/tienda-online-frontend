import axios from 'axios';

// Configuramos Axios para que apunte al backend de Spring Boot (Puerto 8080)
const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;