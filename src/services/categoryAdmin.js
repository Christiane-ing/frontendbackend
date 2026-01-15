import API from './api';

export default {
  all() {
    return API.get('/categories');
  },
  find(id) {
    return API.get(`/categories/${id}`);
  },
  create(data) {
    return API.post('/categories', data);
  },
  update(id, data) {
    return API.post(`/categories/${id}?_method=PUT`, data);
  },
  delete(id) {
    return API.delete(`/categories/${id}`);
  },
};
